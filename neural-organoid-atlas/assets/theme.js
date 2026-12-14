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
  // A locale URL always wins. Only unprefixed links use the saved preference.
  if (root.dataset.legacy === "true") {
    try {
      if (localStorage.getItem("noa-language-v1") === "zh") {
        const base = new URL(root.dataset.base, location.href);
        const route = location.pathname.slice(base.pathname.length);
        const url = new URL("zh/" + route, base);
        url.search = location.search;
        url.hash = location.hash;
        location.replace(url.href);
      }
    } catch (_) {}
  }
  const key = "noa-color-theme-v1";
  let saved;
  try {
    saved = localStorage.getItem(key);
  } catch (_) {}
  let theme =
    saved === "day" || saved === "night"
      ? saved
      : typeof matchMedia === "function" &&
          matchMedia("(prefers-color-scheme: dark)").matches
        ? "night"
        : "day";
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
      localStorage.setItem(key, theme);
    } catch (_) {}
  });
  document.addEventListener("DOMContentLoaded", () => {
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) {
        try {
          const current = localStorage.getItem(key);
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
