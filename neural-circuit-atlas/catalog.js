// Same-origin static data only. An unfiltered visit needs exactly one page.
(() => {
  'use strict';
  const meta=window.ATLAS_META;
  const cache=new Map(), failed=new Set();
  window.atlasExcerpts={};
  window.chineseTitle=p=>p.titleZh;
  window.chineseCircuit=p=>p.circuitZh;
  window.displayCircuit=p=>p.circuit;
  window.displayReviewNote=note=>note;
  window.atlasVisibleSpecies=p=>p.species;

  function load(key){
    if(cache.has(key))return cache.get(key);
    const version=meta.versions[key];
    if(!version)throw Error('No matching catalogue page');
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),30000);
    const pending=fetch('./catalog/'+key+'.json?v='+version,{signal:controller.signal,cache:failed.has(key)?'reload':'default'})
      .then(response=>{
        if(!response.ok)throw Error('Catalogue request failed');
        return response.json();
      }).then(data=>{
        // Never combine page positions from two releases during a daily update.
        if(data.version!==version)throw Error('Catalogue updated');
        failed.delete(key);
        return data.rows;
      }).catch(error=>{
        failed.add(key);
        cache.delete(key);
        throw error;
      }).finally(()=>clearTimeout(timeout));
    cache.set(key,pending);
    return pending;
  }

  async function read({q,periods,active,newest,saved,en},requested,current){
    const size=meta.pageSize;
    const filtered=periods.length||active.length||saved||!newest;
    const [index,search]=await Promise.all([
      filtered?load('filters'):null,
      q?load(en?'search-en':'search-both'):null
    ]);
    if(!current())return;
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
        const data=await load('page-'+n);
        Object.assign(window.atlasDictionary,data.translations);
        Object.assign(window.atlasExcerpts,data.excerpts);
        pages.set(n,data.records);
      }
    }
    await Promise.all(Array.from({length:Math.min(queue.length,6)},next));
    if(!current())return;
    const rows=ids.map(i=>pages.get(pageOf(i))[i%size]);
    if(rows.some((p,n)=>!p||index&&index[ids[n]][0]!==p.pmid))throw Error('Catalogue mismatch');
    return {total,page,rows};
  }
  window.atlasStore={meta,read};
})();
