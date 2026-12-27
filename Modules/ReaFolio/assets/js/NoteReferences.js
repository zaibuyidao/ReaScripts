import {wiki, key, titleFromHref} from './NoteLinks.js';

function fail(code, detail) {
  throw Object.assign(new Error(code), {code, detail});
}

function hasDraft(repo, title) {
  return repo.getDraft(title) || globalThis.localStorage?.getItem('reafolio.draft:' + repo.draftKey(title));
}

// Wait for every in-flight write before rollback, even if a sibling fails.
async function inBatches(changes, work) {
  const size = 8;
  for (let i = 0; i < changes.length; i += size) {
    const results = await Promise.allSettled(changes.slice(i, i + size).map(work));
    const failed = results.find(result => result.status === 'rejected');
    if (failed) throw failed.reason;
  }
}

// Parse only note bodies that contain a possible link. Source offsets belong to
// the original file, including its BOM, line endings and whitespace around aliases.
export function referenceTools(parse, href) {
  const cache = new WeakMap();
  function read(raw) {
    if (!raw.includes('[[') && !raw.includes('#/note/')) return [];
    const start = raw.charCodeAt(0) === 0xfeff ? 1 : 0;
    const lines = [start];
    for (const line of raw.matchAll(/\r\n?|\n/g)) lines.push(line.index + line[0].length);
    const offset = ([line, column]) => lines[line - 1] + column - 1;
    const walker = parse(raw.slice(start)).walker();
    const links = [];
    for (let entry; (entry = walker.next());) {
      const node = entry.node;
      if (!entry.entering || !node.sourcepos || !['text','link'].includes(node.type)) continue;
      const from = offset(node.sourcepos[0]), end = offset(node.sourcepos[1]) + 1;
      const source = raw.slice(from, end);
      // A visual editor may have serialized a wiki link as [label](#/note/...).
      if (node.type === 'link') {
        const title = titleFromHref(node.destination);
        if (!title) continue;
        const index = source.lastIndexOf('](' + node.destination);
        if (index >= 0) {
          const at = from + index + 2;
          links.push({title, from:at, to:at + node.destination.length, route:true});
        }
        continue;
      }
      if (!source.includes('[[')) continue;
      let parent = node.parent;
      while (parent && parent.type !== 'link' && parent.type !== 'image') parent = parent.parent;
      if (parent) continue;
      for (const match of source.matchAll(wiki)) {
        const title = match[1].trim();
        if (!title || source[match.index - 1] === '\\') continue;
        const at = from + match.index + 2 + match[1].indexOf(title);
        links.push({title, from:at, to:at + title.length});
      }
    }
    return links;
  }
  function linksOf(note) {
    if (!cache.has(note)) cache.set(note, read(note.raw));
    return cache.get(note);
  }
  function rewrite(raw, previous, title, links = read(raw)) {
    if (previous === title) return raw;
    const id = key(previous);
    let result = '', position = 0;
    for (const link of links) {
      if (key(link.title) !== id) continue;
      if (!link.route && /[\[\]]/.test(title)) fail('LINK_TITLE');
      result += raw.slice(position, link.from) + (link.route ? href(title) : title);
      position = link.to;
    }
    return position ? result + raw.slice(position) : raw;
  }

  // Do not charge the home screen for parsing the whole notebook. The repository
  // replaces edited notes, so the weak cache survives scans of unchanged files.
  async function incoming(repo, title, cancelled = () => false) {
    const id = key(title), found = [];
    let nextYield = performance.now() + 7;
    for (const [file, note] of repo.notes) {
      if (file !== id && linksOf(note).some(link => key(link.title) === id)) found.push(note);
      if (performance.now() >= nextYield) {
        await new Promise(resolve => setTimeout(resolve, 0));
        if (cancelled()) return [];
        nextYield = performance.now() + 7;
      }
    }
    return found.sort((a,b) => a.title.localeCompare(b.title));
  }

  async function moveReport(repo, note, targetRoot, destination) {
    await repo.scan();
    const missing = [], redirected = [];
    const incomingNotes = await incoming(repo, note.title);
    const outgoing = new Map(linksOf(note).map(link => [key(link.title), link.title]));
    outgoing.delete(key(note.title));
    if (outgoing.size) {
      const files = await repo.listNoteFiles(targetRoot);
      const target = new Set(files.map(entry => key(entry.name.slice(0, -3))));
      target.add(key(destination));
      for (const [id, title] of outgoing) {
        // A previously missing link that starts working in the destination
        // does not replace an existing target.
        if (!repo.notes.has(id)) continue;
        if (target.has(id)) redirected.push(title);
        else missing.push(title);
      }
    }
    return {incoming:incomingNotes.map(note => note.title), missing, redirected, incomplete:!!repo.warnings?.length};
  }

  async function rename(repo, original, title, raw) {
    if (repo.warnings?.length || !repo.indexReady) fail('LINK_SCAN');
    if (key(original.title) !== key(title) && hasDraft(repo, title)) fail('LINK_DRAFT', title);
    const revised = rewrite(raw, original.title, title);
    const changes = [];
    for (const note of await incoming(repo, original.title)) {
      if (hasDraft(repo, note.title)) fail('LINK_DRAFT', note.title);
      const updated = rewrite(note.raw, original.title, title, linksOf(note));
      if (updated !== note.raw) changes.push({note, updated});
    }
    if (new TextEncoder().encode(revised).length > 16777213) fail('BUFFER_LIMIT');
    const {root, transfers, host} = repo;
    const applied = [];
    if (changes.length) {
      await transfers.validateRoot(root);
      const backup = '.reafolio-trash/links-' + crypto.randomUUID();
      await transfers.directory(root, backup);
      // Prepare all originals before changing any note. A directory per rename
      // keeps the filenames intact without moving active files out of the index.
      await inBatches(changes, async ({note, updated}) => {
        if (new TextEncoder().encode(updated).length > 16777213) fail('BUFFER_LIMIT');
        if (await transfers.text(root, note.filename) !== note.raw) fail('CONFLICT');
        const copy = await transfers.checked(root, backup + '/' + note.filename);
        await host.fs.writeText(copy.path, note.raw, {overwrite:false});
      });
    }
    async function replace(note, expected, content) {
      const {path} = await transfers.checked(root, note.filename, true);
      if (await host.fs.readText(path) !== expected) fail('CONFLICT');
      // Same atomic replacement as an ordinary save, without a rename transaction.
      await host.fs.writeText(path, content, {overwrite:true});
    }
    try {
      await inBatches(changes, async change => {
        const {note, updated} = change;
        if (hasDraft(repo, note.title)) fail('LINK_DRAFT', note.title);
        await replace(note, note.raw, updated);
        applied.push(change);
      });
      await repo.replaceNote(original, title + '.md', revised);
    } catch (error) {
      let failed = false;
      for (const {note, updated} of applied.reverse()) {
        try { await replace(note, updated, note.raw); }
        catch { failed = true; }
      }
      if (failed) fail('LINK_RECOVERY');
      throw error;
    }
    for (const {note, updated} of changes) repo.recordSaved(note.title, note.filename, updated);
    return {raw:revised, count:changes.length};
  }
  return {incoming, rename, moveReport, rewrite};
}
