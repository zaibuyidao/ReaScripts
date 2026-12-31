// mermaid@13.0.0, upstream commit 4a8460282dc6802e8c818d04d4be116b79d7d48a.
// Keep dist/mermaid.min.js and LICENSE (LICENSE.txt) verbatim from the npm
// package. This standalone build includes all diagram types and their notices.
// SHA-256 (JS) bf855332d909c8a5ec994c173e012110dea009ff1fc5d562cd736a76d4971bc5
let engine;
function loadMermaid() {
  return engine ??= import('./mermaid.min.js').then(() => {
    const api = globalThis.mermaid;
    api.initialize({startOnLoad:false, securityLevel:'strict', output:{cssVariables:false}});
    return api;
  }).catch(cause => {
    throw Object.assign(new Error('Mermaid', {cause}), {code:'LOAD_FAILED'});
  });
}

export const isMermaid = language => /^mermaid(?:\s|$)/i.test(language);
const currentTheme = () => document.body.classList.contains('dark') ? 'dark' : 'default';

// Keep 14px labels at about 12px or larger. Allow scrolling within a diagram
// when even its compact layout cannot fit, without reorienting LR/RL graphs.
const minScale = 0.88;
export const fittedWidth = width => `clamp(${width * minScale}px, 100%, ${width}px)`;

export function observeDisplay(element, refresh) {
  const changes = new MutationObserver(() => refresh());
  changes.observe(document.body, {attributes:true, attributeFilter:['class']});
  changes.observe(document.documentElement, {attributes:true, attributeFilter:['lang']});
  let width = element.clientWidth;
  const size = new ResizeObserver(() => {
    if (width === element.clientWidth) return;
    width = element.clientWidth;
    if (width) refresh();
  });
  size.observe(element);
  return () => { changes.disconnect(); size.disconnect(); };
}

// Resizing within the same layout only changes the CSS width.
export function newLayout(space) {
  return {theme:currentTheme(), lang:document.documentElement.lang, space, threshold:0};
}

export function sameLayout(previous, space) {
  return previous?.theme === currentTheme() && previous.lang === document.documentElement.lang &&
    (previous.space < previous.threshold) === (space < previous.threshold);
}

// An image keeps SVG styles, links and IDs out of the note and the REAPER bridge.
export async function renderImage(source, layout) {
  const api = await loadMermaid();
  const config = {theme:layout.theme};
  let output = await api.render('diagram', source, {config});
  if (output.diagramType.startsWith('flowchart')) {
    layout.threshold = output.width * minScale;
    if (layout.space < layout.threshold) {
      const flowchart = {minNodeWidth:28, rankSpacing:22};
      const compact = await api.render('diagram', source, {config:{...config, flowchart}});
      if (compact.width < output.width) output = compact;
    }
  }
  const {svg, diagramType, width} = output;
  const image = new Image();
  image.alt = 'Mermaid · ' + diagramType;
  image.style.cssText = 'display:block; margin:auto; max-width:none; height:auto';
  image.style.width = fittedWidth(width);
  image.width = Math.ceil(width);
  image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  await image.decode();
  return {image, width};
}
