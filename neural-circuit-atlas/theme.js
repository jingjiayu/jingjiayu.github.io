/* Apply before paint; storage remains optional for private/offline browsers. */
(() => {
  window.ATLAS_FAVORITES=new Set();
  try{window.ATLAS_FAVORITES=new Set(JSON.parse(localStorage.getItem('atlas-favorites-v1')||'[]'));}catch(_){}
  window.saveAtlasFavorites=()=>{try{localStorage.setItem('atlas-favorites-v1',JSON.stringify([...window.ATLAS_FAVORITES]));}catch(_){}};
  const root = document.documentElement;
  if (!root) return;
  // Carry explicit choices only across links within this atlas, never across fresh entries.
  const base = new URL('./', document.currentScript?.src || location.href);
  const reader = root.hasAttribute('data-reader');
  const online = Boolean(document.currentScript?.getAttribute('src'));
  const path = location.pathname.slice(base.pathname.length);
  const navigation = performance.getEntriesByType('navigation')[0];
  const referrer = document.referrer && new URL(document.referrer);
  const internal = navigation?.type === 'reload' || referrer &&
    referrer.origin === base.origin && referrer.pathname.startsWith(base.pathname);
  const key = 'circuit-visit-theme';
  let theme = 'night';
  try {
    if (internal && sessionStorage.getItem(key) === 'day') theme = 'day';
    sessionStorage.setItem(key, theme);
  } catch (_) {}
  const params = new URL(location.href);
  let initial = params.searchParams.get('lang');
  if (!initial && internal) {
    try { initial = sessionStorage.getItem('circuit-visit-lang'); } catch (_) {}
  }
  function rememberLanguage() {
    const lang = root.lang === 'en' ? 'en' : 'both';
    try { sessionStorage.setItem('circuit-visit-lang', lang); } catch (_) {}
    if (!/^https?:$/.test(location.protocol)) return;
    const url = new URL(location.href);
    if (path === 'atlas.html' && ['brain',null].includes(url.searchParams.get('view'))) {
      url.searchParams.set('view','atlas');
    }
    if (lang==='en' || url.searchParams.has('lang') || path.startsWith('atlas')) url.searchParams.set('lang', lang);
    if (url.href !== location.href) {
      try { history.replaceState(history.state, '', url); } catch (_) {}
    }
  }
  root.lang = initial === 'en' ? 'en' : 'zh-CN';
  rememberLanguage();
  function syncReader() {
    const en = root.lang === 'en';
    const header = document.querySelector('.topbar');
    header.setAttribute('aria-label', en ? 'Site navigation' : '站点导航');
    header.querySelector('.whale-logo').setAttribute('aria-label', en ? 'Neural Circuit Atlas' : '神经环路图谱');
    for (const [id, cn, label] of [
      ['nav-search', '搜索', 'Search'],
      ['nav-favorites', '收藏夹 · 本设备保存', 'Favorites on this device']
    ]) {
      const link = document.getElementById(id);
      link.title = en ? label : cn;
      link.setAttribute('aria-label', link.title);
    }
    header.querySelectorAll('[data-lang]').forEach(b =>
      b.setAttribute('aria-pressed', String((b.dataset.lang === 'en') === en)));
    if (root.dataset.titleEn) document.title = en ? root.dataset.titleEn : root.dataset.titleBoth;
  }
  function updateLink(a) {
    if (!a || !/^https?:$/.test(base.protocol) || a.getAttribute('href').startsWith('#')) return;
    if (!(a instanceof HTMLAnchorElement) || a.hasAttribute('download')) return;
    const url = new URL(a.href);
    if (url.origin !== base.origin || !url.pathname.startsWith(base.pathname)) return;
    const rel = url.pathname.slice(base.pathname.length);
    if (!/^(?:index\.html|inventory\.html|offline\.html|atlas\.html|(?:papers|topics)\/.*)?$/.test(rel)) return;
    url.searchParams.set('lang',root.lang==='en'?'en':'both');
    if (url.href !== a.href) a.href = url.href;
  }
  // Keep the return location per visit, including same-document changes of
  // module, filter and page. A fragment keeps search terms out of server logs.
  function rememberOrigin(link) {
    if (path === 'inventory.html' || !/^https?:$/.test(base.protocol)) return;
    const dest = new URL(link.href);
    if (dest.origin !== base.origin || dest.pathname !== base.pathname+'inventory.html') return;
    const from = new URL(location.href);
    const page = document.querySelector('#pagination [aria-current][data-page]')?.dataset.page;
    if (Number(page) > 1) from.searchParams.set('page',page);
    const relative = from.pathname.slice(base.pathname.length) || './';
    dest.hash = new URLSearchParams({from:relative+from.search+from.hash}).toString();
    link.href = dest.href;
  }
  function inventoryBack() {
    const source = new URLSearchParams(location.hash.slice(1)).get('from');
    try {
      const target = source ? new URL(source,base) : referrer;
      if (target && target.protocol === base.protocol && target.origin === base.origin &&
          !target.username && !target.password && target.pathname.startsWith(base.pathname)) {
        const rel = target.pathname.slice(base.pathname.length);
        if (/^(?:index\.html|offline\.html|atlas\.html|papers\/\d+\/(?:index\.html)?|topics\/(?:[a-z0-9_-]+\/)*(?:index\.html)?)?$/i.test(rel))
          return target.href;
      }
    } catch (_) {}
    return 'index.html';
  }
  // One header for the original readers, inventory and all Atlas modules.
  // No reader HTML or embedded research metadata needs to change.
  function installNavigation() {
    const controls = document.querySelector('.topbar-right');
    if (!online || !controls || document.querySelector('.nca-nav')) return;
    const nav = document.createElement('nav');
    nav.className = 'nca-nav';
    nav.lang = 'en';
    nav.setAttribute('aria-label', 'Atlas modules');
    for (const text of ['Literature','Atlas','Circuits','Functions','Cells','Insights']) {
      const link = document.createElement('a');
      const view = text.toLowerCase();
      link.dataset.view = view;
      link.href = new URL(view==='literature' ? 'index.html' : 'atlas.html?view='+view, base).href;
      link.textContent = text;
      if (view === (path==='atlas.html' ? params.searchParams.get('view') || 'atlas' : 'literature')) {
        link.setAttribute('aria-current','page');
      }
      nav.append(link);
    }
    controls.before(nav);
    window.NCA?.nav();
    const hit = /^papers\/(\d+)\/(?:index\.html)?$/.exec(path);
    const title = document.querySelector('main h1');
    if (!hit || !title) return;
    const holder = document.createElement('div');
    holder.id = 'record-links';
    holder.dataset.paper = hit[1];
    const subtitle = title.nextElementSibling;
    (subtitle?.matches('p[data-cn]') ? subtitle : title).after(holder);
    for (const name of ['locale','shared']) {
      const script = document.createElement('script');
      script.async = false;
      script.src = new URL('atlas/'+name+'.js', base).href;
      document.head.append(script);
    }
  }
  // Keep the static reader links available with scripts disabled. Enhance all
  // shells here so that even older permanent links share the same controls.
  function installFooter() {
    const shell = document.querySelector('.page-shell');
    if (!shell || shell.querySelector('.site-footer')) return;
    const footer = shell.querySelector('footer.footer,footer.reader-footer') || document.createElement('footer');
    const credit = footer.querySelector('a[href="https://jingjiayu.github.io/"]');
    if (credit) shell.querySelector('.reader-links')?.append(credit);
    const nav = document.createElement('nav');
    nav.lang = 'en';
    nav.setAttribute('aria-label','Footer navigation');
    const inventory = path === 'inventory.html';
    const links = inventory ? [['BACK',inventoryBack()]] : [
      ['INVENTORY','inventory.html'],
      ['TOPICS','topics/', /^topics\/(?:index\.html)?$/.test(path)]
    ];
    if (/^(papers|topics)\//.test(path)) links.unshift(['BACK','index.html#explore']);
    for (const [label,target,active] of links) {
      const link = document.createElement('a');
      link.className = 'footer-brand';
      link.textContent = label;
      link.href = new URL(target,base).href;
      if (active) link.setAttribute('aria-current','page');
      if (label === 'BACK' && !inventory) {
        link.dataset.results = '';
        link.title = 'Back to literature search';
      }
      nav.append(link);
    }
    footer.className = 'footer site-footer';
    footer.replaceChildren(nav);
    if (!footer.isConnected) shell.append(footer);

    let jumps = document.querySelector('.page-jumps');
    if (!jumps) {
      jumps = document.createElement('nav');
      jumps.className = 'page-jumps';
      for (const [direction,arrow] of [['top','M12 20V4m-7 7 7-7 7 7'],['bottom','M12 4v16m-7-7 7 7 7-7']]) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'nav-icon';
        button.dataset.pageJump = direction;
        button.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+arrow+'"/></svg>';
        jumps.append(button);
      }
      document.body.append(jumps);
    }
    syncJumps();
  }
  function syncJumps() {
    const en = root.lang === 'en';
    const nav = document.querySelector('.page-jumps');
    if (!nav) return;
    nav.setAttribute('aria-label', en ? 'Page navigation' : '页面跳转');
    nav.querySelectorAll('button').forEach(button => {
      const top = button.dataset.pageJump === 'top';
      button.title = en ? (top ? 'Back to top' : 'Go to bottom') : (top ? '返回顶部' : '跳到底部');
      button.setAttribute('aria-label',button.title);
    });
  }
  function syncLinks() {
    document.querySelectorAll('a[href]').forEach(updateLink);
  }
  // The main catalogue creates article links after each page fetch.
  for (const type of ['click', 'auxclick', 'contextmenu']) {
    document.addEventListener(type, event => {
      const link = event.target.closest?.('a[href]');
      if (link && !link.getAttribute('href').startsWith('#')) {
        updateLink(link);
        if (link.pathname === base.pathname+'inventory.html') rememberOrigin(link);
      }
    }, true);
  }
  function apply(value) {
    theme = value;
    root.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = theme === 'night' ? '#07101f' : '#f4f7fc';
    const button = document.getElementById('theme-toggle');
    if (button) {
      button.innerHTML = '<span class="theme-half theme-sun" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></svg></span><span class="theme-half theme-moon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round"><path d="M20.5 14a8.5 8.5 0 0 1-10.5-10.5A8.5 8.5 0 1 0 20.5 14Z"/></svg></span>';
      button.title = root.lang==='en' ? (theme==='night'?'Switch to light mode':'Switch to dark mode') : theme === 'night' ? '切换为浅色模式' : '切换为深色模式';
      button.setAttribute('aria-label', root.lang==='en'?button.title:theme === 'night' ? '当前为深色模式，切换为浅色模式' : '当前为浅色模式，切换为深色模式');
      button.setAttribute('aria-pressed', String(theme === 'night'));
    }
  }
  window.addEventListener('atlas-language', () => {
    rememberLanguage();
    apply(theme);
    if (reader) syncReader();
    syncJumps();
    syncLinks();
  });
  apply(theme);
  // Back/forward cache restores the previous DOM, including stale controls.
  window.addEventListener('pageshow', event => {
    if (!event.persisted) return;
    try {
      apply(sessionStorage.getItem(key)==='day'?'day':'night');
      const lang = sessionStorage.getItem('circuit-visit-lang');
      if (lang && (lang==='en') !== (root.lang==='en')) {
        root.lang = lang==='en'?'en':'zh-CN';
        window.dispatchEvent(new Event('atlas-language'));
        window.atlasLocalize?.(document);
      }
    } catch (_) {}
  });
  document.addEventListener('DOMContentLoaded', () => {
    installFooter();
    installNavigation();
    if (reader) {
      document.querySelectorAll('[data-lang]').forEach(button => button.addEventListener('click', () => {
        if ((button.dataset.lang === 'en') === (root.lang === 'en')) return;
        root.lang = button.dataset.lang === 'en' ? 'en' : 'zh-CN';
        window.dispatchEvent(new Event('atlas-language'));
      }));
      syncReader();
    }
    syncLinks();
    document.querySelectorAll('[data-page-jump]').forEach(button => button.addEventListener('click', () => {
      window.scrollTo({top: button.dataset.pageJump === 'top' ? 0 : document.documentElement.scrollHeight, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
    }));
    apply(theme);
    document.getElementById('theme-toggle')?.addEventListener('click', () => {
      apply(theme === 'night' ? 'day' : 'night');
      try { sessionStorage.setItem(key, theme); } catch (_) {}
    });
  });
})();
