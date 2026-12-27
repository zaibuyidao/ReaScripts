import {cacheableFiles, loadIndex, saveIndex} from './IndexCache.js';

// Windows dispatches bridge requests in timer ticks. Pipeline short reads,
// keeping headroom for user actions and limiting large in-flight responses.
export async function forEachFile(entries, visit, cancelled = () => false, concurrency = 48) {
  const largest = entries.reduce((max, entry) => Math.max(max, entry.size ?? 0), 0);
  const limit = largest > 512 * 1024 ? 4 : largest > 64 * 1024 ? 8 : 48;
  let next = 0, failure;
  async function worker() {
    while (!failure && !cancelled() && next < entries.length) {
      const entry = entries[next++];
      try { await visit(entry); }
      catch (error) { failure = error; }
    }
  }
  await Promise.all(Array.from({length:Math.min(limit, concurrency, entries.length)}, worker));
  if (failure) throw failure;
}

// Keep completed scans separate from the mutable editor and its save baselines.
// Retain at most four roots and 32M UTF-16 code units of source text in memory.
export class NotebookIndex {
  roots = new Map();

  prepare(root, metadata, digest) {
    if (this.roots.has(root) || this.loading?.root === root) return;
    this.loading = {root, task:loadIndex(root, metadata, digest)};
  }

  async previous(root) {
    if (this.roots.has(root)) return this.roots.get(root);
    if (this.loading?.root === root) {
      const files = await this.loading.task;
      return {files, persisted:files};
    }
  }

  replace(root, files, previous, digest) {
    if (this.loading?.root === root) this.loading = null;
    this.roots.delete(root);
    const budget = 32 * 1024 * 1024;
    let remaining = budget;
    for (const [name, {note}] of files) {
      if (note.raw.length > remaining) files.delete(name);
      else remaining -= note.raw.length;
    }
    const persisted = previous?.persisted && cacheableFiles(files);
    if (persisted) {
      // Don't hold up first paint for a cache write. On failure a future
      // session will revalidate the old records and read the missing files.
      saveIndex(root, previous.persisted, persisted, digest).catch(() => {});
    }
    if (!files.size) return;
    this.roots.set(root, {files, persisted, length:budget - remaining});
    const older = [...this.roots.keys()].reverse().slice(1);
    for (const [i, key] of older.entries()) {
      const {length} = this.roots.get(key);
      if (i >= 3 || length > remaining) this.roots.delete(key);
      else remaining -= length;
    }
  }
}

// Use single reads for non-regular paths and large files.
// A file can also grow past the batch budget between listing and reading.
export async function readTextFiles(fs, root, entries, readOne, accept, warn, stale, canBatch, concurrency = 4) {
  const single = async entry => {
    try {
      const raw = await readOne(entry);
      if (!stale()) accept(entry, raw);
    } catch (error) { warn(entry, error); }
  };
  const groups = [], singles = [];
  const limit = 4 * 1024 * 1024;
  let group;
  for (const entry of entries) {
    if (!canBatch(entry) || entry.size > limit) {
      singles.push(entry);
      continue;
    }
    if (!group || group.files.length >= 128 || group.size + entry.size > limit) {
      group = {files:[], size:0};
      groups.push(group);
    }
    group.files.push(entry);
    group.size += entry.size;
  }
  await forEachFile(groups, async ({files}) => {
    let results;
    try { results = await fs.readTextBatch(root, files.map(entry => entry.name)); }
    catch { singles.push(...files); return; }
    if (stale()) return;
    files.forEach((entry, i) => {
      const result = results[i];
      if (!result || result.error === 'BUFFER_LIMIT') singles.push(entry);
      else if (result.error) warn(entry, {code:result.error});
      else {
        try { accept(entry, result.text); }
        catch (error) { warn(entry, error); }
      }
    });
  }, stale, concurrency);
  await forEachFile(singles, single, stale);
}

// Transaction UUIDs are single-use. Remember only terminal phases, in memory
// for this window. Read-only checks can overlap, but repairs must stay serial.
export function createHistoryReader(host, authorize, repair, terminal) {
  const completed = new Set();
  const journal = /^([\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12})\.json$/i;
  return async (root, entries, issues, onRepair) => {
    const candidates = [];
    for (const entry of entries) {
      const token = entry.type === 'file' && journal.exec(entry.name)?.[1];
      if (!token || completed.has(root + '/' + token)) continue;
      candidates.push({...entry, token});
    }
    if (!candidates.length) return;
    const {checked} = await authorize(root, candidates[0].token);
    const pending = new Set();
    const report = (entry, error) => issues.push(entry.name + ': ' + (error.code || 'FILE_IO'));
    // The caller has verified the trash directory. Only direct UUID filenames
    // qualify here, and the native batch reader refuses symbolic links.
    const trash = root + '/.reafolio-trash';
    await readTextFiles(host.fs, trash, candidates, async entry => {
      const {path} = await checked('.reafolio-trash/' + entry.name);
      return host.fs.readText(path);
    }, (entry, text) => {
      const record = JSON.parse(text);
      if (record.reafolioTransaction !== 1) return;
      if (terminal.has(record.phase)) completed.add(root + '/' + entry.token);
      else pending.add(entry);
    }, report, () => false, entry => entry.path?.replaceAll('\\', '/') === trash + '/' + entry.name);
    if (pending.size) onRepair?.();
    for (const entry of candidates) {
      if (!pending.has(entry)) continue;
      try {
        // Recheck project authorization and the journal itself before changing files.
        const context = await authorize(root, entry.token);
        const {path} = await context.checked(context.prefix + '.json');
        const record = JSON.parse(await host.fs.readText(path));
        if (record.reafolioTransaction === 1 && !terminal.has(record.phase)) await repair(context, record);
      } catch (error) { report(entry, error); }
    }
  };
}
