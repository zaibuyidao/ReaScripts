import {
  At as onMounted,
  Bt as watch,
  Qt as ref,
  pt as computed,
  T as useToast,
  g as translate,
  l as getRepo,
  n as searchSortOptions,
  u as workspaceState,
  yt as h,
} from './constants.js';
import {
  _ as RouterLink,
  a as apiErrorHandler,
  c as Logo,
  d as moreIcon,
  i as SearchInput,
  l as CustomButton,
  n as useGlobalStore,
  o as getNotes,
  r as preferences,
  openNotesRoute,
} from './index.js';
import {t as LoadingIndicator} from './LoadingIndicator.js';
import {readHomeCache, writeHomeCache} from './HomeCache.js';
import {windowedRows} from './WindowedRows.js';
import {TagTree} from './TagTree.js';

let firstVisit = true;
const Home = {
  __name: 'Home',
  setup() {
    const focusOnMount = firstVisit && preferences.focusSearchOnStartup;
    firstVisit = false;
    const store = useGlobalStore();
    const loadingIndicator = ref();
    const notes = ref([]);
    const searchTerm = ref('');
    const selectedTree = ref(false);
    try { selectedTree.value = localStorage.getItem('reafolio.home.view') === 'tree'; } catch {}
    const tree = computed(() => preferences.showTagTree && selectedTree.value);
    function selectView(value) {
      selectedTree.value = value;
      try { localStorage.setItem('reafolio.home.view', value ? 'tree' : 'list'); } catch {}
    }
    const toast = useToast();
    const defaultTerm = () => preferences.homeFilter || store.config.quickAccessTerm || '*';
    const defaultSort = () => preferences.homeSort || store.config.quickAccessSort || 'lastModified';
    const cacheView = () => JSON.stringify([defaultTerm(), defaultSort(), tree.value ? 'tree' : preferences.recentNotesLimit]);
    const cacheKey = () => workspaceState.scopeSelection?.homeCacheKey ?? workspaceState.homeCacheKey;
    const binding = () => !workspaceState.initialized || workspaceState.switching || !!workspaceState.scopeSelection;
    const pending = () => binding() || workspaceState.indexing;
    const progress = () => !binding() && workspaceState.indexing && workspaceState.indexProgress;
    let activeCacheKey = cacheKey();
    let preview;
    const ready = () => !pending() && !!workspaceState.root;

    function refresh() {
      if (activeCacheKey !== cacheKey()) {
        activeCacheKey = cacheKey();
        if (workspaceState.switching || workspaceState.scopeSelection) searchTerm.value = '';
      }
      const term = searchTerm.value.trim();
      if (store.config.quickAccessHide && !term) {
        notes.value = [];
        loadingIndicator.value?.setLoaded();
        return;
      }
      const partial = progress();
      if (!ready()) {
        // Several readiness signals change while binding one folder. Keep the
        // same snapshot (and tree rows) until its identity or filter changes.
        const view = cacheView();
        if (!pending() || term) preview = undefined;
        else if (preview?.key !== activeCacheKey || preview?.view !== view)
          preview = {key:activeCacheKey, view, notes:readHomeCache(activeCacheKey, view)};
        const cached = preview?.notes;
        if (!partial || cached?.length) {
          notes.value = cached || [];
          if (cached || !pending()) loadingIndicator.value?.setLoaded();
          else loadingIndicator.value?.setLoading();
          return;
        }
      }
      if (!partial) preview = undefined;
      try {
        const args = [
          term || defaultTerm(),
          term ? 'score' : defaultSort(),
          !term && defaultSort() === 'title' ? 'asc' : 'desc',
          term || tree.value ? undefined : preferences.recentNotesLimit + 1,
        ];
        // Only SearchResults renders highlighted previews.
        notes.value = partial ? getRepo().searchPreview(tree.value, ...args) : getNotes(...args, false);
        if (!partial && !term) writeHomeCache(cacheKey(), cacheView(), notes.value, tree.value);
        if (!partial && (term || preferences.homeFilter) && !notes.value.length) {
          loadingIndicator.value?.setFailed(translate('noResults'));
        } else {
          loadingIndicator.value?.setLoaded();
        }
      } catch (error) {
        loadingIndicator.value?.setFailed();
        apiErrorHandler(error, toast);
      }
    }

    watch([
      () => workspaceState.revision,
      () => workspaceState.initialized,
      () => workspaceState.switching,
      () => workspaceState.scopeSelection,
      () => workspaceState.indexing,
      // A plain title list is complete from the directory listing. Refilter
      // only views that depend on tags or on text in newly read bodies.
      () => tree.value || searchTerm.value.trim() || defaultTerm() !== '*'
        ? workspaceState.indexProgress : !!workspaceState.indexProgress,
      () => workspaceState.homeCacheKey,
      searchTerm,
      tree,
      () => preferences.recentNotesLimit,
      () => preferences.homeFilter,
      () => preferences.homeSort,
      () => store.config.quickAccessHide,
      () => store.config.quickAccessTerm,
      () => store.config.quickAccessSort,
    ], refresh);
    onMounted(refresh);
    refresh();

    return () => {
      const searching = !!searchTerm.value.trim();
      const scan = progress();
      const heading = searching ? translate('search') : preferences.homeFilter
        ? translate('homeFilteredNotes') + ': ' + preferences.homeFilter
        : translate(defaultSort() === 'lastModified' ? 'recent' : 'allNotes');
      const visibleNotes = searching || tree.value ? notes.value : notes.value.slice(0, preferences.recentNotesLimit);
      return h('div', {class: ['home-page flex h-full justify-center', {'home-has-views': preferences.showTagTree}]}, [
        h('div', {class: 'home-content flex w-full max-w-[500px] flex-1 flex-col items-center'}, [
          h(Logo, {class: 'mb-5'}),
          h(SearchInput, {
            class: [preferences.showTagTree ? 'mb-3' : 'mb-5', 'shadow-[0_0_20px] shadow-theme-shadow'],
            initialSearchTerm: searchTerm.value,
            focusOnMount,
            navigateOnEnter: ready(),
            'onUpdate:searchTerm': value => {searchTerm.value = value;},
          }),
          preferences.showTagTree ? h('div', {class:'home-views notes-segments', 'data-reaweb-no-drag':''},
            [false, true].map(value => h('button', {
              type:'button', 'aria-pressed': tree.value === value, onClick:()=>selectView(value),
            }, translate(value ? 'homeTree' : 'homeList')))) : null,
          scan ? h('div', {class:'home-index-progress', role:'status'},
            translate('indexingNotes') + ' ' + scan.completed + ' / ' + scan.total) : null,
          h(LoadingIndicator, {
            ref: loadingIndicator,
            initialLoaded: notes.value.length > 0,
            class: 'home-recent flex min-h-0 flex-col items-center',
            hideLoader: '',
          }, {default: () => tree.value ? h(TagTree, {
            key: JSON.stringify([cacheKey(), searching]), notes:visibleNotes, searching,
            filter: searching ? '' : preferences.homeFilter,
          }) : [
            notes.value.length ? h('p', {
              class: 'mb-2 max-w-full break-words text-xs font-bold uppercase text-theme-text-very-muted',
            }, heading) : null,
            ...windowedRows(visibleNotes, note => h(RouterLink, {
              key: note.title,
              to: {name: 'note', params: {title: note.title}},
              onClickCapture: event => openNotesRoute(event, {name: 'note', params: {title: note.title}}),
            }, {default: () => [h(CustomButton, {label: note.title})]}), 2, 'home-rows'),
            ready() && !searching && notes.value.length > preferences.recentNotesLimit ? h(RouterLink, {
              to: {name: 'search', query: {term: defaultTerm(), sortBy: searchSortOptions[defaultSort()]}},
              onClickCapture: event => openNotesRoute(event, {
                name: 'search', query: {term: defaultTerm(), sortBy: searchSortOptions[defaultSort()]},
              }),
              title: translate('showMore'),
            }, {default: () => [h(CustomButton, {iconPath: moreIcon})]}) : null,
          ]}),
        ]),
      ]);
    };
  },
};

export {Home as default};
