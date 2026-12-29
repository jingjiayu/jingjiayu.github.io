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
            afterLoad(() => window.scrollTo({ top: pos.y, behavior: "instant" }));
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
  // Shared literature and collection pager. The header, locale, bookmarks and drawer use the original atlas code.
  const list = $("paper-list"), pager = $("pagination");
  const meta = JSON.parse(list.dataset.catalog), pageSize = meta.size;
  const language = en ? "en" : "zh";
  const section = $("collection")?.dataset.section;
  const articleId = el => el.dataset.id || el.dataset.paper || el.id;
  const units = {interfaces:["study","studies"],computing:["study","studies"],datasets:["entry","entries"],industry:["update","updates"]};
  const base = new URL(document.documentElement.dataset.base, location.href);
  const busy = list.querySelector(".index-loading");
  const boxes = all(".facet-option input"), view = all("[data-view]");
  const defaults = boxes.map(b => Number(b.parentNode.querySelector("small").textContent));
  const legacy = ["interfaces","industry"].includes(section);
  const query = $("query") || {value:""}, order = $("sort");
  const cache = new Map(), failed = new Set();
  let request = 0, page = 1, favoritesOnly = false;
  function afterLoad(fn) {
    if (list.hasAttribute("aria-busy")) list.addEventListener("painted",fn,{once:true});
    else fn();
  }
  function load(key) {
    if (cache.has(key)) return cache.get(key);
    const version = meta.versions[key];
    if (!version) throw Error("Unknown page");
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000);
    const url = new URL("assets/" + (section || "papers") + "-" + key + ".js?v=" + version, base);
    const job = fetch(url, {signal:controller.signal, cache:failed.has(key)?"reload":"default"})
      .then(response => {
        if (!response.ok) throw Error("Catalogue request failed");
        return response.json();
      })
      .then(([v,rows]) => {
        if (v !== version || !Array.isArray(rows)) throw Error("Catalogue version changed");
        failed.delete(key);
        return rows;
      })
      .catch(error => { failed.add(key); cache.delete(key); throw error; })
      .finally(() => clearTimeout(timeout));
    cache.set(key, job);
    return job;
  }
  // Same page window, compact picker and navigation labels as Neural Circuit Atlas.
  function drawPager(last) {
    pager.hidden=last<2;
    pager.setAttribute?.('aria-label',section?t('Results pages','结果翻页'):t('Research pages','文献翻页'));
    if(pager.hidden){pager.innerHTML='';return}
    const step=(delta,label)=>`<button type="button" class="page-step" data-page="${page+delta}" ${page+delta<1||page+delta>last?'disabled':''}>${label}</button>`;
    const nearby=[];
    for(let n=1;n<=last;n++){
      if(n===1||n===last||Math.abs(n-page)<=1||(page<=4&&n<=5)||(page>=last-3&&n>=last-4))nearby.push(n);
    }
    const numbers=nearby.map((n,i)=>{
      const gap=i&&n-nearby[i-1]>1?'<span aria-hidden="true">…</span>':'';
      const label=en?'Page '+n:'第 '+n+' 页';
      return gap+`<button type="button" data-page="${n}" aria-label="${label}" ${n===page?'aria-current="page" disabled':''}>${n}</button>`;
    }).join('');
    const options=Array.from({length:last},(_,i)=>`<option value="${i+1}" ${page===i+1?'selected':''}>${i+1} / ${last}</option>`).join('');
    pager.innerHTML=step(-1,en?'Previous':'上一页')+
      `<div class="page-numbers">${numbers}</div><div class="page-picker"><select aria-label="${en?'Go to page':'选择页码'}">${options}</select></div>`+
      step(1,en?'Next':'下一页');
  }
  function turnPage(n) {
    page = n;
    render(false);
    const title=$("index-label") || document.querySelector(".collection-count");
    title.setAttribute("tabindex","-1");
    title.focus({preventScroll:true});
    title.scrollIntoView({block:"start",behavior:"instant"});
  }
  pager.addEventListener("click",event=>{
    const b=event.target.closest("button[data-page]");
    if(b&&!b.disabled)turnPage(Number(b.dataset.page));
  });
  pager.addEventListener("change",e=>turnPage(Number(e.target.value)));
  function chooseView(grid){
    list.classList.toggle("grid",grid);
    for(const b of view)b.setAttribute("aria-pressed",String((b.dataset.view==="grid")===grid));
  }
  function chip(name,clearOne) {
    const b=document.createElement("button");
    b.textContent=name+" ×";
    b.setAttribute("aria-label",t("Remove ","移除 ")+name);
    b.onclick=()=>{clearOne();render();};
    $("active").append(b);
  }
  function criteria() {
    const p=new URLSearchParams(), groups=new Map();
    const input=query.value.trim(), saved=favoritesOnly, old=order.value==="old";
    $("active").replaceChildren();
    $("saved").classList.toggle("active",saved);
    if(!section)$("index-label").textContent=saved?t("Saved","我的收藏"):t("Literature","文献索引");
    if(saved) {
      p.set("saved","1");
      chip(t("Saved only","仅看收藏"),()=>{favoritesOnly=false;});
    }
    if(input) {
      p.set("q",query.value);
      chip(input,()=>{query.value="";});
    }
    if(list.classList.contains("grid"))p.set("view","grid");
    if(old)p.set("sort","old");
    for(const b of boxes.filter(x=>x.checked)) {
      if(!groups.has(b.name))groups.set(b.name,[]);
      groups.get(b.name).push(b.value);
      p.append(b.name,b.value);
      chip(b.nextElementSibling.textContent,()=>{b.checked=false;});
    }
    return {p,groups,q:input.toLocaleLowerCase(),saved,old};
  }
  async function render(resetPage=true,write=true) {
    const id=++request; let requested=resetPage?1:page;
    const {p,groups,q,saved,old}=criteria();
    const anchor=location.hash.slice(1);
    const jump=section&&!write&&Object.hasOwn(meta.anchors,anchor);
    if(section&&write&&Object.hasOwn(meta.anchors,anchor)){
      history.replaceState(history.state,"",location.pathname+location.search);
    }
    pager.hidden=true;
    $("empty").hidden=true;
    list.setAttribute("aria-busy","true");
    list.replaceChildren(busy);
    $("page-status").textContent=t("Loading","正在加载");
    try {
      const filtered=q||saved||groups.size||old;
      // The default visit has no global index, search text or off-page card requests.
      const [index,search]=await Promise.all([
        filtered?load("filters"):null, q?load(section?language+"-search":"search"):null
      ]);
      if (id!==request)return;
      if ((index&&index.length!==meta.total)||(search&&search.length!==meta.total))throw Error("Index length");
      const matches=(i,omit)=>{
        if(q&&!(section?q.split(/\s+/):[q]).every(word=>search[i].toLocaleLowerCase().includes(word)))return false;
        if(saved&&!favorites.has(index[i][0]))return false;
        for(const [k,values] of groups){
          if(k!==omit&&!values.some(v=>(index[i][2][k]||[]).includes(v)))return false;
        }
        return true;
      };
      const positions=index?index.map((r,i)=>i).filter(i=>matches(i)):null;
      if(old)positions.sort((a,b)=>(index[a][1]||Infinity)-(index[b][1]||Infinity));
      if(jump){
        const n=meta.anchors[anchor], offset=positions?positions.indexOf(n):n;
        if(offset>=0)requested=1+Math.floor(offset/pageSize);
      }
      const total=positions?positions.length:meta.total;
      const last=Math.max(1,Math.ceil(total/pageSize));
      page=Math.min(last,Math.max(1,requested));
      if(page>1)p.set("page",page);
      if(write || (p.get("page")||null)!==params().get("page"))replaceParams(p);
      else updateLanguages();
      const start=(page-1)*pageSize;
      const ids=positions?positions.slice(start,start+pageSize):
        Array.from({length:Math.min(pageSize,total-start)},(_,i)=>start+i);
      const source=i=>Math.floor(i/pageSize)+1;
      const queue=[...new Set(ids.map(source))], pages=new Map();
      async function next() {
        while(queue.length&&id===request) {
          const n=queue.shift();
          const rows=await load(language+"-"+n);
          if(rows.length!==Math.min(pageSize,meta.total-(n-1)*pageSize))throw Error("Page length");
          pages.set(n,rows);
        }
      }
      await Promise.all(Array.from({length:Math.min(queue.length,6)},next));
      if(id!==request)return;
      const template=document.createElement("template");
      template.innerHTML=ids.map(i=>pages.get(source(i))[i%pageSize]).join("");
      const nodes=[...template.content.children];
      if(nodes.length!==ids.length||nodes.some((n,i)=>!n.matches("article[data-facets]")||
        (index&&index[ids[i]][0]!==articleId(n))))throw Error("Mismatched records");
      list.replaceChildren(template.content);
      syncFavorites();
      $("count").textContent=total;
      if(section){
        if(en)$("unit").textContent=units[section][Number(total!==1)];
        if(section==="computing"){
          const metrics=all("[data-metric]");
          for(const m of metrics){
            m.dataset.initial ??= m.textContent;
            m.textContent=index?positions.filter(i=>index[i][2].task.includes(m.dataset.metric)).length:m.dataset.initial;
          }
          document.querySelector(".task-totals").hidden=!total;
        }
      }else if(en)$("count").nextSibling.textContent=total===1?" study":" studies";
      $("empty").hidden=total>0;
      drawPager(last);
      const counts=new Map();
      for(const [j,b] of boxes.entries()) {
        if(index&&!counts.has(b.name)){
          const frequencies=new Map();
          index.forEach((row,i)=>{
            if(matches(i,b.name))for(const v of new Set(row[2][b.name]||[]))
              frequencies.set(v,(frequencies.get(v)||0)+1);
          });
          counts.set(b.name,frequencies);
        }
        const n=index?(counts.get(b.name).get(b.value)||0):defaults[j];
        b.parentNode.querySelector("small").textContent=n;
        b.disabled=!n&&!b.checked;
      }
      $("apply-filters").textContent=section?t("Show "+total+(total===1?" result":" results"),"查看 "+total+" 条结果"):t("Show "+total+(total===1?" paper":" papers"),"查看 "+total+" 篇文献");
      $("page-status").textContent=$("count").parentNode.textContent+(last<2?"":t(", page "+page+" of "+last,"，第 "+page+" 页，共 "+last+" 页"));
      list.removeAttribute("aria-busy");
      if(jump)$(anchor)?.scrollIntoView({block:"start",behavior:"instant"});
      if(!section)resultTools(list,total,page,saved,()=>id===request,async()=>{
        const indices=positions||Array.from({length:total},(_,i)=>i);
        const refs=await load("citations");
        if(refs.length!==meta.total)throw Error();
        return indices.map(i=>{
          const row=refs[i];
          if(index&&index[i][0]!==row[0])throw Error();
          return [...row,new URL("en/papers/"+row[0]+"/",base).href];
        });
      },()=>en);
      list.dispatchEvent(new Event("painted"));
    } catch(error) {
      if(id!==request)return;
      list.removeAttribute("aria-busy");
      const errorBox=document.createElement("div"), retry=document.createElement("button");
      errorBox.className="load-error";
      errorBox.setAttribute("role","alert");
      errorBox.textContent=section?t("Unable to load results. Retry or refresh the page.","结果加载失败，请重试或刷新页面。"):t("Unable to load studies. Retry or refresh the page.","文献加载失败，请重试或刷新页面。");
      retry.textContent=t("Retry","重试");
      retry.onclick=()=>{page=requested;render(false);};
      errorBox.append(retry);
      list.replaceChildren(errorBox);
      $("page-status").textContent=errorBox.textContent;
    }
  }
  // Download only on demand. Keep the matched order and refuse stale results.
  let toolsBusy=false;
  function resultTools(host,count,pageNo,personal,valid,collect,english){
    if(!host?.parentNode||typeof document.createElement!=='function')return;
    document.getElementById('result-tools')?.remove();
    const bar=document.createElement('div');
    bar.id='result-tools';
    bar.style.cssText='display:flex;gap:12px;flex-wrap:wrap;align-items:center;margin:8px 0 16px;font-size:14px';
    const msg=document.createElement('span');msg.setAttribute('role','status');
    const say=(cn,en)=>english()?en:cn;
    function add(cn,en,fn){
      const b=document.createElement('button');b.type='button';
      b.style.cssText='color:var(--blue,currentColor);font:inherit;background:none;padding:4px;border:0;cursor:pointer;text-decoration:underline;text-underline-offset:3px';
      const update=()=>b.textContent=say(cn,en);
      update();b.refresh=update;b.onclick=fn;bar.append(b);
    }
    add('分享筛选','Share filters',async()=>{
      if(!valid())return;
      if(personal){msg.textContent=say('请先退出收藏筛选','Turn off saved-only filtering first');return}
      const u=new URL(location.href);
      if(pageNo>1)u.searchParams.set('page',pageNo);
      u.hash='explore';
      if(!document.getElementById('explore'))u.hash='library';
      try{await navigator.clipboard.writeText(u.href);msg.textContent=say('链接已复制','Link copied')}
      catch{prompt(say('复制链接','Copy link'),u.href)}
    });
    for(const format of ['RIS','CSV'])add('导出 '+format,'Export '+format,async()=>{
      if(!valid()||toolsBusy||!count)return;
      const sayCount=say(' 条文献',' records');
      if(count>500&&!confirm(say('下载全部 ','Download all ')+count+sayCount+'?'))return;
      toolsBusy=true;
      try{
        msg.textContent=say('正在整理 ','Preparing ')+count+sayCount;
        const rows=await collect();
        if(!valid()||rows.length!==count||new Set(rows.map(r=>r[0])).size!==count)throw Error();
        const clean=s=>String(s||'').replace(/[\x00-\x1f]+/g,' ').trim();
        const cell=s=>'"'+clean(s).replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"';
        const csv=format==='CSV';
        const lines=csv?['ID,Title,Journal,Year,DOI,URL',...rows.map(r=>r.map(cell).join(','))]:
          rows.map(r=>['TY  - JOUR',...r.map((s,i)=>s?['ID','TI','JO','PY','DO','UR'][i]+'  - '+clean(s):'').filter(Boolean),'ER  - '].join('\r\n'));
        const a=document.createElement('a');
        a.href=URL.createObjectURL(new Blob([csv?'\ufeff':'',lines.join('\r\n')+'\r\n'],{type:csv?'text/csv;charset=utf-8':'application/x-research-info-systems'}));
        a.download='atlas-'+count+'.'+format.toLowerCase();a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
        msg.textContent=count+sayCount;
      }catch{msg.textContent=say('导出中断，请刷新重试','Export interrupted. Refresh and retry.')}
      finally{toolsBusy=false}
    });
    bar.append(msg);host.parentNode.insertBefore(bar,host);
  }
  function restore() {
    const p=params();
    favoritesOnly=!section&&p.get("saved")==="1";
    order.value=p.get("sort")==="old"?"old":"new";
    chooseView(p.get("view")==="grid");
    query.value=(!section||legacy)?p.get("q")||"":"";
    boxes.forEach(b=>{
      b.checked=p.getAll(b.name).includes(b.value);
      if(b.checked)b.closest("details").open=true;
    });
    page=Number.parseInt(p.get("page"),10)||1;
    render(false,false);
  }
  window.addEventListener("popstate",restore);
  if(section)window.addEventListener("hashchange",()=>{
    if(Object.hasOwn(meta.anchors,location.hash.slice(1)))restore();
  });
  window.addEventListener("pageshow",e=>{
    if(!e.persisted)return;
    try{
      const data=JSON.parse(localStorage.getItem("noa-favorites-v1")||"[]");
      favorites.clear();
      data.forEach(k=>favorites.add(k));
    }catch{}
    if(favoritesOnly)restore();
    else syncFavorites();
  });
  list.addEventListener("click",e=>{
    const b=e.target.closest("[data-save]");
    if(!b)return;
    const k=b.dataset.save;
    if(favorites.has(k)){favorites.delete(k);notice(t("Bookmark removed","已取消收藏"));}
    else {favorites.add(k);notice(t("Saved on this device","已收藏至本设备"));}
    window.saveAtlasFavorites();
    syncFavorites();
    if(favoritesOnly)render(false);
  });
  function clear(){
    query.value="";
    favoritesOnly=false;
    boxes.forEach(b=>{b.checked=false;});
  }
  all("[data-reset]").forEach(b=>{b.onclick=()=>{clear();render();};});
  boxes.forEach(b=>{b.onchange=()=>render();});
  if(!section){
  query.oninput=()=>render();
  $("search-form").onsubmit=e=>{e.preventDefault();render();$("library").scrollIntoView();};
  $("saved").onclick=e=>{
    e.preventDefault();
    const wanted=!favoritesOnly;
    clear();favoritesOnly=wanted;
    render();$("library").scrollIntoView();
  };
  }
  order.onchange=()=>render();
  for(const b of view)b.onclick=()=>{
    chooseView(b.dataset.view==="grid");
    const p=params();
    if(list.classList.contains("grid"))p.set("view","grid");else p.delete("view");
    replaceParams(p);
  };
  restore();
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
