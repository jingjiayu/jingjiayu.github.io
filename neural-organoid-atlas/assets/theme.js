/* Apply before paint; storage remains optional for private/offline browsers. */
(() => {
  window.ATLAS_FAVORITES = new Set();
  try {
    window.ATLAS_FAVORITES = new Set(
      JSON.parse(localStorage.getItem("noa-favorites-v1") || "[]"),
    );
  } catch (_) {}
  window.saveAtlasFavorites = () => {
    try {
      localStorage.setItem(
        "noa-favorites-v1",
        JSON.stringify([...window.ATLAS_FAVORITES]),
      );
    } catch (_) {}
  };
  const root = document.documentElement;
  if (!root) return;
  // Carry explicit choices only across links within this atlas, never across fresh entries.
  const base = new URL(root.dataset.base, location.href);
  const navigation = performance.getEntriesByType('navigation')[0];
  const referrer = document.referrer && new URL(document.referrer);
  const internal = navigation?.type !== 'reload' && referrer &&
    referrer.origin === base.origin && referrer.pathname.startsWith(base.pathname);
  const key = 'noa-visit-theme';
  let theme = 'night';
  try {
    if (internal && sessionStorage.getItem(key) === 'day') theme = 'day';
    sessionStorage.setItem(key, theme);
  } catch (_) {}
  // Resolve relative to the atlas, including when hosted in a Pages subdirectory.
  if (root.dataset.locale === 'en' && (!internal || root.dataset.legacy === 'true')) {
    const route = location.pathname.slice(base.pathname.length).replace(/^en\//, '');
    const url = new URL('zh/' + route, base);
    url.search = location.search;
    url.hash = location.hash;
    root.dataset.theme = 'night';
    location.replace(url.href);
    return;
  }
  function apply(value) {
    theme = value;
    root.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = theme === "night" ? "#0c172b" : "#ffffff";
    document.querySelectorAll("#theme-toggle [data-mode]").forEach((button) => {
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.mode === theme),
      );
    });
  }
  // Both controls and their SVGs ship in the HTML. No late layout changes.
  apply(theme);
  document.addEventListener("click", (event) => {
    const button = event.target.closest("#theme-toggle [data-mode]");
    if (!button) return;
    apply(button.dataset.mode);
    try {
      sessionStorage.setItem(key, theme);
    } catch (_) {}
  });
  document.addEventListener("DOMContentLoaded", () => {
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) {
        try {
          const current = sessionStorage.getItem(key);
          if (current === "night" || current === "day") apply(current);
        } catch (_) {}
      }
    });
    document.querySelectorAll("[data-page-jump]").forEach((button) =>
      button.addEventListener("click", () => {
        window.scrollTo({
          top:
            button.dataset.pageJump === "top"
              ? 0
              : document.documentElement.scrollHeight,
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
            .matches
            ? "instant"
            : "smooth",
        });
      }),
    );
    apply(theme);
  });
})();
