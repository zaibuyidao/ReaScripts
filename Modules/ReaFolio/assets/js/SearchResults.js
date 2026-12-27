import {
  At as onMounted, Bt as watch, Qt as ref, T as useToast, g as t,
  n as sorts, nt as useRouter, pt as computed, t as query, u as workspace,
  yt as h, reafolioSearchHighlights, searchTokens,
} from './constants.js';
import {
  _ as RouterLink, a as apiErrorHandler, f as emptyIcon, i as SearchInput,
  l as Button, o as getNotes, p as sortIcon, r as preferences, s as Menu,
} from './index.js';
import {t as LoadingIndicator} from './LoadingIndicator.js';
import {windowedRows} from './WindowedRows.js';

// Search context temporarily reveals useful details without changing preferences.
function searchDisplayOverrides(term) {
  const display = {preview:false, tags:false};
  const tokens = String(term || '').match(/(?:[^\s"]+|"[^"]*")+/g) || [];
  for (let token of tokens) {
    if (token.startsWith('-')) continue;
    const field = token.match(/^(title|content|tag|tags):/i);
    if (field) token = token.slice(field[0].length);
    token = token.replace(/^"|"$/g, '');
    if (!token || token === '*') continue;
    if (/^[#＃]/.test(token) || /^tags?$/i.test(field?.[1] || '')) display.tags = true;
    else display.preview = true;
  }
  return display;
}

export default {
  __name:'SearchResults',
  props:{searchTerm:String, sortBy:{type:Number, default:sorts.score}},
  setup(props) {
    const router = useRouter(), toast = useToast();
    const loading = ref(), menu = ref(), notes = ref([]);
    const term = ref(props.searchTerm || '');
    const tokens = computed(() => searchTokens(term.value));
    const display = computed(() => searchDisplayOverrides(term.value));
    const order = ['score','title','lastModified'];
    const options = computed(() => order.map(field => ({
      label:t('sortBy') + ': ' + t(field),
      command:() => router.push({name:'search', query:{[query.searchTerm]:term.value, [query.sortBy]:sorts[field]}}),
    })));
    function refresh() {
      try {
        const sort = order.find(field => sorts[field] === props.sortBy) || 'score';
        notes.value = getNotes(term.value, sort, sort === 'title' ? 'asc' : 'desc', undefined, false);
        if (notes.value.length) loading.value?.setLoaded();
        else loading.value?.setFailed(t('noResults'), emptyIcon);
      } catch (error) {
        loading.value?.setFailed();
        apiErrorHandler(error, toast);
      }
    }
    watch(() => props.searchTerm, value => { term.value = value || ''; });
    watch([term, () => props.sortBy, () => workspace.revision], refresh);
    onMounted(refresh);

    // Only compute escaped snippets and locale-specific dates for mounted rows.
    function renderRow(note) {
      const {titleHighlights, contentHighlights} = reafolioSearchHighlights(note.title, note.content, tokens.value);
      const tags = preferences.showNoteTags || display.value.tags;
      const preview = preferences.showNotePreview || display.value.preview;
      const modified = note.lastModifiedAsString;
      return h('div', {key:note.title, class:'mb-4 cursor-pointer break-words rounded px-2 py-1 hover:bg-theme-background-elevated'}, [
        h(RouterLink, {to:{name:'note',params:{title:note.title}}, class:'block'}, {default:() => [
          h('div', {class:'flex min-w-0 items-baseline'}, [
            h('span', {innerHTML:titleHighlights, title:note.title, class:'min-w-0 truncate'}),
            tags && note.tagMatches?.length ? h('span', {class:'ml-2 flex flex-wrap gap-y-1'},
              note.tagMatches.map(tag => h('span', {key:tag,class:'mr-1 rounded-full bg-theme-brand px-2 text-xs text-white'}, '#' + tag))) : null,
          ]),
          h('div', {title:modified, class:'mt-1 truncate text-xs text-theme-text-muted'}, modified),
          preview && contentHighlights ? h('p', {innerHTML:contentHighlights, class:'mt-2 line-clamp-2 text-sm text-theme-text-muted'}) : null,
        ]}),
      ]);
    }
    return () => h('div', {class:'search-page flex h-full flex-col'}, [
      h('div', {class:'flex w-full max-w-[700px] flex-1 flex-col'}, [
        h(SearchInput, {
          initialSearchTerm:term.value === '*' ? '' : term.value,
          'onUpdate:searchTerm':value => { term.value = value; }, class:'mb-2',
        }),
        h(LoadingIndicator, {ref:loading, class:'flex-1'}, {default:() => [
          h('div', {class:'flex justify-end'}, [
            h(Button, {label:options.value[props.sortBy]?.label, iconPath:sortIcon, class:'mb-1',
              onClick:event => menu.value.toggle(event)}),
            h(Menu, {ref:menu, model:options.value, popup:true}),
          ]),
          ...windowedRows(notes.value, renderRow, preferences.showNotePreview || display.value.preview ? 7 : 4),
        ]}),
      ]),
    ]);
  },
};
