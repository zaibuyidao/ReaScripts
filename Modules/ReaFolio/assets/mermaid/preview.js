import {isMermaid, newLayout, sameLayout, observeDisplay, fittedWidth, renderImage} from './render.js';
import {errorNotice} from './messages.js';
import {withDiagramEditor} from './wysiwyg.js';

async function diagram(source, layout) {
  const {image, width} = await renderImage(source, layout);
  image.style.width = '100%';

  // Fit narrow REAPER windows without changing the author's layout direction.
  // A native button also lets keyboard users expand the chart at full size.
  const button = document.createElement('button');
  button.type = 'button';
  button.style.cssText = 'display:block; height:auto; margin:auto; padding:0; border:0; background:none';
  button.append(image);
  function zoom(expanded) {
    button.setAttribute('aria-pressed', String(expanded));
    button.style.cursor = expanded ? 'zoom-out' : 'zoom-in';
    button.style.width = expanded
      ? `clamp(${width * 1.25}px, 150%, ${width * 2}px)` : fittedWidth(width);
  }
  zoom(false);
  button.onclick = () => zoom(button.getAttribute('aria-pressed') !== 'true');
  return button;
}

function watchPreview(events) {
  let content, frame, stopObserving;
  const blocks = new WeakMap();

  async function draw(code) {
    const pre = code.parentElement;
    if (sameLayout(blocks.get(code), pre.clientWidth)) return;
    const job = newLayout(pre.clientWidth);
    blocks.set(code, job);
    const source = code.textContent;
    if (!source.trim()) return;
    let result;
    try {
      result = await diagram(source, job);
    } catch (error) {
      result = errorNotice(error, job.theme);
      result.style.marginBottom = '10px';
    }
    // An edit, theme change or navigation may have replaced this render.
    if (blocks.get(code) !== job || !content?.contains(code)) return;
    if (!sameLayout(job, pre.clientWidth)) return schedule();
    code.hidden = result instanceof HTMLButtonElement;
    pre.style.overflowX = 'auto';
    pre.style.background = code.hidden ? 'transparent' : '';
    pre.style.padding = code.hidden ? '10px 0' : '';
    pre.replaceChildren(result, code);
  }

  function schedule() {
    if (!content || frame) return;
    frame = requestAnimationFrame(() => {
      frame = null;
      // Toast UI keeps an up-to-date, hidden preview while typing.
      if (!content.getClientRects().length) return;
      for (const code of content.querySelectorAll('pre > code[data-language="mermaid" i]')) {
        void draw(code);
      }
    });
  }

  events.listen('afterPreviewRender', ({previewContent}) => {
    if (!content) {
      content = previewContent;
      stopObserving = observeDisplay(content, schedule);
    }
    schedule();
  });
  events.listen('changePreviewTabPreview', schedule);
  events.listen('changePreviewStyle', schedule);
  events.listen('changeMode', schedule);
  events.listen('destroy', () => {
    cancelAnimationFrame(frame);
    stopObserving?.();
    content = null;
  });
}

// Wrap the existing Toast UI highlighter for both the viewer and editor.
// Its raw HTML path would lose literal tags and entities in diagram labels.
export function withMermaid(highlighter) {
  return context => {
    const plugin = highlighter(context);
    const views = plugin.wysiwygNodeViews;
    views.codeBlock = withDiagramEditor(views.codeBlock, context.pmState.TextSelection);
    const highlight = plugin.toHTMLRenderers.codeBlock;
    let watching = false;
    plugin.toHTMLRenderers.codeBlock = (node, options) => {
      if (!node.isFenced || !isMermaid(node.info)) return highlight(node, options);
      if (!watching) {
        watchPreview(context.eventEmitter);
        watching = true;
      }
      return options.origin();
    };
    return plugin;
  };
}
