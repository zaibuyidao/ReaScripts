import {Qt as ref, g as t, yt as h, pt as computed} from './constants.js';
import {windowedRows} from './WindowedRows.js';
import {t as router, openNotesRoute} from './index.js';

// A note can belong to several branches. Count it once per ancestor.
function groupNotes(notes) {
  const roots = new Map(), paths = [];
  for (const note of notes) {
    const seen = new Set();
    for (const tag of note.tagMatches?.length ? note.tagMatches : ['']) {
      let children = roots, path = '', branch;
      for (const name of tag.split('/')) {
        path = path ? path + '/' + name : name;
        if (!children.has(name)) {
          children.set(name, {name, path, count:0, children:new Map(), notes:[]});
          paths.push(path);
        }
        branch = children.get(name);
        if (!seen.has(path)) branch.count++;
        seen.add(path);
        children = branch.children;
      }
      branch.notes.push(note);
    }
  }
  return {roots, paths};
}

function icon(d, className) {
  return h('svg', {class:className, viewBox:'0 0 24 24', fill:'none', stroke:'currentColor',
    'stroke-width':1.7, 'stroke-linejoin':'round', 'stroke-linecap':'round', 'aria-hidden':true},
  [h('path', {d})]);
}

export const TagTree = {
  props: {notes:Array, searching:Boolean, filter:String},
  setup(props) {
    const tree = computed(() => groupNotes(props.notes));
    const collapsed = ref(new Set());
    function renderNote(note, attrs) {
      const to = {name:'note', params:{title:note.title}};
      // The home tree has no active note. A regular anchor preserves native
      // modified clicks without a reactive route subscription for every row.
      return h('li', attrs, [h('a', {
        href:router.resolve(to).href, title:note.title, onClick:event=>openNotesRoute(event, to),
      }, [
        icon('M6 3h8l5 5v13H6zM14 3v6h5M9 13h7M9 17h5', 'tag-file'),
        h('span', null, note.title),
      ])]);
    }
    const rows = computed(() => {
      const result = [];
      function visit(children, depth) {
        const branches = [...children.values()].sort((a,b) => !a.name - !b.name || a.name.localeCompare(b.name));
        for (const branch of branches) {
          const closed = collapsed.value.has(branch.path);
          result.push({branch, depth, closed, key:'tag:' + branch.path});
          if (closed) continue;
          visit(branch.children, depth + 1);
          for (const note of branch.notes)
            result.push({note, depth:depth+1, key:JSON.stringify([branch.path,note.title])});
        }
      }
      visit(tree.value.roots, 0);
      return result;
    });
    function renderRow({key, depth, note, branch, closed}) {
      const attrs = {key, class:depth ? 'tag-child' : '', style:{'--depth':depth}};
      if (note) return renderNote(note, attrs);
      const {path, name, count} = branch;
      return h('li', attrs, [
        h('button', {
          type:'button', 'aria-expanded':!closed, title:path ? '#' + path : t('untaggedNotes'),
          onClick:()=>closed ? collapsed.value.delete(path) : collapsed.value.add(path),
        }, [
          icon('M9 6l6 6-6 6', 'tag-arrow'),
          icon('M3 6a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z', 'tag-folder'),
          h('span', null, name || t('untaggedNotes')),
          h('small', null, count),
        ]),
      ]);
    }
    return () => {
      const {paths} = tree.value;
      const expand = paths.some(path => collapsed.value.has(path));
      return h('section', {class:'tag-tree', 'data-reaweb-no-drag':''}, [
        h('div', {class:'tag-tree-header'}, [
          h('span', null, props.searching ? t('search') : props.filter || t('allNotes')),
          paths.length ? h('button', {type:'button',
            onClick:()=>{ collapsed.value = new Set(expand ? [] : paths); },
          }, t(expand ? 'expandTree' : 'collapseTree')) : null,
        ]),
        ...windowedRows(rows.value, renderRow, 2, '', 'ul'),
        h('p', null, t('treeHint')),
      ]);
    };
  },
};
