// Toast UI provides plain-text runs and inclusive ranges for extended autolinks.
// The route contains the title only. A label never becomes a file name or URL.
export const wiki = /\[\[([^\[\]|\r\n]+)(?:\|([^\[\]\r\n]*))?\]\]/g;
export const key = title => title.normalize('NFC').toLowerCase();
const linkPath = '#/note/';

export function withNoteLinks(text, others, resolve) {
  const byStart = (a, b) => a.range[0] - b.range[0];
  if (!text.includes('[[')) return others.sort(byStart);
  const links = [];
  for (const match of text.matchAll(wiki)) {
    const title = match[1].trim();
    if (!title) continue;
    links.push({
      text:match[2]?.trim() || title, url:resolve(title),
      range:[match.index, match.index + match[0].length - 1],
    });
  }
  // An email, tag or URL inside a label must not split the link in two.
  if (!others.length) return links;
  let i = 0;
  const separate = others.sort(byStart).filter(other => {
    while (i < links.length && links[i].range[1] < other.range[0]) i++;
    return i === links.length || links[i].range[0] > other.range[1];
  });
  return links.concat(separate).sort(byStart);
}

export function titleFromHref(href) {
  if (!href?.startsWith(linkPath)) return '';
  try { return decodeURIComponent(href.slice(linkPath.length).split(/[?#]/)[0]); }
  catch { return ''; }
}

// The visual editor serializes a changed paragraph as ordinary Markdown links.
// Retain the portable wiki spelling when its parsed document is equivalent.
export function restoreNoteLinks(markdown) {
  // Typing both brackets manually in visual mode creates escaped text.
  const source = markdown.replace(/\\\[\\\[([^\[\]\r\n]+?)\\\]\\\]/g,
    (_, body) => '[[' + body.replace(/\\([*_~|])/g, '$1') + ']]');
  return source.replace(/\[([^\[\]\r\n]+)\]\((#\/note\/[^)\r\n]+)\)/g, (raw, label, href) => {
    const title = titleFromHref(href);
    if (!title || /[\[\]|\r\n]/.test(title)) return raw;
    const text = label.replace(/\\([\\*_~|])/g, '$1');
    return '[[' + title + (text === title ? '' : '|' + text) + ']]';
  });
}

function catalog(repo) {
  const preview = repo.preview;
  return preview && !preview.stale() ? preview.rows : repo.notes;
}

export function noteChoices(repo, query, current) {
  const term = key(query.trim()), self = key(current || '');
  const starts = [], contains = [];
  for (const [id, note] of catalog(repo)) {
    if (id === self || !id.includes(term) || /[\[\]|]/.test(note.title)) continue;
    (id.startsWith(term) ? starts : contains).push(note.title);
  }
  const compare = (a,b) => a.localeCompare(b);
  return starts.sort(compare).concat(contains.sort(compare));
}

// Use the same notebook, case normalization and navigation guards as Home.
// Only successful internal jumps contribute to this component's back stack.
export function createNoteNavigation({repo, router, state, trail, title, notify, translate, blocked, create}) {
  let pending = false;
  async function go(target, back = false) {
    if (!target || pending || blocked() || state.switching || state.scopeSelection) return;
    const root = repo.root;
    const source = title();
    if (key(target) === key(source)) return;
    pending = true;
    try {
      const id = key(target);
      let destination = catalog(repo).get(id)?.title;
      if (!destination) {
        const matches = (await repo.noteEntries(root)).filter(entry => key(entry.name.slice(0,-3)) === id);
        if (matches.length === 1) destination = matches[0].name.slice(0,-3);
      }
      if (root !== repo.root || source !== title() || blocked() || state.switching || state.scopeSelection) return;
      if (!destination) {
        if (back) {
          notify(translate('linkMissing') + ' “' + target + '”');
          return;
        }
        if (!await create(target) || repo.root !== root) return;
        destination = target;
      }
      const route = {name:'note', params:{title:destination}};
      const failure = back ? await router.replace(route) : await router.push(route);
      if (failure || root !== repo.root || router.currentRoute.value.params.title !== destination) return;
      if (back) trail.value.pop();
      else {
        // A leave guard may have saved a new title before the route changed.
        const previous = title() === destination ? source : title();
        if (previous) trail.value.push(previous);
      }
    } catch (error) { notify(error.message); }
    finally { pending = false; }
  }
  function previous() { return go(trail.value.at(-1), true); }
  function onKey(event) {
    if (event.key !== 'ArrowLeft' || !event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
        event.isComposing || !trail.value.length || document.querySelector('[data-reafolio-modal]')) return;
    event.preventDefault();
    event.stopPropagation();
    if (!event.repeat) previous();
  }
  function onTitleChange() {
    if (!pending) trail.value = [];
  }
  return {go, previous, onKey, onTitleChange};
}

function inCodeOrLink(editor, pos) {
  if (editor.isMarkdownMode()) {
    let node = editor.toastMark.findNodeAtPosition([pos.index(0) + 1, pos.pos - pos.start(1) + 1]);
    while (node) {
      if (['codeBlock','code','htmlBlock','image'].includes(node.type) ||
          node.type === 'link' && !node.extendedAutolink) return true;
      node = node.parent;
    }
  } else {
    if (pos.parent.type.spec.code || pos.parent.type.name === 'codeBlock') return true;
    if (pos.marks().some(mark => ['code','link'].includes(mark.type.name))) return true;
  }
  return false;
}

function textAt(pos) {
  // A leaf node occupies one position in the editor model.
  return pos.parent.textBetween(0, pos.parent.content.size, '\n', '\uFFFC');
}

function trigger(editor) {
  const view = editor.getCurrentModeEditor().view;
  const {empty, $from} = view.state.selection;
  if (!empty || !view.hasFocus() || !$from.depth || view.composing) return;
  // Note filenames are limited to 240 bytes. Avoid copying a long paragraph
  // on every keystroke while looking for the opening brackets.
  const offset = $from.parentOffset;
  const before = $from.parent.textBetween(Math.max(0, offset - 244), offset, '\n', '\uFFFC');
  const match = /(?:^|[^\\\[])\[\[([^\[\]|\r\n]*)$/.exec(before);
  if (!match) return;
  const from = $from.pos - match[1].length - 2;
  if (inCodeOrLink(editor, view.state.doc.resolve(from))) return;
  const rest = textAt($from).slice(offset);
  const closing = /^[^\[\]|\r\n]*(?:\|[^\[\]\r\n]*)?\]\]/.exec(rest);
  const suffix = closing?.[0].match(/\|.*\]\]$/)?.[0] || ']]';
  return {view, query:match[1], from, to:$from.pos + (closing?.[0].length || 0), suffix};
}

function rawTarget(editor, event) {
  const view = editor.getCurrentModeEditor().view;
  if (!view.dom.contains(event.target)) return;
  const hit = view.posAtCoords({left:event.clientX, top:event.clientY});
  if (!hit) return;
  const pos = view.state.doc.resolve(hit.pos);
  if (!pos.depth || inCodeOrLink(editor, pos)) return;
  for (const match of textAt(pos).matchAll(wiki)) {
    if (match.index <= pos.parentOffset && pos.parentOffset < match.index + match[0].length) return match[1].trim();
  }
}

export function installInternalLinks({element, editor, open, repo, current, translate, resolve}) {
  const events = new AbortController();
  const listen = (target, type, fn, capture = false) =>
    target.addEventListener(type, fn, {capture, signal:events.signal});
  function follow(event) {
    const anchor = event.target.closest('a');
    const modified = event.ctrlKey || event.metaKey;
    let title = titleFromHref(anchor?.getAttribute('href'));
    if (!title && !anchor && editor && modified) title = rawTarget(editor, event);
    if (!title) return;
    event.preventDefault();
    if (event.button !== 0 || editor && !modified && !anchor?.closest('.toastui-editor-md-preview')) return;
    event.stopImmediatePropagation();
    open(title);
  }
  listen(element, 'click', follow, true);
  listen(element, 'auxclick', follow, true);
  // Annotate rendered links only. Never write presentation attributes into
  // the visual editor's editable DOM or its Markdown serialization.
  function markMissing() {
    const library = repo();
    const notes = catalog(library);
    const ready = library.indexReady || notes !== library.notes;
    const surface = editor ? element.querySelector('.toastui-editor-md-preview') : element;
    for (const anchor of surface?.querySelectorAll('a[href^="#/note/"]') || []) {
      const target = titleFromHref(anchor.getAttribute('href'));
      if (!target) continue;
      const missing = ready && !notes.has(key(target));
      anchor.classList.toggle('note-link-missing', missing);
      anchor.title = missing ? translate('createLinked') + ' “' + target + '”' : target;
    }
  }
  const changes = new MutationObserver(markMissing);
  const preview = editor ? element.querySelector('.toastui-editor-md-preview') : element;
  if (preview) changes.observe(preview, {childList:true, subtree:true});
  const stop = repo().onChange(markMissing);
  function dispose() { changes.disconnect(); stop(); events.abort(); }
  markMissing();
  if (!editor) return dispose;

  let popup, active, choices, selected, frame, composing = false;
  function close() {
    cancelAnimationFrame(frame);
    frame = null;
    popup?.remove();
    active?.view.dom.removeAttribute('aria-activedescendant');
    active?.view.dom.removeAttribute('aria-controls');
    popup = active = null;
  }
  function accept() {
    const next = trigger(editor);
    if (!next || !active || active.from !== next.from || active.query !== next.query) return close();
    const title = choices[selected];
    if (!title) return close();
    close();
    const {view, from, to, suffix} = next;
    const tr = view.state.tr;
    if (editor.isMarkdownMode()) {
      tr.insertText('[[' + title + suffix, from, to);
    } else {
      const label = suffix.slice(1, -2).trim() || title;
      const link = view.state.schema.marks.link.create({linkUrl:resolve(title)});
      tr.insertText(label, from, to).addMark(from, from + label.length, link).removeStoredMark(link.type);
    }
    view.dispatch(tr.scrollIntoView());
    view.focus();
  }
  function select(index) {
    const rows = popup.querySelectorAll('[role=option]');
    if (!rows.length) return;
    rows[selected]?.setAttribute('aria-selected','false');
    selected = (index + rows.length) % rows.length;
    const row = rows[selected];
    row.setAttribute('aria-selected','true');
    active.view.dom.setAttribute('aria-activedescendant', row.id);
    row.scrollIntoView({block:'nearest'});
  }
  function position() {
    const rect = active.view.coordsAtPos(active.view.state.selection.from);
    const width = popup.offsetWidth, height = popup.offsetHeight;
    popup.style.left = Math.max(8, Math.min(rect.left, innerWidth - width - 8)) + 'px';
    const y = rect.bottom + height + 14 > innerHeight ? rect.top - height - 6 : rect.bottom + 6;
    popup.style.top = Math.max(8, Math.min(y, innerHeight - height - 8)) + 'px';
  }
  function update() {
    frame = null;
    if (composing) return;
    const next = trigger(editor);
    if (!next) return close();
    if (active && active.from === next.from && active.query === next.query && active.view === next.view) return;
    close();
    active = next;
    selected = 0;
    choices = noteChoices(repo(), active.query, current()).slice(0, 30);
    popup = document.createElement('div');
    popup.className = 'note-link-picker';
    popup.setAttribute('data-reaweb-no-drag','');
    popup.id = 'note-link-options';
    popup.setAttribute('role','listbox');
    popup.setAttribute('aria-label', translate('linkNote'));
    if (!choices.length) popup.textContent = translate('linkNoMatch');
    choices.forEach((title, i) => {
      const row = document.createElement('div');
      row.id = 'note-link-' + i;
      row.setAttribute('role','option');
      row.dataset.index = i;
      const query = active.query.trim();
      const at = query ? title.toLowerCase().indexOf(query.toLowerCase()) : -1;
      if (at === -1) row.textContent = title;
      else {
        const match = document.createElement('mark');
        match.textContent = title.slice(at, at + query.length);
        row.append(title.slice(0, at), match, title.slice(at + query.length));
      }
      row.title = title;
      popup.append(row);
    });
    document.body.append(popup);
    active.view.dom.setAttribute('aria-controls', popup.id);
    popup.onmousedown = event => {
      event.preventDefault();
      const row = event.target.closest('[role=option]');
      if (row) { selected = Number(row.dataset.index); accept(); }
    };
    popup.onmousemove = event => {
      const row = event.target.closest('[role=option]');
      if (row && Number(row.dataset.index) !== selected) select(Number(row.dataset.index));
    };
    position();
    select(0);
  }
  function schedule() {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(update);
  }
  listen(element, 'compositionstart', () => { composing = true; close(); }, true);
  listen(element, 'compositionend', () => { composing = false; schedule(); }, true);
  listen(element, 'input', schedule, true);
  listen(element, 'keyup', event => {
    if (!event.isComposing && !['Escape','Enter','Tab','ArrowDown','ArrowUp'].includes(event.key)) schedule();
  });
  listen(element, 'keydown', event => {
    if (composing || event.isComposing || event.keyCode === 229 || event.altKey || event.ctrlKey || event.metaKey) return;
    if (frame && (event.key === 'Enter' || event.key === 'Tab')) {
      cancelAnimationFrame(frame);
      update();
    }
    if (!popup) return;
    if (event.key === 'Escape') close();
    else if (!choices.length) return;
    else if (event.key === 'ArrowDown') select(selected + 1);
    else if (event.key === 'ArrowUp') select(selected - 1);
    else if (event.key === 'Enter' || event.key === 'Tab' && !event.shiftKey) accept();
    else return;
    event.preventDefault();
    event.stopImmediatePropagation();
  }, true);
  listen(document, 'pointerdown', event => { if (!popup?.contains(event.target)) close(); }, true);
  listen(element, 'focusout', close);
  listen(element, 'scroll', close, true);
  listen(window, 'resize', close);
  return () => { close(); dispose(); };
}
