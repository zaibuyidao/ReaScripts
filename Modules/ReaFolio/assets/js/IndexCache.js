// This is a disposable search index, scoped to the app's WebView origin.
// Never use it to authorize a path, populate an edit baseline or repair files.
const maxRoots = 4;
const pageSize = 96;
const Mi = 1024 * 1024;
let maxChars = 4 * Mi;
async function sizeCache() {
  try {
    const {quota, usage} = await navigator.storage.estimate();
    // Target 1/32 of free bytes across four roots, with a per-root floor
    // and ceiling. The budget counts UTF-16 code units, excluding metadata.
    if (quota > usage) maxChars = Math.max(4 * Mi, Math.min(24 * Mi, Math.floor((quota - usage) / 256)));
  } catch { /* Older WebViews keep the conservative default. */ }
}
const range = root => IDBKeyRange.bound([root], [root, []]);
let opening;

function database() {
  return opening ??= new Promise((resolve, reject) => {
    sizeCache();
    const request = indexedDB.open('reafolio.index', 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      db.createObjectStore('notes', {keyPath:['root', 'name']});
      db.createObjectStore('roots', {keyPath:'root'});
    };
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      const db = request.result;
      db.onversionchange = () => { db.close(); opening = null; };
      resolve(db);
    };
  });
}

// A corrupt record should cost one file read. Include the identity and tags
// in the checksum, and verify the body against the independent change log.
function checksum(row, digest) {
  return digest(JSON.stringify([row.root, row.name, row.version, row.digest, row.tags]));
}

async function restore(root, metadata, digest) {
  const db = await database();
  const files = new Map();
  // Read key ranges in a single transaction so pages share one snapshot.
  await new Promise((resolve, reject) => {
    const tx = db.transaction('notes'), store = tx.objectStore('notes');
    tx.oncomplete = resolve;
    tx.onabort = () => reject(tx.error);
    function page(keys) {
      const request = store.getAll(keys, pageSize);
      request.onsuccess = () => {
        const rows = request.result;
        if (rows.length === pageSize)
          page(IDBKeyRange.bound([root, rows[rows.length - 1].name], [root, []], true));
        for (const row of rows) {
          const {name, version, raw, tags} = row;
          // Keep invalid keys in the diff so a later scan also purges deleted files.
          files.set(name, null);
          if (typeof name !== 'string' || typeof version !== 'string' || !version) continue;
          const observed = metadata[root + '/' + name];
          if (!observed || typeof raw !== 'string' || !Array.isArray(tags) || tags.some(tag => typeof tag !== 'string') ||
              !Number.isFinite(observed.time) || observed.digest !== row.digest ||
              digest(raw) !== row.digest || checksum(row, digest) !== row.checksum) continue;
          files.set(name, {version, note:{
            title:name.slice(0, -3), filename:name, content:raw.replace(/^\uFEFF/, ''), raw,
            digest:row.digest, lastModified:observed.time, tags,
          }});
        }
      };
    }
    page(range(root));
  });
  return files;
}

export async function loadIndex(root, metadata, digest) {
  let timer;
  try {
    // The open may be blocked by an old WebView or a locked browser profile.
    return await Promise.race([
      restore(root, metadata, digest),
      new Promise(resolve => { timer = setTimeout(resolve, 400); }),
    ]);
  } catch { return undefined; }
  finally { clearTimeout(timer); }
}

export function cacheableFiles(files) {
  const selected = new Map();
  let remaining = maxChars;
  // Stable selection even when parallel batches finish in a different order.
  for (const name of [...files.keys()].sort()) {
    const item = files.get(name);
    if (item.note.raw.length > remaining) continue;
    remaining -= item.note.raw.length;
    selected.set(name, item);
  }
  return selected;
}

export async function saveIndex(root, previous, files, digest) {
  const removed = [...previous.keys()].filter(name => !files.has(name));
  const changed = [...files].filter(([name, item]) => {
    const old = previous.get(name);
    return !old || old.version !== item.version || old.note !== item.note;
  });
  if (!removed.length && !changed.length) return;
  const db = await database();
  await new Promise((resolve, reject) => {
    const tx = db.transaction(['notes', 'roots'], 'readwrite');
    tx.oncomplete = resolve;
    tx.onabort = () => reject(tx.error);
    const notes = tx.objectStore('notes'), roots = tx.objectStore('roots');
    for (const name of removed) notes.delete([root, name]);
    // Queue the next page from the final request to keep writes atomic
    // without cloning an entire large notebook in a single JS task.
    function writePage(start) {
      let last;
      for (const [name, {version, note}] of changed.slice(start, start + pageSize)) {
        const row = {root, name, version, raw:note.raw, digest:note.digest, tags:note.tags};
        last = notes.put({...row, checksum:checksum(row, digest)});
      }
      if (start + pageSize < changed.length) last.onsuccess = () => writePage(start + pageSize);
    }
    writePage(0);
    if (!files.size) { roots.delete(root); return; }
    const request = roots.getAll();
    request.onsuccess = () => {
      const others = request.result.filter(item => item.root !== root).sort((a,b) => b.time - a.time);
      for (const item of others.slice(maxRoots - 1)) {
        notes.delete(range(item.root));
        roots.delete(item.root);
      }
      roots.put({root, time:Date.now()});
    };
  });
}
