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
    return {total,page,rows};
  }
  window.atlasStore={get meta(){return meta},read};
})();
