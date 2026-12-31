import {isMermaid, newLayout, sameLayout, observeDisplay, renderImage} from './render.js';
import {editHint, errorNotice} from './messages.js';

// The highlighter builds a CSS class from the language. Keep any additional
// fence metadata in the real document, but pass just the language to its UI.
function displayNode(node) {
  const language = node.attrs.language.split(/\s/, 1)[0];
  return language === node.attrs.language ? node :
    node.type.create({...node.attrs, language}, node.content, node.marks);
}

// Keep Toast UI's code block as the sole editable contentDOM. ProseMirror
// handles cursor movement, history, paste and serialization as for normal code.
export function withDiagramEditor(codeBlock, TextSelection) {
  return (node, view, getPos, events) => {
    if (!isMermaid(node.attrs.language)) return codeBlock(node, view, getPos, events);

    const source = codeBlock(displayNode(node), view, getPos, events);
    const dom = document.createElement('div');
    dom.className = 'mermaid-block';
    const chart = document.createElement('button');
    chart.type = 'button';
    chart.contentEditable = 'false';
    chart.style.cssText = 'display:block; box-sizing:border-box; width:100%; height:auto;' +
      'padding:10px 0; margin:2px 0 8px; border:0; overflow-x:auto;' +
      'background:transparent; color:inherit; cursor:pointer;' +
      'font:inherit; overflow-wrap:anywhere; user-select:none';
    dom.append(source.dom, chart);

    let timer, revision = 0, layout;
    function schedule(delay = 0) {
      clearTimeout(timer);
      const request = ++revision;
      timer = setTimeout(async () => {
        if (!dom.getClientRects().length) return;
        layout = newLayout(dom.clientWidth);
        chart.title = editHint();
        const text = node.textContent;
        let result = chart.title;
        if (text.trim()) {
          try {
            const {image} = await renderImage(text, layout);
            image.draggable = false;
            result = image;
          } catch (error) {
            result = errorNotice(error, layout.theme);
          }
        }
        if (request === revision) {
          if (!sameLayout(layout, dom.clientWidth)) return schedule();
          if (result instanceof HTMLImageElement) chart.setAttribute('aria-label', chart.title);
          else chart.removeAttribute('aria-label');
          chart.replaceChildren(result);
        }
      }, delay);
    }

    let pendingClose;
    function outside(event) {
      clearTimeout(pendingClose);
      if (dom.contains(event.target) || source.languageSelectBox?.wrapper.contains(event.target)) return;
      // Collapsing on the first click would move a second diagram out from
      // under the pointer before its double-click can be delivered.
      if (event.detail === 1 && event.target.closest('.mermaid-block > button')) {
        pendingClose = setTimeout(close, 450);
      } else close();
    }

    function selectSource(event) {
      if (!(event.ctrlKey || event.metaKey) || event.altKey || event.shiftKey ||
          event.isComposing || event.key.toLowerCase() !== 'a') return;
      const {state} = view;
      const start = getPos() + 1, end = start + node.content.size;
      if (state.selection.from < start || state.selection.to > end) return;
      event.preventDefault();
      event.stopPropagation();
      view.dispatch(state.tr.setSelection(TextSelection.create(state.doc, start, end)));
    }

    // Some WebViews replace the <code> element itself when a multiline
    // insertion replaces all its text. Keep that edit in a single transaction.
    function insertLines(event) {
      if (event.inputType !== 'insertText' || !event.cancelable || event.isComposing ||
          !/[\r\n]/.test(event.data)) return;
      const {state} = view;
      const {$from, $to} = state.selection;
      if ($from.parent !== node || $to.parent !== node) return;
      event.preventDefault();
      view.dispatch(state.tr.insertText(event.data.replace(/\r\n?/g, '\n')).scrollIntoView());
    }

    function close() {
      clearTimeout(pendingClose);
      document.removeEventListener('click', outside, true);
      view.dom.removeEventListener('keydown', selectSource, true);
      view.dom.removeEventListener('beforeinput', insertLines, true);
      source.dom.hidden = true;
      dom.contentEditable = 'false';
      chart.setAttribute('aria-expanded', 'false');
    }

    function edit() {
      const start = getPos() + 1;
      source.dom.hidden = false;
      dom.removeAttribute('contenteditable');
      chart.setAttribute('aria-expanded', 'true');
      document.addEventListener('click', outside, true);
      view.dom.addEventListener('keydown', selectSource, true);
      view.dom.addEventListener('beforeinput', insertLines, true);
      const {state} = view;
      const cursor = TextSelection.create(state.doc, start + node.content.size);
      view.dispatch(state.tr.setSelection(cursor).scrollIntoView());
      view.focus();
    }

    // A single mouse click must leave the image in place for the second click.
    chart.ondblclick = edit;
    chart.onclick = event => { if (!event.detail) edit(); }; // Enter or Space
    close();
    const stopObserving = observeDisplay(dom, () => {
      if (!sameLayout(layout, dom.clientWidth)) schedule();
    });
    function modeChanged(mode) {
      if (mode === 'wysiwyg') schedule();
      else close();
    }
    events.listen('changeMode', modeChanged);
    schedule();

    return {
      dom, contentDOM:source.contentDOM,
      stopEvent: event => chart.contains(event.target),
      ignoreMutation: ({type, target}) => chart.contains(target) ||
        (type === 'attributes' && (target === dom || target === source.dom)),
      update(next) {
        if (!next.sameMarkup(node) || !source.update(displayNode(next))) return false;
        if (node.textContent !== next.textContent) schedule(150);
        node = next;
        return true;
      },
      destroy() {
        revision++;
        clearTimeout(timer);
        close();
        stopObserving();
        events.removeEventHandler('changeMode', modeChanged);
        source.destroy();
      },
    };
  };
}
