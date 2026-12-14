/* Apply before paint; storage remains optional for private/offline browsers. */
(() => {
  window.ATLAS_FAVORITES=new Set();
  try{window.ATLAS_FAVORITES=new Set(JSON.parse(localStorage.getItem('atlas-favorites-v1')||'[]'));}catch(_){}
  window.saveAtlasFavorites=()=>{try{localStorage.setItem('atlas-favorites-v1',JSON.stringify([...window.ATLAS_FAVORITES]));}catch(_){}};
  const root = document.documentElement;
  if (!root) return;
  // Carry explicit choices only across links within this atlas, never across fresh entries.
  const base = new URL('./', location.href);
  const navigation = performance.getEntriesByType('navigation')[0];
  const referrer = document.referrer && new URL(document.referrer);
  const internal = navigation?.type !== 'reload' && referrer &&
    referrer.origin === base.origin && referrer.pathname.startsWith(base.pathname);
  const key = 'circuit-visit-theme';
  let theme = 'night';
  try {
    if (internal && sessionStorage.getItem(key) === 'day') theme = 'day';
    sessionStorage.setItem(key, theme);
  } catch (_) {}
  const params = new URL(location.href);
  if (internal && params.searchParams.get('lang') === 'en') {
    root.lang = 'en';
  } else if (params.searchParams.has('lang') && /^https?:$/.test(params.protocol)) {
    params.searchParams.delete('lang');
    try { history.replaceState(null, '', params); } catch (_) {}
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
  window.addEventListener("atlas-language",()=>apply(theme));
  apply(theme);
  document.addEventListener('DOMContentLoaded', () => {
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
