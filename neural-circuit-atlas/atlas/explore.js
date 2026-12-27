/* Shared state stays in the URL. The selected region is a focus, while an
   explicit publication constraint remains visible across modules. */
(async()=>{
  'use strict';
  const {esc:h,state,get,href,nav,request,data,subset,pills,fields,domains,filterKeys,tag}=NCA;
  const {both,choose,t,pair,bi,note,regionCN}=window.AtlasUI;
  const $=q=>document.querySelector(q);
  const main=$('#module'),context=$('#context');
  const fmt=n=>n.toLocaleString('en-US');
  const titles={atlas:'Atlas',circuits:'Circuits',functions:'Functions',cells:'Cells',insights:'Insights'};
  const view=()=>Object.hasOwn(titles,get('view'))?get('view'):'atlas';
  const years=[...new Set(ATLAS_META.dates.map(([date])=>date.slice(0,4)))].sort();
  const typed={anatomy:'Anatomy',activity:'Functional association',causal:'Causal manipulation'};
  const status={manuscript_reviewed:'Author manuscript reviewed',awaiting:'Awaiting evidence',not_yet_open:'PMC not yet open',pending:'Pending',targeted_reviewed:'Targeted review',partial_reviewed:'Partial review',reviewed:'Reviewed'};
  const unique=items=>[...new Set(items.filter(Boolean))];
  const label=s=>Object.hasOwn(status,s)?status[s]:Object.hasOwn(typed,s)?typed[s]:s;
  let titlesZh, zhRequest;
  async function bilingualCatalogue(){
    if(!both()||titlesZh)return;
    titlesZh=await (zhRequest??=request('atlas/catalog-zh.bin').catch(error=>{zhRequest=null;throw error}));
  }
  const path=(v,params,text,cls='',fresh=false)=>`<a class="${cls}" href="${h(href(v,params,fresh))}">${bi(text)}</a>`;
  const empty=(msg='No matching records in this snapshot.')=>`<p class="empty-note">${note(msg)}</p>`;
  const region=(acronym)=>path('atlas',{r:acronym},acronym);
  const order=(list,key)=>{
    const counts=new Map();
    for(const p of list)for(const k of new Set(p[key]))counts.set(k,(counts.get(k)||0)+1);
    return [...counts].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]));
  };
  let db,allen,cleanup,network,filters,version=0;
  const indexCache=new Map();
  async function index(name){
    if(!indexCache.has(name))indexCache.set(name,request('catalog/'+name+'.json?v='+ATLAS_META.versions[name]).then(x=>{
      if(x.version!==ATLAS_META.versions[name])throw Error('Catalogue version mismatch');
      return x.rows;
    }));
    return indexCache.get(name);
  }
  async function matching(params){
    const list=subset(db,params);
    if(![...NCA.native,'q','favorites'].some(k=>params.has(k)))return list;
    const q=(params.get('q')||'').trim().toLocaleLowerCase();
    const search=q?await index(document.documentElement.lang==='en'?'search-en':'search-both'):null;
    const since=params.getAll('period').filter(x=>/^(20[0-9]{2}|30|90|180)$/.test(x)).map(x=>x.length===4?x:new Date(Date.now()-Number(x)*86400000).toISOString().slice(0,10));
    const checks=NCA.native.slice(1).map((key,i)=>[i+2,params.getAll(key).map(s=>ATLAS_META.options[i].indexOf(s))]).filter(([,values])=>values.length);
    const keep=new Set();
    for(let i=0;i<filters.length;i++){
      const row=filters[i];
      if(search&&!search[i].includes(q))continue;
      if(params.has('favorites')&&!ATLAS_FAVORITES.has(row[0]))continue;
      if(since.length&&!since.some(s=>s.length===4?row[1].startsWith(s):row[1]>=s))continue;
      if(checks.some(([col,values])=>!values.some(v=>row[col].includes(v))))continue;
      keep.add(row[0]);
    }
    return list.filter(p=>keep.has(p.pmid));
  }
  function chineseContext(e){
    if(!both())return '';
    // A catalogue summary refers to the paper as a whole, never to a specific panel.
    const summary=titlesZh?.[e.pmid]?.finding;
    if(e.pmid!=='35383929'||e.basis!=='full-text paraphrase'){
      if(!summary||!/[\u3400-\u9fff]/.test(summary))return '';
      return `<p class="paper-context" lang="zh-CN"><b>论文概述</b> · ${h(summary)}</p>`;
    }
    const origin=regionCN(db.regionsByName.get(e.source));
    let text;
    if(e.source==='LP')text='逆行标记和 LP 轴突分布支持 LP 内侧部向前扣带皮层的投射。';
    else if(e.source==='ACA')text='前扣带皮层第 5、6 层的神经元投射至 LP。';
    else if(e.target==='LP'&&origin&&['5','6','10'].includes(e.figure))text=origin+'向投射至前扣带皮层的 LP 神经元提供输入。';
    else if(e.target==='LP'&&origin&&e.figure==='11')text='示踪显示，LP 接收来自'+origin+'的 Vgat1 阳性输入。该实验未单独区分投射至扣带皮层的 LP 神经元，也未测量突触效应。';
    return text?`<p class="paper-context" lang="zh-CN">${h(text)}</p>`:'';
  }
  function observation(e){
    const meta=unique([e.method,e.manipulation,e.paradigm,e.phase,e.outcome,e.condition,e.sex,e.age,e.model,e.marker,e.driver,e.laterality,...e.cells]);
    return `<article class="ev-item"><div class="ev-level" data-layer-name="${h(e.type)}">${bi(typed[e.type])}</div>
      ${chineseContext(e)}<p lang="en">${h(e.quote)}</p>${meta.length?`<p class="mini">${note(meta.join(' · '),meta.map(t).join(' · '))}</p>`:''}
      <a href="${h(recordURL(e.pmid))}">PMID ${e.pmid}</a> · ${e.locator.startsWith('PMC9167239')?`<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9167239/#cne25317-fig-${String(e.figure).padStart(4,'0')}">${h(e.locator)}</a>`:bi(e.locator)}
      <small>${note(e.verification)}</small></article>`;
  }
  function options(key,name,values,any='All',display=label){
    const first=any?`<option value="">${h(pair(any))}</option>`:'';
    return `<label>${bi(name)}<select data-control="${key}">${first}${values.map(v=>`<option value="${h(v)}" ${get(key)===v?'selected':''}>${h(pair(display(v)))}</option>`).join('')}</select></label>`;
  }
  const facet=(key,title)=>options(key,title,order(db.papers,fields[key]).map(([s])=>s));
  function recordURL(id){
    const url=new URL('./papers/'+id+'/',location.href);
    const s=new URLSearchParams(state);
    s.delete('view');s.delete('edge');url.search=s.toString();return url.href;
  }
  function recordLink(p){
    return `<a href="${h(recordURL(p.pmid))}">${note(p.title,titlesZh?.[p.pmid]?.title)}</a>`;
  }
  function paperList(list,override={},limit=6){
    const papers=list.slice().sort((a,b)=>b.date.localeCompare(a.date));
    return `<div class="section-line"><h3>${bi('Supporting literature')} <small>${fmt(papers.length)}</small></h3>${papers.length?path('literature',{...override,formal:'1'},'View all in Literature'):''}</div>
      ${!papers.length?empty('No linked formal publications in this selection. Coverage is incomplete.'):papers.slice(0,limit).map(p=>`<div class="cite-row"><time>${h(p.date.slice(0,4))}</time><div>${recordLink(p)}<small>${h(p.journal)} · PMID ${p.pmid} · ${choose('Text','正文')} ${h(t(label(p.versionStatus||p.main)))} · ${t('Supplements')} ${h(t(label(p.supp)))}</small></div></div>`).join('')}`;
  }
  function bars(list,field,key,v,count=8,extra={}){
    const sorted=order(list,field);
    if(!sorted.length)return empty('No indexed matches.');
    return sorted.slice(0,count).map(([s,n])=>{
      let patch={[key]:s,...extra};
      if(key==='roi')patch.r=s;
      if(key==='fn')patch.domain='';
      return `<a class="rank" href="${h(href(v,patch))}"><span>${field==='regions'?h(s):bi(s)}</span><b>${fmt(n)}</b><i style="width:${(100*n/sorted[0][1]).toFixed(1)}%"></i></a>`;
    }).join('');
  }
  function experimentList(rows){
    if(!rows.length)return empty('No linked experiment summaries for these filters. Publication matches may still be available.');
    return `<div class="observation-list">${rows.map(e=>`<details><summary>${h(e.source)} → ${h(e.target)} · ${bi(typed[e.type])} · ${e.pmid} ${h([e.outcome,e.condition,e.sex,e.phase].filter(Boolean).map(t).join(' · '))}</summary>${observation(e)}${path('circuits',{r:e.source,edge:e.source+'~'+e.target,pmid:e.pmid,layers:'anatomy,activity,causal'},'Inspect in Circuits')}</details>`).join('')}</div>`;
  }
  function edges(papers){
    const ids=new Set(papers.map(p=>p.pmid));
    return db.experiments.filter(e=>ids.has(e.pmid)&&(!get('cell')||e.cells.includes(get('cell')))&&
      (!get('target')||get('target')===e.target)&&(!get('pair')||get('pair')===e.source+'~'+e.target)&&
      [['marker','marker'],['driver','driver'],['type','type'],['result','outcome'],['phase','phase'],['task','paradigm'],['action','manipulation']].every(([k,f])=>!get(k)||e[f]===get(k)));
  }
  function heading(papers){
    const v=view();
    nav();
    document.title=pair(titles[v])+' | Neural Circuit Atlas';
    $('#nav-search').href=href('literature').split('#')[0]+'#explore';
    const controls=`${options('yr','Year',years)}${facet('animal','Species')}${facet('area','Region group')}${facet('tech','Method')}${options('main','Main text',['targeted_reviewed','manuscript_reviewed','awaiting','not_yet_open'])}${options('supp','Supplements',['reviewed','partial_reviewed','pending'])}`;
    const editing=$('#shared-find input');
    const same=!context.dataset.view || context.dataset.view===v;
    const focused=editing && document.activeElement===editing;
    const query=same&&editing&&(!context.dataset.view||focused)?editing.value:get('q');
    const refine=same&&$('.refine')?.open;
    context.innerHTML=moduleIntro(v,h(query),same&&$('.atlas-guide')?.open,controls);
    if(refine)$('.refine').open=true;
    if(focused&&same)$('#shared-find input').focus({preventScroll:true});
    const active=$('#active-scope');
    if(active)active.innerHTML=pills(v);
    if(document.createElement){
    const topics=document.createElement('div');
    topics.className='paper-context';
    for(const [axis,folder] of [['region','regions'],['method','methods'],['behavior','behaviors']]){
      for(const value of state.getAll(axis)){
        if(!ATLAS_META.options[NCA.native.indexOf(axis)-1]?.includes(value))continue;
        const a=document.createElement('a');
        a.href='topics/'+folder+'/'+value.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')+'/';
        a.textContent=choose('Topic','专题')+' · '+value+' ↗';topics.append(a,' ');
      }
    }
    if(!topics.childElementCount)topics.innerHTML='<a href="topics/">Topics ↗</a>';
    context.append(topics);
    }
    Object.assign(context.dataset,{view:v,matches:String(papers.length)});
  }
  function brain(papers){
    const r=db.regionsByName.get(get('r')||get('roi')||get('scope'))||db.regionsByName.get('MB');
    const a=r.acronym,family=db.children.get(a);
    const linked=papers.filter(p=>p.regions.some(x=>family.has(x)));
    const traced=allen.experiments.filter(e=>e.source===a);
    const exact=linked.filter(p=>p.regions.includes(a)).length;
    const pairs=Network.groupEdges(db,papers,null,true).filter(e=>e.source===a||e.target===a);
    const affected=traced.length||allen.experiments.some(e=>e.targets.some(t=>t.target===a));
    const groups=edges(linked).filter(e=>family.has(e.source)||family.has(e.target));
    const aka={'MB':'For mammillary body, see','AT':'For anterior thalamic nuclei, see'};
    main.innerHTML=`<div id="anatomy"></div><div class="section-line"><h2>${bi(r.name,regionCN(r))} <small>CCF ${r.id}</small></h2>${path('circuits',{r:a},'Explore connections','action')}</div>
      ${aka[a]?`<div class="mini">${bi(aka[a],a==='MB'?'乳头体请见':'丘脑前核群请见')} ${region(a==='MB'?'MBO':'ATN')}.</div>`:''}
      <p>${note(`${fmt(exact)} direct region matches · ${fmt(linked.length)} including descendants. Automated mappings use mouse studies only.`,`直接匹配 ${fmt(exact)} 篇，含下级脑区共 ${fmt(linked.length)} 篇。仅自动匹配小鼠研究。`)}</p>
      <div class="analysis-cols region-cols">
      <section><h3>${bi('Connectivity')}</h3><p>${note(`${pairs.length} exact literature pairs · ${traced.length} Allen experiments with this primary injection.`,`文献中有 ${pairs.length} 个精确匹配的脑区对。${traced.length} 个 Allen 实验以该区为主要注射区。`)}</p>
      <div class="nca-tags">${pairs.slice(0,10).map(e=>tag('circuits',{r:a,edge:e.key,layers:'anatomy,activity,causal'},e.source+' → '+e.target)).join('')}</div>
      ${affected?path('circuits',{r:a,layers:'allen'},'Inspect Allen tracing'):''}
      <h3>${bi('Cell terms')}</h3>${bars(linked,'cells','cell','cells',5,{scope:a})}</section>
      <section><h3>${bi('Functions')}</h3>${bars(linked,'functions','fn','functions',7,{scope:a})}</section>
      <section>${References.brain(a)}</section></div>
      ${groups.length?`<h3>${bi('Mapped observations')}</h3>`+experimentList(groups):''}
      ${paperList(linked,{scope:a})}`;
    cleanup=CCF.mount($('#anatomy'),{regions:db.regions,region:a,onSelect:next=>go({r:next,roi:'',scope:''},true)});
  }
  function explorer(papers,cellMode,scope){
    const obs=edges(papers);
    const cellRows=cellMode?obs.filter(e=>e.cells.length):obs;
    const r=cellRows[0]?.source||papers.find(p=>p.regions.length)?.regions[0];
    const summary=`<div class="section-line"><h2>${bi(cellMode?(get('cell')||get('marker')||get('tx')||'Cell populations'):(get('fn')||get('domain')||'Behavioral domains'))}</h2>
      ${cellRows.length?path('circuits',{r,layers:'anatomy,activity,causal'},'Explore circuits','action'):''}</div>`;
    const controls=cellMode?[['cell','Population'],['tx','Transmitter'],['marker','Molecular marker'],['driver','Genetic driver']]:[['task','Paradigm'],['phase','Phase'],['action','Manipulation'],['result','Outcome'],['type','Evidence type']];
    const filters=`<div class="controls anatomy-facets">${controls.map(([key,label])=>facet(key,label)).join('')}${cellMode?options('target','Projection target',unique(db.edges.filter(e=>e.cells.length).map(e=>e.target)).sort()):''}</div>`;
    const index=cellMode?`<h3>${bi('Cell terms')}</h3>${bars(scope,'cells','cell','cells',32)}`:
      Object.entries(domains).map(([domain,terms])=>`<section class="term-tree">${path('functions',{domain,fn:''},domain,get('domain')===domain?'active':'')}${terms.map(t=>path('functions',{fn:t,domain:''},t,get('fn')===t?'active':'' )).join('')}</section>`).join('');
    const matching=cellMode?cellRows.filter(e=>e.target&&(!get('target')||get('target')===e.target)):cellRows;
    main.innerHTML=filters+`<div class="directory"><aside>${index}</aside><div>${summary}
      <div class="analysis-cols two"><section><h3>${bi('Mouse region terms')}</h3>${bars(papers,'regions','roi','atlas',6)}</section>
      <section>${cellMode?`<h3>${bi('Function terms')}</h3>`+bars(papers,'functions','fn','functions',6):`<h3>${bi('Paradigms')}</h3>`+bars(papers,'paradigms','task','functions',6)}</section></div>
      <p class="mini">${note('Automated terms can occur in different experiments in one paper. Evidence rows summarize selected results and may share subjects. Inspect the original record before interpretation.','自动标注的术语可能来自同一论文的不同实验。多条观察可能共享实验对象，解读前请核对原文。')}</p>
      <h3>${bi(cellMode?'Cell-specific evidence':'Mapped observations')} <small>${matching.length}</small></h3>
      ${experimentList(matching)}
      ${paperList(papers,{},5)}
      </div></div>`;
    if(cellMode){
      main.insertAdjacentHTML('beforeend',`<section class="abc"><form id="abc" class="find"><input type="search" name="abc" aria-label="${choose('Search Allen cell subclasses','检索 Allen 细胞亚类')}" placeholder="${choose('Subclass, gene or transmitter','细胞亚类、基因或递质')}" value="${h(get('abc'))}"><button>${t('Find in ABC')}</button></form>${References.cells(get('abc'))}</section>`);
    }
  }

  function insights(papers){
    const field=get('dimension')||'areas';
    const keys={areas:['Region group','area'],regions:['CCF term','roi'],functions:['Function','fn'],cells:['Cell term','cell'],methods:['Method','tech'],paradigms:['Paradigm','task']};
    const dim=Object.hasOwn(keys,field)?field:'areas';
    const [title,filter]=keys[dim];
    const counts=order(papers,dim);
    const ranked=get('rank')==='low'?counts.slice().reverse():counts;
    const population=ranked.slice(0,12);
    const yearsTotal=years.map(y=>papers.filter(x=>x.date.startsWith(y)));
    const byYear=yearsTotal.map(ps=>new Map(order(ps,dim)));
    const peak=Math.max(1,...yearsTotal.map(x=>x.length));
    const max=Math.max(1,...population.flatMap(([name])=>byYear.map(c=>c.get(name)||0)));
    const checked=papers.filter(p=>p.main==='targeted_reviewed').length;
    const supp=papers.filter(p=>p.supp==='reviewed').length;
    const groups=Network.groupEdges(db,papers,null,true);
    const projected=groups.filter(g=>g.rows.some(e=>e.type==='anatomy'));
    const gaps=projected.filter(g=>!g.rows.some(e=>e.type!=='anatomy'));
    const repeats=groups.filter(g=>unique(g.rows.map(e=>e.pmid)).length>1);
    const negative=edges(papers).filter(e=>/^(no |null|unchanged|not significant)/i.test(e.outcome||''));
    const conflicts=groups.filter(g=>{
      const values=new Set(g.rows.map(e=>e.outcome));
      return [['Increase','Decrease'],['Improvement','Impairment'],['Excitation','Inhibition']].some(([a,b])=>values.has(a)&&values.has(b));
    });
    const links=list=>list.length?`<div class="nca-tags pair-list">${list.map(g=>tag('circuits',{r:g.source,edge:g.key,layers:'anatomy,activity,causal'},g.source+' → '+g.target+' · '+unique(g.rows.map(e=>e.pmid)).length+' PMID')).join('')}</div>`:empty('No indexed pairs match this criterion.');
    const heat=`<div class="heat-wrap"><table class="heat"><thead><tr><th>${bi(title)}</th>${years.map(y=>`<th>${y}</th>`).join('')}<th>${t('All')}</th></tr></thead><tbody>
      ${population.map(([name,total])=>`<tr><th scope="row">${path('insights',{[filter]:name},name)}</th>${byYear.map((m,i)=>{
        const n=m.get(name)||0;
        const wt=n?12+78*Math.sqrt(n/max):0;
        return `<td>${n?`<a href="${h(href('literature',{[filter]:name,yr:years[i],formal:'1'}))}" aria-label="${h(t(name))} ${choose('in '+years[i]+', '+n+' papers',years[i]+' 年，'+n+' 篇文献')}" style="--amt:${wt.toFixed(1)}%">${fmt(n)}</a>`:'<span>0</span>'}</td>`;
      }).join('')}<td>${fmt(total)}</td></tr>`).join('')}</tbody></table></div>`;
    const preview=groups.length?Network.build(db,papers,null,observation).plot:'';
    main.innerHTML=`<div class="summary-strip">${[[checked,'Targeted text reviews',{main:'targeted_reviewed'}],[supp,'Supplement reviews',{supp:'reviewed'}],[order(papers,'methods').length,'Method categories',{dimension:'methods'}],[groups.length,'Directed pairs',null]].map(([n,t,params])=>`<a href="${h(href(params?'insights':'circuits',params||{layers:'anatomy,activity,causal'}))}"><strong>${fmt(n)}</strong>${bi(t)}</a>`).join('')}</div>
      <div class="insight-grid"><div>
      <div class="section-line"><h2>${bi('Evidence coverage')}</h2><div class="controls">${options('dimension','Measure',Object.keys(keys),null,k=>keys[k][0])}${options('rank','Order',['low'],'Most indexed',()=>'Least indexed')}</div></div>
      ${population.length?heat:empty()}
      <p class="mini">${note('Formal PMIDs by catalogue year. Multi-label counts overlap. The twelve displayed terms are ranked within the selection. Shading follows the square root of the cell count. Zero means no matching index entry.','按目录年份统计正式文献的 PMID。不同标签可重复计数。展示筛选范围内排名前 12 的术语，颜色深浅按篇数的平方根变化。零仅表示索引未匹配。')}</p>
      </div><section><h3>${bi('Publication timeline')} </h3><div class="timeline">${years.map((y,i)=>{
        const n=yearsTotal[i].length;
        return `<a href="${h(href('insights',{yr:y}))}" class="${get('yr')===y?'active':''}"><b>${fmt(n)}</b><i style="height:${n?Math.max(2,135*n/peak):0}px"></i><span>${y}</span></a>`;
      }).join('')}</div>
      <p class="mini">${note('Counts reflect indexing and review coverage. Recent years can be incomplete.','数量受索引和核验进度影响，近期收录可能不完整。')}</p>
      <h3>${bi('Methods in this selection')} </h3>${bars(papers,'methods','tech','insights',5)}
      </section></div>
      <div class="analysis-cols two insight-bottom"><div>
      <h3>${bi('Projections without linked functional evidence')}  · ${gaps.length}</h3><p class="mini">${note(`Of ${projected.length} pairs with anatomical evidence, these lack mapped activity or manipulation records in the current selection. This is a database gap. Allen signals are excluded.`,`当前有 ${projected.length} 对脑区关联了解剖证据。下列脑区对尚未关联活动或干预记录。这只反映数据库覆盖范围，统计不含 Allen 示踪信号。`)}</p>${links(gaps)}
      <h3>${bi('Pairs reported in multiple papers')}  · ${repeats.length}</h3><p class="mini">${note('Distinct PMIDs can share data. Independent replication has not been assessed.','不同 PMID 可能共享数据。尚未评估独立重复验证。')}</p>${links(repeats)}
      <h3>${bi('Opposing outcome labels')}  · ${conflicts.length}</h3><p class="mini">${note('Compare endpoints, interventions and timing within each directed pair. Different results can be compatible, even within a single study.','逐一核对测量指标、干预和时序。结果方向不同，仍可能彼此相容。')}</p>${links(conflicts)}
      <h3>${bi('Reported null outcomes')}  · ${negative.length}</h3>${experimentList(negative)}
      </div>
      <div><h3>${bi('Evidence network')} </h3>${preview||empty()}${path('circuits',{layers:'anatomy,activity,causal'},'Open interactive network','action')}
      </div></div>
      ${paperList(papers)}`;
  }
  function go(patch,keep=false){
    const next=href(view(),patch);
    if(!db){location.assign(next);return;}
    if(next===location.href)return;
    history.pushState(null,'',next);
    render(keep);
  }
  async function render(keep=false){
    if(!db||!filters)return;
    const index=++version;
    const slow=setTimeout(()=>{
      if(index!==version||keep)return;
      cleanup?.();cleanup=null;
      main.setAttribute?.('aria-busy','true');
      main.innerHTML=window.atlasLoader;
    },140);
    const next=new URLSearchParams(location.search);
    for(const key of [...state.keys()])state.delete(key);
    for(const [k,v] of next)state.append(k,v);
    try{
      const [papers,cellScope]=await Promise.all([matching(state),view()==='cells'?matching(new URLSearchParams([...state].filter(([k])=>k!=='cell'))):null,bilingualCatalogue()]);
      clearTimeout(slow);
      if(index!==version)return;
      main.setAttribute?.('aria-busy','false');
      const viewer=keep&&view()==='atlas'&&$('.ccf-grid');
      const top=viewer&&!$('.ccf-dialog[open]')?viewer.getBoundingClientRect().top:null;
      cleanup?.();cleanup=null;network=null;
      heading(papers);
      switch(view()){
        case 'atlas':brain(papers);break;
        case 'circuits':{
          const graph=Network.build(db,papers,allen,observation);
          main.innerHTML=graph.html;network=graph.network;break;
        }
        case 'functions':case 'cells':explorer(papers,view()==='cells',cellScope);break;
        case 'insights':insights(papers);break;
      }
      if(top!==null&&top<window.innerHeight*.36&&$('.ccf-grid')&&!$('.ccf-dialog[open]')){
        const offset=$('.ccf-grid').getBoundingClientRect().top-top;
        if(Math.abs(offset)>1)window.scrollBy({top:offset,behavior:'instant'});
      }
      if(!keep&&view()==='circuits'&&get('edge')&&typeof matchMedia==='function'&&matchMedia('(max-width: 760px)').matches) $('.evidence-pane').scrollIntoView({block:'center'});
      else if(!keep)window.scrollTo({top:0,behavior:'instant'});
      if(location.hash==='#abc'&&view()==='cells')$('#abc').scrollIntoView({block:'center'});
      if(location.hash==='#sources'){$('#sources details').open=true;$('#sources').scrollIntoView()}
    }catch(error){clearTimeout(slow);if(index===version)failed(error)}
  }
  function failed(error){
    main.setAttribute?.('aria-busy','false');
    console.error(error);
    main.innerHTML=`<p role="alert">${bi('Unable to load this atlas view.','图谱页面加载失败。')} <a href="">${bi('Retry','重试')}</a> · <a href="${h(href('literature'))}">${bi('Return to Literature','返回文献')}</a></p>`;
  }
  document.addEventListener('change',event=>{
    const element=event.target;
    const key=element.dataset.control;
    if(key){
      const patch={[key]:element.value,edge:''};
      if(key==='r'){patch.roi='';patch.scope=''}
      if(['cell','fn','marker','tx','driver','target'].includes(key))patch.r='';
      go(patch);
    }
    if(element.dataset.layer){
      const active=[...document.querySelectorAll('[data-layer]:checked')].map(el=>el.dataset.layer);
      go({layers:active.join(',')||'none',edge:''},true);
    }
    if(element.id==='single')go({single:element.checked?'1':'',edge:''},true);
  });
  document.addEventListener('submit',e=>{
    if(e.target.id==='shared-find'||e.target.id==='abc'){
      e.preventDefault();
      go(Object.fromEntries(new FormData(e.target)),e.target.id==='abc');
    }
  });
  document.addEventListener('click',event=>{
    if(event.target.closest('#network-export')&&network){
      const file=URL.createObjectURL(new Blob([JSON.stringify(network,null,2)],{type:'application/json'}));
      const link=document.createElement('a');link.href=file;link.download='atlas-network.json';link.click();
      setTimeout(()=>URL.revokeObjectURL(file),1000);return;
    }
    const a=event.target.closest('a[href]');
    if(!a||event.ctrlKey||event.shiftKey||event.metaKey||event.altKey||a.target)return;
    const u=new URL(a.getAttribute('href'),location.href);
    if(u.origin!==location.origin||u.pathname!==location.pathname||u.hash)return;
    event.preventDefault();
    if(!db){location.assign(u.href);return;}
    const keep=view()===u.searchParams.get('view')&&view()==='circuits';
    history.pushState(null,'',u);render(keep);
  });
  window.addEventListener('atlas-language',async()=>{
    if(!db||!filters)return;
    const open=[...document.querySelectorAll('#module details')].map(d=>d.open);
    const pending=['#shared-find input','#abc input','.ccf-lookup input'].map(q=>[q,$(q)?.value]);
    const expanded=$('.refine')?.open;
    const scroll=$('.evidence-pane')?.scrollTop;
    window.CCF.remember?.();
    await render(true);
    if(expanded&&$('.refine'))$('.refine').open=true;
    document.querySelectorAll('#module details').forEach((d,i)=>{if(open[i]!=null)d.open=open[i]});
    for(const [q,value] of pending)if($(q)&&value!=null)$(q).value=value;
    if(scroll&&$('.evidence-pane'))$('.evidence-pane').scrollTop=scroll;
  });
  window.addEventListener('popstate',()=>{
    const lang=new URLSearchParams(location.search).get('lang')==='both'?'zh-CN':'en';
    if(document.documentElement.lang!==lang){
      document.documentElement.lang=lang;
      window.dispatchEvent(new Event('atlas-language'));
    }else render();
  });
  try{
    [db,allen,filters]=await Promise.all([data(),request('atlas/allen.json'),index('filters'),References.load(),bilingualCatalogue()]);
    await render();
  }catch(error){failed(error)}
})();
