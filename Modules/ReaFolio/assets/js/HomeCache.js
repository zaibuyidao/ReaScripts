// Presentation snapshots only. Never use cached titles as file or editor state.
const storageKey = 'reafolio.home.cache.v1';
const startupKey = 'reafolio.home.startup.v1';
const maxSnapshots = 16;
const maxTreeTitles = 4096;
const maxSnapshotChars = 65536;

export function invalidateHomeCache(workspaces) {
  try {
    globalThis.localStorage?.setItem(storageKey,
      JSON.stringify(readSnapshots().filter(entry => !workspaces.includes(entry?.workspace))));
  } catch { /* The next successful scan replaces stale presentation data. */ }
}

export function readHomeStartup() {
  try {
    const startup = JSON.parse(globalThis.localStorage?.getItem(startupKey) || 'null');
    if (!['global', 'project'].includes(startup?.scope) ||
        typeof startup.workspace !== 'string' || typeof startup.projectName !== 'string') return null;
    if (startup.workspace) {
      const identity = JSON.parse(startup.workspace);
      if (!Array.isArray(identity) || identity.length !== 2 || identity[0] !== startup.scope ||
          typeof identity[1] !== 'string' || !identity[1]) return null;
    }
    return startup;
  } catch { return null; }
}

export function writeHomeStartup(scope, workspace, projectName) {
  try {
    const value = JSON.stringify({scope, workspace, projectName});
    if (globalThis.localStorage?.getItem(startupKey) !== value)
      globalThis.localStorage?.setItem(startupKey, value);
  } catch { /* Startup hints are optional and never authorize storage access. */ }
}

function readSnapshots() {
  try {
    const snapshots = JSON.parse(globalThis.localStorage?.getItem(storageKey) || '[]');
    return Array.isArray(snapshots) ? snapshots.slice(-maxSnapshots) : [];
  } catch { return []; }
}

export function readHomeCache(workspace, view) {
  if (!workspace) return null;
  const snapshot = readSnapshots().find(entry => entry?.workspace === workspace && entry.view === view);
  if (!Array.isArray(snapshot?.titles) || snapshot.titles.length > (snapshot.tags ? maxTreeTitles : 101) ||
      snapshot.titles.some(title => typeof title !== 'string' || !title)) return null;
  if (snapshot.tags && (!Array.isArray(snapshot.tags) || snapshot.tags.length !== snapshot.titles.length ||
      snapshot.tags.some(tags => !Array.isArray(tags) || tags.some(tag =>
        typeof tag !== 'string' || tag.split('/').length > 12)))) return null;
  return snapshot.titles.map((title, index) => ({title, tagMatches:snapshot.tags?.[index]}));
}

export function writeHomeCache(workspace, view, notes, tree = false) {
  if (!workspace) return;
  try {
    const snapshots = readSnapshots();
    const titles = (tree ? notes : notes.slice(0, 101)).map(note => note.title);
    const snapshot = {workspace, view, titles};
    if (tree) snapshot.tags = notes.map(note => note.tagMatches || []);
    const previous = snapshots.find(entry => entry?.workspace === workspace);
    // Bound storage by serialized size so hundreds of short titles can still
    // display on a scope switch. Never misrepresent a truncated tree as complete.
    const encoded = JSON.stringify(snapshot);
    if (tree && (titles.length > maxTreeTitles || encoded.length > maxSnapshotChars)) {
      if (previous) invalidateHomeCache([workspace]);
      return;
    }
    if (JSON.stringify(previous) === encoded) return;
    const remaining = snapshots.filter(entry => entry?.workspace !== workspace).slice(1 - maxSnapshots);
    remaining.push(snapshot);
    globalThis.localStorage?.setItem(storageKey, JSON.stringify(remaining));
  } catch { /* An unavailable or full cache must not prevent opening notes. */ }
}
