/* The catalogue and atlas use the same native facet values and PMID key. */
(() => {
  'use strict';
  if (!document.currentScript || !window.AtlasUI) return;
  const base = new URL('../',document.currentScript.src);
  const $=s=>document.querySelector(s);
  const esc=x=>String(x??'').replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[c]));
  const {both,choose,t,pair,regionName}=window.AtlasUI;
  const state=new URLSearchParams(location.search);
  const get=k=>state.get(k)||'';
  const fields={roi:'regions',fn:'functions',cell:'cells',marker:'markers',driver:'drivers',tx:'transmitters',task:'paradigms',phase:'phases',action:'manipulations',result:'outcomes',type:'types',area:'areas',tech:'methods',animal:'species'};
  const names={roi:'Region',fn:'Function',cell:'Cell',marker:'Marker',driver:'Driver',tx:'Transmitter',task:'Paradigm',phase:'Phase',action:'Manipulation',result:'Outcome',type:'Evidence',area:'System',animal:'Species',tech:'Method',main:'Main text',supp:'Supplement',yr:'Year',target:'Target',domain:'Domain',pair:'Projection',pmid:'PMID',formal:'Formal only',scope:'Region family'};
  const native=['period','region','species','behavior','method','journal-tier'];
  const domains={
    'Cognition':['Spatial navigation','Learning and memory','Decision-making and reward'],
    'Affect and social behavior':['Affective and defensive behavior','Social and reproductive behavior'],
    'Perception and action':['Sensory processing','Motor behavior'],
    'Internal state':['Ingestive behavior','Sleep and arousal','Homeostatic and autonomic regulation']
  };
  const filterKeys=[...Object.keys(names),...native,'q','favorites'];
  const onlyAtlas=Object.keys(names);
  const restricted=()=>onlyAtlas.some(k=>get(k));
  const change=(params,patch)=>{
    const next=new URLSearchParams(params);
    for(const [k,v] of Object.entries(patch)) {
      next.delete(k);
      if(v!==undefined&&v!==null&&v!=='')next.set(k,String(v));
    }
    return next;
  };
  function href(view,patch={},plain=false){
    let params=plain?new URLSearchParams():new URLSearchParams(state);
    if(plain)params.set('lang',both()?'both':'en');
    if(view!==get('view')){
      for(const k of [...params.keys()])if(!filterKeys.includes(k)&&!['lang','r','sort','layers'].includes(k))params.delete(k);
    }
    params=change(params,{page:'',view:view==='literature'?'':view,...patch});
    const link=new URL(view==='literature'?'index.html':'atlas.html',base);
    link.search=params.toString();
    if(view==='literature'&&filterKeys.some(k=>params.has(k)))link.hash='explore';
    return link.href;
  }
  function nav(){
    const back = document.querySelector('.site-footer [data-results]');
    if (back && get('view')) back.href = href('literature').split('#')[0]+'#explore';
    document.querySelectorAll('.nca-nav a').forEach(a=>{
      a.href=href(a.dataset.view);
      if(a.dataset.view===(get('view')||'literature'))a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    });
  }
  const request = async(path)=>{
    const url=new URL(path,base);
    const binary=url.pathname.endsWith('.bin');
    if(binary&&window.ATLAS_META)url.searchParams.set('v',ATLAS_META.versions.filters+'-'+ATLAS_META.versions['page-1']);
    const response=await (window.takeAtlasResponse?.(path) || fetch(url,{cache:binary?'no-cache':'default'}));
    if(!response?.ok)throw Error(path+' returned '+response.status);
    if(!binary)return response.json();
    const raw=new Uint8Array(await response.arrayBuffer());
    const stream=new Blob([raw]).stream();
    const body=raw[0]===31&&raw[1]===139?stream.pipeThrough(new DecompressionStream('gzip')):stream;
    return new Response(body).json();
  };
  let cache;
  function data(){
    return cache??=Promise.all([request('atlas/evidence.bin'),request('atlas/ccf.json'),request('atlas/ccf-zh.json')]).then(([db,source,dictionary])=>{
      const regions=window.AtlasUI.bindRegions(source,dictionary);
      const byID=new Map(regions.map(r=>[r.id,r]));
      const regionsByName=new Map(regions.map(r=>[r.acronym,r]));
      const children=new Map();
      for(const r of regions){
        for(let x=r;x;x=byID.get(x.parent)){
          if(!children.has(x.acronym))children.set(x.acronym,new Set());
          children.get(x.acronym).add(r.acronym);
        }
      }
      const byPaper=new Map(db.papers.map(p=>[String(p.pmid),p]));
      const edgesByPaper=new Map();
      for(const e of db.edges){
        if(!edgesByPaper.has(e.pmid))edgesByPaper.set(e.pmid,[]);
        edgesByPaper.get(e.pmid).push(e);
      }
      return {...db,byPaper,regions,byID,regionsByName,children,edgesByPaper};
    }).catch(e=>{cache=null;throw e});
  }
  function matchReview(p,status){
    if(status==='awaiting')return p.main==='pending' && p.versionStatus!=='manuscript_reviewed';
    if(status==='manuscript_reviewed' || status==='not_yet_open')return p.versionStatus===status;
    return p.main===status;
  }
  function subset(db,params=state){
    const wanted=Object.entries(fields).filter(([k])=>params.has(k));
    const main=params.get('main'),supp=params.get('supp'),year=params.get('yr'),pmid=params.get('pmid');
    const domain=params.get('domain'),target=params.get('target'),pair=params.get('pair'),scope=params.get('scope');

    return db.papers.filter(p=>{
      if(main&&!matchReview(p,main)||supp&&p.supp!==supp||year&&!p.date.startsWith(year)||pmid&&p.pmid!==pmid)return false;
      if(domain&&!p.functions.some(f=>domains[domain]?.includes?.(f)))return false;
      if(scope&&!p.regions.some(a=>db.children.get(scope)?.has(a)))return false;

      if((target||pair||params.get('type')||params.get('result'))&&!(db.edgesByPaper.get(p.pmid)||[]).some(e=>
        (!target||e.target===target)&&(!pair||e.source+'~'+e.target===pair)&&
        (!params.get('cell')||e.cells?.includes(params.get('cell')))&&
        (!params.get('marker')||e.marker===params.get('marker'))&&
        (!params.get('driver')||e.driver===params.get('driver'))&&
        (!params.get('type')||e.type===params.get('type'))&&
        (!params.get('result')||e.outcome===params.get('result'))&&

        (!params.get('task')||e.paradigm===params.get('task'))&&
        (!params.get('phase')||e.phase===params.get('phase'))&&
        (!params.get('action')||e.manipulation===params.get('action'))))return false;
      return wanted.every(([key,field])=>p[field]?.includes(params.get(key)));
    });
  }
  const intersect=async saved=>new Set(subset(await data()).map(p=>p.pmid).filter(k=>!saved||saved.has(k)));
  function restore(ids,syncFacet){
    $('#query').value=get('q');
    if(get('sort')==='old')$('#sort').value='old';
    ids.forEach(id=>{
      if(!state.has(id))return;
      const values=state.getAll(id);
      for(const o of $('#'+id).options)o.selected=values.includes(o.value);
      syncFacet(id);
    });
  }
  function pills(view,keys=filterKeys){
    const active=keys.filter(k=>get(k));
    return active.length?'<div class="nca-tags active-tags">'+active.map(k=>{
      const aliases={activity:'Functional association',causal:'Causal manipulation',anatomy:'Anatomy',reviewed:'Reviewed',targeted_reviewed:'Targeted review',manuscript_reviewed:'Author manuscript reviewed',not_yet_open:'PMC not yet open',awaiting:'Awaiting evidence',partial_reviewed:'Partial review',pending:'Pending'};
      let value=state.getAll(k).map(v=>k==='q'?v:pair(Object.hasOwn(aliases,v)?aliases[v]:v)).join(' / ').replace('~',' → ');
      if(['formal','favorites'].includes(k)) value=t(k==='formal'?'Formal catalogue':'Saved');
      return `<a class="nca-tag" href="${esc(href(view,{[k]:''}))}" aria-label="${choose('Remove','移除')} ${esc(value)}">${esc(value)} <span aria-hidden="true">×</span></a>`;
    }).join('')+`<a class="clear" href="${esc(href(view,{},true))}">${t('Clear all')}</a></div>`:'';
  }
  function syncLang(){
    state.set('lang',both()?'both':'en');
  }
  window.addEventListener('atlas-language',()=>{
    syncLang();nav();
    const reader=$('#record-links');
    if(reader){
      reader.querySelector('.nca-links')?.remove();
      decorate([{pmid:reader.dataset.paper}]);
    }
  });
  function sync(ids,selected,c){
    if(state.has('lang')||!both())syncLang();
    state.delete('page');
    for(const id of ids){
      state.delete(id);
      for(const v of selected(id))state.append(id,v);
    }
    for(const [k,v] of [['q',$('#query').value.trim()],['favorites',c.saved?'1':''],['sort',c.newest?'':'old']]){
      if(v)state.set(k,v);else state.delete(k);
    }
    const url=new URL(location.href);
    url.search=state.toString();
    if(url.href!==location.href)history.replaceState(history.state,'',url);
    $('#nca-active').innerHTML=pills('literature',onlyAtlas);
    nav();
  }
  function reset(){for(const k of [...state.keys()])if(k!=='lang')state.delete(k)}
  function tag(view,patch,label,title=''){
    return `<a class="nca-tag" href="${esc(href(view,patch))}" title="${esc(title||choose('Explore in '+view,'在「'+t(view[0].toUpperCase()+view.slice(1))+'」中查看'))}">${esc(label)}</a>`;
  }
  // Keep graph, anatomy and bilingual abstracts off the Literature route.
  // The inline map is limited to the same first 50 IDs as the native page.
  let first, matchTask, generation=0;
  async function matches(rows){
    const inline=$('#atlas-first');
    if(inline){
      first??=JSON.parse(inline.textContent);
      if(first.version===window.ATLAS_META.versions['page-1']&&
         rows.every(r=>r.source==='provisional'||Object.hasOwn(first.rows,r.pmid)))return first;
    }
    return matchTask??=request('atlas/matches.bin').catch(e=>{matchTask=null;throw e});
  }
  function invalidate(){
    cache=null;
    matchTask=null;
    generation++;
  }
  async function decorate(rows){
    const render=++generation;
    const cards=new Map();
    const holder=$('#record-links');
    if(holder)cards.set(holder.dataset.paper,holder);
    else for(const save of document.querySelectorAll('#paper-list [data-save-pmid]')){
      const card=save.closest('article');
      card.dataset.paper=save.dataset.savePmid;
      cards.set(card.dataset.paper,card);
    }
    let db;
    try{db=await matches(rows)}catch{
      if(render!==generation)return;
      const el=$('#record-links')||$('#nca-active');
      if(el)el.textContent=choose('Atlas links are unavailable. Reload to retry.','暂时无法加载图谱链接，请刷新重试。');
      return;
    }
    if(render!==generation)return;
    for(const row of rows){
      const {pmid}=row,card=cards.get(pmid);
      if(!card||!db.rows[pmid]||card.querySelector('.nca-links'))continue;
      const [regions,cells,markers,edges,functions]=db.rows[pmid];
      const p={regions,cells,markers,functions:functions||row.behaviors,areas:row.regions};
      const record=card.querySelector('a[href*="papers/"]');
      if(record){const u=new URL(record.href);u.search=state.toString();record.href=u.href}
      const tags=[];
      const reader=card.id==='record-links';
      const normal=card.querySelector('.paper-tags');
      if(normal)for(const t of normal.querySelectorAll('span.tag:not(.journal-tag)')){
        const v=t.textContent;
        if(p.functions.includes(v))t.outerHTML=tag('functions',{fn:v,domain:''},pair(v));
        else if(p.areas.includes(v))t.outerHTML=tag('functions',{area:v},pair(v),choose('Explore functions by catalogue region group','按目录中的脑区分组浏览功能'));
      }
      if(reader)for(const x of p.functions)tags.push(tag('functions',{fn:x,domain:''},pair(x)));
      for(const x of p.regions.slice(0,reader?15:4))tags.push(tag('atlas',{r:x},x,regionName(db.names[x])));
      for(const x of p.cells.slice(0,reader?12:3))tags.push(tag('cells',{cell:x},pair(x)));
      for(const x of p.markers.slice(0,reader?8:1))tags.push(tag('cells',{marker:x},pair(x)));
      for(const [source,target] of edges.slice(0,reader?30:3))tags.push(tag('circuits',{r:source,edge:source+'~'+target,pmid,layers:'anatomy,activity,causal'},source+' → '+target));
      if(reader&&edges.length)tags.push(tag('functions',{pmid},pair('Mapped evidence')));
      if(reader)tags.push(tag('insights',{pmid},pair('Review coverage')));
      if(tags.length)(normal||card).insertAdjacentHTML('beforeend',`<div class="nca-links nca-tags" aria-label="${pair('Atlas matches')}"><small title="${choose('Automatic retrieval terms and mapped projections','点选术语或投射，打开相应图谱页面')}">${pair('Atlas matches')}</small>${[...new Set(tags)].join('')}</div>`);
    }
  }
  window.NCA={state,get,esc,href,nav,request,data,subset,restore,restricted,intersect,sync,reset,decorate,invalidate,filterKeys,fields,names,pills,domains,native,tag};
  const reader=$('#record-links');
  if(reader){nav();decorate([{pmid:reader.dataset.paper}])}
})();
