// Same-origin static data only. An unfiltered visit needs exactly one page.
(() => {
  'use strict';
  let meta=window.ATLAS_META, refreshing=null;
  const cache=new Map(), failed=new Set();
  window.atlasExcerpts={};
  window.chineseTitle=p=>p.titleZh;
  window.chineseCircuit=p=>p.circuitZh;
  window.displayCircuit=p=>p.circuit;
  window.displayReviewNote=note=>note;
  window.atlasVisibleSpecies=p=>p.species;

  class ReleaseChanged extends Error {}
  async function json(url,cacheMode){
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),30000);
    try{
      const response=await fetch(url,{signal:controller.signal,cache:cacheMode});
      if(!response.ok){
        if(response.status===404)throw new ReleaseChanged('Missing catalogue file');
        throw Error('Catalogue request failed '+response.status);
      }
      try{return await response.json()}
      catch{throw new ReleaseChanged('Unexpected catalogue response')}
    }finally{clearTimeout(timeout)}
  }

  function load(key,release){
    const version=release.versions[key];
    if(!version)throw new ReleaseChanged('Unknown catalogue page');
    const id=key+'@'+version;
    if(cache.has(id))return cache.get(id);
    const url='./catalog/'+key+'.json?v='+version;
    const pending=json(url,failed.has(id)?'reload':'default').then(data=>{
      if(data.version!==version)throw new ReleaseChanged('Catalogue updated');
      failed.delete(id);
      return data.rows;
    }).catch(error=>{
      failed.add(id);
      if(cache.get(id)===pending)cache.delete(id);
      throw error;
    });
    cache.set(id,pending);
    return pending;
  }

  async function refresh(previous){
    if(previous!==meta)return;
    if(!refreshing){
      refreshing=json('./catalog/manifest.json?refresh='+Date.now(),'no-store').then(next=>{
        const last=Math.ceil(next.total/next.pageSize);
        if(!Number.isSafeInteger(next.total)||next.total<1||next.pageSize!==meta.pageSize||
          !next.versions?.['page-1']||!next.versions['page-'+last]||
          !next.versions.filters||!next.versions['search-both']||!next.versions['search-en']||
          !Array.isArray(next.dates)||!next.labels||!next.counts||
          JSON.stringify(next.fields)!==JSON.stringify(meta.fields)||next.options?.length!==meta.fields.length)
          throw Error('Invalid catalogue manifest');
        cache.clear();
        meta=window.ATLAS_META=next;
        window.atlasStore.onRefresh?.();
      }).finally(()=>{refreshing=null});
    }
    return refreshing;
  }

  // Always redo the whole query against one snapshot. Never reuse positions from
  // the preceding release or overwrite a newer selection after a slow response.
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
  if(typeof document!=='undefined' && typeof MutationObserver!=='undefined')
    new MutationObserver(()=>document.querySelectorAll('#result-tools button').forEach(b=>b.refresh())).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  async function read(criteria,requested,current){
    for(let attempt=0;attempt<3 && current();attempt++){
      const snapshot=meta;
      try{
        const result=await readRelease(criteria,requested,current,snapshot);
        if(!current())return;
        if(snapshot===meta)return result;
      }catch(error){
        if(!current())return;
        if(!(error instanceof ReleaseChanged)||attempt===2)throw error;
        await refresh(snapshot);
      }
    }
  }
  async function readRelease({q,periods,active,newest,saved,en},requested,current,meta){
    const size=meta.pageSize;
    if(window.NCA?.restricted()){
      saved=await window.NCA.intersect(saved);
      if(!current())return;
    }
    const filtered=periods.length||active.length||saved||!newest;
    const [index,search]=await Promise.all([
      filtered?load('filters',meta):null,
      q?load(en?'search-en':'search-both',meta):null
    ]);
    if(!current())return;
    if((index&&index.length!==meta.total)||(search&&search.length!==meta.total))
      throw new ReleaseChanged('Index length mismatch');
    let positions;
    if(filtered||q){
      const checks=active.map(([field,values])=>{
        const col=meta.fields.indexOf(field);
        return [col+2,values.map(v=>meta.options[col].indexOf(v))];
      });
      positions=[];
      for(let i=0;i<meta.total;i++){
        if(q&&!search[i].includes(q))continue;
        if(index){
          const row=index[i];
          if(saved&&!saved.has(row[0]))continue;
          if(periods.length&&!periods.some(v=>v.length===4?row[1].startsWith(v):row[1]>=v))continue;
          if(checks.some(([col,values])=>!values.some(v=>row[col].includes(v))))continue;
        }
        positions.push(i);
      }
      if(!newest)positions.sort((a,b)=>index[a][1].localeCompare(index[b][1]));
    }
    const total=positions?positions.length:meta.total;
    const page=Math.max(1,Math.min(Number.isInteger(requested)?requested:1,Math.ceil(total/size)));
    const start=(page-1)*size;
    const ids=positions?positions.slice(start,start+size):Array.from({length:Math.min(size,total-start)},(_,i)=>start+i);
    const pageOf=i=>Math.floor(i/size)+1;
    const queue=[...new Set(ids.map(pageOf))];
    const pages=new Map();
    async function next(){
      while(queue.length&&current()){
        const n=queue.shift();
        const data=await load('page-'+n,meta);
        Object.assign(window.atlasDictionary,data.translations);
        Object.assign(window.atlasExcerpts,data.excerpts);
        pages.set(n,data.records);
      }
    }
    await Promise.all(Array.from({length:Math.min(queue.length,6)},next));
    if(!current())return;
    const rows=ids.map(i=>pages.get(pageOf(i))[i%size]);
    if(rows.some((p,n)=>!p||index&&index[ids[n]][0]!==p.pmid))throw new ReleaseChanged('Catalogue mismatch');
    if(typeof document!=='undefined'&&document.getElementById&&current())resultTools(document.getElementById('paper-list'),total,page,!!saved && new URLSearchParams(location.search).has('favorites'),current,async()=>{
      const out=[],indices=positions||Array.from({length:total},(_,i)=>i);
      for(const n of new Set(indices.map(pageOf))){
        if(!current())throw Error();
        const chunk=(await load('page-'+n,meta)).records;
        for(const [i,p] of chunk.entries())out[(n-1)*size+i]=[p.pmid,p.title,p.journal,p.date.slice(0,4),p.doi,'https://pubmed.ncbi.nlm.nih.gov/'+p.pmid+'/'];
      }
      return indices.map(i=>out[i]);
    },()=>!!window.atlasEnglish?.());
    return {total,page,rows};
  }
  window.atlasStore={get meta(){return meta},read};
})();
