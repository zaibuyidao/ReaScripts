import {Qt as ref, yt as h} from './constants.js';

// Variable-height rows are grouped so a long result list only needs a few
// live groups. Preserve measured heights on eviction and keep keyboard focus.
const pageSize = 24;
const RowPage = {
  props: {rows:Array, renderRow:Function, first:Boolean, estimate:Number, tag:String, className:String},
  setup(props) {
    const visible = ref(props.first);
    let observer, height, nearby = false;
    function hide(element) {
      if (nearby || !visible.value || element.contains(document.activeElement)) return;
      height = element.getBoundingClientRect().height;
      visible.value = false;
    }
    function mount({el}) {
      let root = el.parentElement;
      while (root && !/auto|scroll/.test(getComputedStyle(root).overflowY)) root = root.parentElement;
      observer = new IntersectionObserver(entries => {
        nearby = entries[entries.length - 1].isIntersecting;
        if (nearby) visible.value = true;
        else hide(el);
      }, {root, rootMargin:'750px 0px'});
      observer.observe(el);
    }
    return () => h(props.tag, {
      class:['result-page', props.className],
      style:visible.value ? null : {height:height ? height + 'px' : props.rows.length * props.estimate + 'rem'},
      onVnodeMounted:mount,
      onVnodeBeforeUnmount:() => observer?.disconnect(),
      onFocusout:event => {
        const el = event.currentTarget;
        queueMicrotask(() => hide(el));
      },
    }, visible.value ? props.rows.map(props.renderRow) : []);
  },
};

export function windowedRows(rows, renderRow, estimate, className = '', tag = 'div') {
  if (rows.length <= 120 || typeof IntersectionObserver !== 'function') {
    const children = rows.map(renderRow);
    return tag === 'ul' ? [h(tag, null, children)] : children;
  }
  const pages = [];
  for (let start = 0; start < rows.length; start += pageSize) {
    pages.push(h(RowPage, {
      key:start, first:start === 0, estimate, tag, className, renderRow,
      rows:rows.slice(start, start + pageSize),
    }));
  }
  return pages;
}
