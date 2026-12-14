/* Isolated NOA storage. Adapted from Neural Circuit Atlas v132: favorites, multi-select and keyboard handling. */
(() => {
  const $ = (id) => document.getElementById(id);
  const all = (s, root = document) => [...root.querySelectorAll(s)];
  const favorites = window.ATLAS_FAVORITES;
  const en = document.documentElement.dataset.locale === "en";
  const t = (english, chinese) => (en ? english : chinese);
  const languageLinks = all("[data-language]");
  const params = () => new URLSearchParams(location.search);
  // Locale links preserve the current route and all query state, including repeated filters.
  function updateLanguages() {
    languageLinks.forEach((link) => {
      const target = new URL(link.href);
      target.search = location.search;
      target.hash = location.hash;
      link.href = target.href;
    });
  }
  function replaceParams(next) {
    const u = new URL(location.href);
    u.search = next.toString();
    history.replaceState(null, "", u.href);
    updateLanguages();
  }
  updateLanguages();
  window.addEventListener("hashchange", updateLanguages);
  window.addEventListener("popstate", updateLanguages);
  languageLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      updateLanguages();
      try {
        localStorage.setItem("noa-language-v1", link.dataset.language);
        sessionStorage.setItem(
          "noa-position",
          JSON.stringify({
            url: link.href,
            y: window.scrollY,
            expanded: all(".facet-picker").map((x) => x.open),
            panels: all("details:not(.facet-picker)").map((x) => x.open),
          }),
        );
      } catch {}
      if (link.getAttribute("aria-current") === "true") event.preventDefault();
    });
  });
  // Restore only on the matching language destination, never on unrelated links.
  try {
    const pos = JSON.parse(sessionStorage.getItem("noa-position") || "null");
    sessionStorage.removeItem("noa-position");
    if (pos && pos.url === location.href) {
      window.addEventListener(
        "DOMContentLoaded",
        () => {
          all(".facet-picker").forEach((x, i) => {
            x.open = !!pos.expanded[i];
          });
          all("details:not(.facet-picker)").forEach((x, i) => {
            x.open = !!pos.panels[i];
          });
          if (!location.hash)
            window.scrollTo({ top: pos.y, behavior: "instant" });
        },
        { once: true },
      );
    }
  } catch {}
  // A return link never redirects to an arbitrary URL. Only a local query string is stored.
  if ($("library")) {
    document.addEventListener("click", (event) => {
      const ln = event.target.closest('a[href*="papers/"]');
      if (!ln) return;
      try {
        sessionStorage.setItem(
          "noa-back-v1",
          JSON.stringify({
            paper: ln.href.split("/").at(-2),
            query: location.search,
          }),
        );
      } catch {}
    });
  }
  const back = document.querySelector(".back a[href$='#library']");
  if (back) {
    try {
      const state = JSON.parse(sessionStorage.getItem("noa-back-v1") || "null");
      if (state && state.paper === location.pathname.split("/").at(-2)) {
        const u = new URL(back.href);
        u.search = state.query;
        back.href = u.href;
      }
    } catch {}
  }
  let timer;
  function notice(msg) {
    $("notice").textContent = msg;
    clearTimeout(timer);
    timer = setTimeout(() => {
      $("notice").textContent = "";
    }, 2200);
  }
  function syncFavorites() {
    all("[data-save]").forEach((b) => {
      const saved = favorites.has(b.dataset.save);
      b.setAttribute("aria-pressed", String(saved));
      b.title = saved
        ? t("Remove bookmark", "取消收藏")
        : t("Save paper", "收藏文献");
      b.setAttribute("aria-label", b.title);
    });
  }
  syncFavorites();
  const menu = $("toggle-menu");
  menu.onclick = () => {
    menu.setAttribute(
      "aria-expanded",
      String($("primary").classList.toggle("visible")),
    );
  };
  document.addEventListener("click", (e) => {
    if (
      $("primary").classList.contains("visible") &&
      !e.target.closest("#toggle-menu, #primary")
    )
      menu.click();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if ($("primary").classList.contains("visible")) menu.click();
      if ($("filters")?.classList.contains("visible"))
        $("close-filters").click();
    }
  });
  window.addEventListener(
    "scroll",
    () => {
      $("to-top").hidden = window.scrollY < 600;
    },
    { passive: true },
  );
  all("[data-copy],[data-share]").forEach(
    (b) =>
      (b.onclick = async () => {
        const text = b.dataset.copy || location.href;
        try {
          await navigator.clipboard.writeText(text);
          notice(t("Copied", "已复制"));
        } catch {
          window.prompt(t("Copy this text", "请复制以下内容"), text);
        }
      }),
  );
  all("[data-save]").forEach(
    (b) =>
      (b.onclick = () => {
        const id = b.dataset.save;
        if (favorites.has(id)) {
          favorites.delete(id);
          notice(t("Bookmark removed", "已取消收藏"));
        } else {
          favorites.add(id);
          notice(t("Saved on this device", "已收藏至本设备"));
        }
        window.saveAtlasFavorites();
        syncFavorites();
        if ($("library") && favoritesOnly) render();
      }),
  );
  if (!$("filters")) return;
  const section = $("collection")?.dataset.section || "literature";
  const literature = section === "literature";
  // Old shared links can still carry a keyword. Show it as a removable chip
  // on the two sections whose search boxes were retired.
  const acceptsLegacyQuery = ["interfaces", "industry"].includes(section);
  let legacyQuery = "";
  const results = document.querySelector(".paper-list, .collection-list");
  const buttons = all("[data-view]");
  const cards = all("article[data-facets]", results).map((node) => ({
    node,
    id: node.dataset.id || node.dataset.paper || node.id,
    // Only industry has an exact release date. Undated records sort last in either direction.
    date: node.dataset.date
      ? Number(node.dataset.date.replaceAll("-", ""))
      : Number(node.dataset.year) || 0,
    values: JSON.parse(node.dataset.facets),
    search: (literature
      ? node.dataset.search
      : acceptsLegacyQuery
        ? [node.dataset.paper, node.dataset.search, node.textContent].join(" ")
        : ""
    ).toLocaleLowerCase(),
  }));
  let lastOrder = "new";
  const counters = all("[data-metric]");
  const boxes = all(".facet-option input"),
    query = $("query"),
    order = $("sort");
  let favoritesOnly = false,
    page = 1;
  const pageSize = 12;
  const selected = () => boxes.filter((b) => b.checked);
  function chooseView(grid) {
    results.classList.toggle("grid", grid);
    for (const b of buttons)
      b.setAttribute(
        "aria-pressed",
        String((b.dataset.view === "grid") === grid),
      );
  }
  function chronological(a, b) {
    if (!a.date || !b.date) return b.date - a.date;
    return order.value === "old" ? a.date - b.date : b.date - a.date;
  }
  function matches(p, facets, q) {
    if (favoritesOnly && !favorites.has(p.id)) return false;
    if (!q.every((term) => p.search.includes(term))) return false;
    for (const [id, wanted] of facets) {
      const values = p.values[id] || [];
      if (wanted.length && !wanted.some((v) => values.includes(v)))
        return false;
    }
    return true;
  }
  function chip(name, onClick) {
    const b = document.createElement("button");
    b.textContent = name + " ×";
    b.setAttribute("aria-label", t("Remove ", "移除 ") + name);
    b.onclick = onClick;
    $("active").append(b);
  }
  function render(resetPage = true, write = true) {
    if (resetPage) page = 1;
    const params = new URLSearchParams();
    const input = (query?.value ?? legacyQuery).trim();
    const keyword = input.toLocaleLowerCase();
    const q = !keyword ? [] : literature ? [keyword] : keyword.split(/\s+/);
    const selectedFacets = new Map();
    $("active").replaceChildren();
    if (favoritesOnly) {
      params.set("saved", "1");
      chip(t("Saved only", "仅看收藏"), () => {
        favoritesOnly = false;
        render();
      });
    }
    if (input) {
      params.set("q", query?.value ?? input);
      chip(input, () => {
        if (query) query.value = "";
        legacyQuery = "";
        render();
      });
    }
    if (results.classList.contains("grid")) params.set("view", "grid");
    if (order.value === "old") params.set("sort", "old");
    for (const b of selected()) {
      if (!selectedFacets.has(b.name)) selectedFacets.set(b.name, []);
      selectedFacets.get(b.name).push(b.value);
      params.append(b.name, b.value);
      chip(b.nextElementSibling.textContent, () => {
        b.checked = false;
        render();
      });
    }
    const shown = cards.filter((p) => matches(p, selectedFacets, q));
    $("count").textContent = shown.length;
    $("empty").hidden = shown.length > 0;
    if (literature)
      renderPapers(
        shown,
        params,
        !!(input || selectedFacets.size || favoritesOnly),
      );
    else renderSection(shown);
    if (write) replaceParams(params);
    else updateLanguages();
    for (const b of boxes) {
      const others = new Map(selectedFacets);
      others.delete(b.name);
      const count = cards.filter(
        (p) => matches(p, others, q) && p.values[b.name].includes(b.value),
      ).length;
      b.parentNode.querySelector("small").textContent = count;
      b.disabled = !count && !b.checked;
    }
    const n = shown.length;
    $("apply-filters").textContent = literature
      ? t(
          "Show " + n + (n === 1 ? " paper" : " papers"),
          "查看 " + n + " 篇文献",
        )
      : t(
          "Show " + n + (n === 1 ? " result" : " results"),
          "查看 " + n + " 条结果",
        );
  }
  function renderSection(shown) {
    if (lastOrder !== order.value) {
      results.replaceChildren(
        ...[...cards].sort(chronological).map((card) => card.node),
      );
      lastOrder = order.value;
    }
    const visible = new Set(shown);
    for (const card of cards) card.node.hidden = !visible.has(card);
    const units = {
      interfaces: ["study", "studies"],
      computing: ["study", "studies"],
      datasets: ["entry", "entries"],
      industry: ["update", "updates"],
    };
    if (en) $("unit").textContent = units[section][shown.length === 1 ? 0 : 1];
    if (counters.length) {
      for (const counter of counters) {
        counter.textContent = shown.filter((card) =>
          card.values.task.includes(counter.dataset.metric),
        ).length;
      }
      document.querySelector(".task-totals").hidden = shown.length === 0;
    }
  }
  function renderPapers(shown, params, filtered) {
    shown.sort(chronological);
    const last = Math.max(1, Math.ceil(shown.length / pageSize));
    page = Math.min(last, Math.max(1, page));
    if (page > 1) params.set("page", page);
    $("saved").classList.toggle("active", favoritesOnly);
    $("index-label").textContent = favoritesOnly
      ? t("Saved", "我的收藏")
      : t("Literature", "文献索引");
    $("paper-list").replaceChildren(
      ...shown.slice((page - 1) * pageSize, page * pageSize).map((x) => x.node),
    );
    if ($("candidates")) $("candidates").hidden = filtered;
    $("pagination").replaceChildren();
    if (last > 1) {
      for (let i = Math.max(1, page - 2); i <= Math.min(last, page + 2); i++) {
        const b = document.createElement("button");
        b.textContent = i;
        b.setAttribute("aria-label", t("Page " + i, "第 " + i + " 页"));
        b.disabled = page === i;
        b.onclick = () => {
          page = i;
          render(false);
          $("library").scrollIntoView();
        };
        $("pagination").append(b);
      }
    }
  }
  function restore() {
    const params = new URLSearchParams(location.search);
    favoritesOnly = literature && params.get("saved") === "1";
    order.value = params.get("sort") === "old" ? "old" : "new";
    chooseView(params.get("view") === "grid");
    if (query) query.value = params.get("q") || "";
    if (acceptsLegacyQuery) legacyQuery = params.get("q") || "";
    boxes.forEach((b) => {
      b.checked = params.getAll(b.name).includes(b.value);
      if (b.checked) b.closest("details").open = true;
    });
    page = Number.parseInt(params.get("page"), 10) || 1;
    render(false, false);
  }
  restore();
  window.addEventListener("popstate", restore);
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) {
      try {
        const data = JSON.parse(
          localStorage.getItem("noa-favorites-v1") || "[]",
        );
        favorites.clear();
        data.forEach((id) => favorites.add(id));
      } catch {}
      syncFavorites();
      restore();
    }
  });
  function clear() {
    legacyQuery = "";
    if (query) query.value = "";
    favoritesOnly = false;
    boxes.forEach((b) => (b.checked = false));
  }
  all("[data-reset]").forEach(
    (b) =>
      (b.onclick = () => {
        clear();
        render();
      }),
  );
  boxes.forEach((b) => (b.onchange = () => render()));
  if (literature) {
    query.oninput = () => render();
    $("search-form").onsubmit = (event) => {
      event.preventDefault();
      render();
      $("library").scrollIntoView();
    };
    $("saved").onclick = (event) => {
      event.preventDefault();
      const wanted = !favoritesOnly;
      clear();
      favoritesOnly = wanted;
      render();
      $("library").scrollIntoView();
    };
  }
  order.onchange = () => render();
  for (const button of buttons) {
    button.onclick = () => {
      chooseView(button.dataset.view === "grid");
      const next = params();
      if (button.dataset.view === "grid") next.set("view", "grid");
      else next.delete("view");
      replaceParams(next);
    };
  }
  function drawer(show) {
    $("filters").classList.toggle("visible", show);
    $("shade").hidden = !show;
    document.body.classList.toggle("drawer", show);
    $("open-filters").setAttribute("aria-expanded", String(show));
    (show ? $("close-filters") : $("open-filters")).focus({
      preventScroll: true,
    });
  }
  $("open-filters").onclick = () => drawer(true);
  ["close-filters", "shade", "apply-filters"].forEach(
    (id) => ($(id).onclick = () => drawer(false)),
  );
  matchMedia("(max-width: 810px)").addEventListener("change", (e) => {
    if (!e.matches && $("filters").classList.contains("visible")) drawer(false);
  });
})();
