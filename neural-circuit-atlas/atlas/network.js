/* Direction follows a reported projection, or the primary injection to a
   measured region. A multi-step walk never implies a demonstrated pathway. */
(() => {
  'use strict';
  const {esc:h,get,href}=NCA;
  const {choose,t,pair:dual,bi,note,regionName}=window.AtlasUI;
  const labels={anatomy:'Anatomical projection',activity:'Functional association',causal:'Causal manipulation',allen:'Allen tracing'};
  const palette={anatomy:'#6baffb',activity:'#40baa5',causal:'#e58b56',allen:'#a28ae6'};
  const link=(p,label,cls='')=>`<a class="${cls}" href="${h(href('circuits',p))}">${h(label)}</a>`;
  const brain=(r)=>`<a href="${h(href('atlas',{r}))}">${h(r)}</a>`;
  const id=e=>e.source+'~'+e.target;
  const keyText=k=>k.replace('~',' → ');
  const layers=()=>new Set((get('layers')||'anatomy,activity,causal,allen').split(','));
  const number=n=>Number(n).toPrecision(3);
  function groupEdges(db,papers,allen,includeAll=false){
    const ids=new Set(papers.map(p=>p.pmid));
    const visible=layers();
    let rows=db.edges.filter(e=>ids.has(e.pmid)&&(!get('cell')||e.cells.includes(get('cell')))&&
      (!get('pair')||id(e)===get('pair'))&&(!get('target')||e.target===get('target'))&&
      (!get('marker')||e.marker===get('marker'))&&(!get('driver')||e.driver===get('driver'))&&(!get('task')||e.paradigm===get('task'))&&(!get('phase')||e.phase===get('phase'))&&
      (!get('action')||e.manipulation===get('action'))&&(!get('type')||get('type')===e.type)&&(!get('result')||get('result')===e.outcome));
    if(!includeAll)rows=rows.filter(e=>visible.has(e.type));
    if(visible.has('allen')&&allen&&!includeAll){
      for(const a of allen.experiments){
        if(get('single')&&a.injections.length!==1)continue;
        for(const t of a.targets)if(t.volume>=Number(get("floor")||0))rows.push({source:a.source,target:t.target,type:'allen',experiment:a.id,injections:a.injections,sex:a.sex,injectionVolume:a.volume,unionize:t.id,density:t.density,volume:t.volume});
      }
    }
    const pairs=new Map();
    for(const e of rows){
      if(!pairs.has(id(e)))pairs.set(id(e),{source:e.source,target:e.target,key:id(e),rows:[]});
      pairs.get(id(e)).rows.push(e);
    }
    return [...pairs.values()].sort((a,b)=>(+!!b.rows[0].pmid- +!!a.rows[0].pmid)||b.rows.length-a.rows.length||a.key.localeCompare(b.key));
  }
  function svg(r,up,down,active,db){
    const small=typeof matchMedia==='function'&&matchMedia('(max-width: 600px)').matches;
    const width=small?430:670, height=Math.max(300,Math.max(up.length,down.length)*54+28);
    const half=small?44:52, outer=small?48:69, inner=width/2;
    const center=height/2;
    const markers=Object.entries(palette).map(([t,c])=>`<marker id="tip-${t}" markerWidth="6" markerHeight="6" refX="5.5" refY="3" orient="auto" viewBox="0 0 6 6"><path d="M0 0L6 3L0 6Z" fill="${c}"/></marker>`).join('');
    const node=(a,x,y,primary=false)=>{
      const n=db.regionsByName.get(a);
      const path=primary?href('atlas',{r:a}):href('circuits',{r:a,edge:'',peer:'',pageNet:'',mode:''});
      return `<a class="graph-node" href="${h(path)}" aria-label="${h((primary?choose('Open Atlas for ','查看脑区 '):choose('Center on ','居中显示 '))+a)}"><title>${h(regionName(n)||a)}</title><rect x="${x-half}" y="${y-18}" width="${half*2}" height="36" rx="8" fill="var(--${primary?'accent-soft':'surface'})" stroke="${primary?'var(--accent)':'var(--line)'}"/><circle cx="${x-half+12}" cy="${y}" r="${a.length>6?0:4.5}" fill="${n?.color||'currentColor'}"/><text x="${x+(a.length>6?0:5)}" y="${y+5}" text-anchor="middle" font-size="${a.length>8?13:16}" font-weight="650" fill="var(--text)">${h(a==="fiber tracts"?"tracts":a)}</text></a>`;
    };
    const side=(list,left)=>list.map((pair,i)=>{
      const y=center+(i-(list.length-1)/2)*54;
      const [x1,x2]=left?[outer+half,inner-half-3]:[inner+half,width-outer-half-3];
      const start=left?y:center,end=left?center:y;
      const types=[...new Set(pair.rows.map(x=>x.type))];
      const rail=types.map((t,j)=>{
        const delta=5*(j-(types.length-1)/2);
        const d=`M${x1} ${start+delta}C${x1+(x2-x1)*.47} ${start+delta},${x2-(x2-x1)*.47} ${end+delta},${x2} ${end+delta}`;
        return `<path d="${d}" stroke="transparent" stroke-width="14"/><path d="${d}" stroke="${palette[t]}" stroke-width="${active===pair.key?3.2:1.85}" ${t==='allen'?'stroke-dasharray="4 4"':''} marker-end="url(#tip-${t})"/>`;
      }).join('');
      return `<a aria-label="${choose('Inspect','查看证据')} ${h(keyText(pair.key))}" href="${h(href('circuits',{edge:pair.key}))}" fill="none" class="graph-edge"><title>${h(keyText(pair.key))} · ${pair.rows.length}${choose(' records',' 条记录')}</title>${rail}</a>${node(left?pair.source:pair.target,left?outer:width-outer,y)}`;
    }).join('');
    return `<svg role="group" aria-label="${choose('Directed evidence network','有向证据网络')}" viewBox="0 0 ${width} ${height}" class="nca-network"><defs>${markers}</defs>${side(up,true)}${side(down,false)}${node(r,inner,center,true)}</svg>`;
  }
  function evidence(pair,db,observation){
    if(!pair)return `<p class="empty-note">${note('No matching edges in these layers. Select another region or change the filters.','当前图层没有匹配的连接。请更换脑区、图层或筛选条件。')}</p>`;
    const paperRows=pair.rows.filter(e=>e.pmid),signals=pair.rows.filter(e=>e.type==='allen');
    return `<h3>${brain(pair.source)} → ${brain(pair.target)}</h3>
      <p class="mini">${h(regionName(db.regionsByName.get(pair.source)))} ${choose('to','→')} ${h(regionName(db.regionsByName.get(pair.target)))}</p>
      ${paperRows.map(observation).join('')}
      ${signals.length?`<h4>${bi('Allen tracing')} · ${signals.length}${choose(' experiments',' 个实验')}</h4>
      <p class="mini">${note('Primary injection → bilateral projection signal. Additional injection sites can contribute to each measurement.','主要注射区 → 双侧投射信号。其他注射部位也可能贡献所测信号。')}</p>
      ${signals.sort((a,b)=>b.volume-a.volume).map(e=>`<div class="ev-item"><a href="https://connectivity.brain-map.org/projection/experiment/${e.experiment}" target="_blank" rel="noopener">${choose('Experiment','实验')} ${e.experiment}</a><p>${choose('Injection structures','注射脑区')} · ${h(e.injections.join(', '))}</p><small>${choose('Projection volume','投射体积')} ${number(e.volume)} mm³ · ${choose('Density','密度')} ${number(e.density)} · Unionize ${e.unionize}</small></div>`).join('')}`:''}`;
  }
  function build(db,papers,allen,observation){
    const active=layers();
    const pairs=groupEdges(db,papers,allen,!allen);
    const nodes=[...new Set(pairs.flatMap(e=>[e.source,e.target]))].sort();
    const r=(!allen&&!nodes.includes(get('r'))?'':get('r'))||((get('cell')||get('fn')||get('pmid')||!nodes.includes('LP'))&&pairs[0]?.source)||'LP';
    const mode=get('mode')||'both',peer=get('peer')||(r==='MOs'?'LP':'MOs');
    const common=mode.startsWith('common'),paths=mode==='path';
    const before=pairs.filter(e=>e.target===r),after=pairs.filter(e=>e.source===r);
    let up=before,down=after,extra='',walks=[];
    if(mode==='out'||mode==='commonOut'||paths)up=[];
    if(mode==='in'||mode==='commonIn')down=[];
    if(common){
      const left=mode==='commonIn';
      const other=pairs.filter(e=>left?e.target===peer:e.source===peer);
      const endpoint=e=>left?e.source:e.target;
      const map=new Map(other.map(e=>[endpoint(e),e]));
      up=up.filter(e=>map.has(endpoint(e)));
      down=down.filter(e=>map.has(endpoint(e)));
      const shared=up.concat(down);
      extra=`<h3>${h(r)} ${choose('and','与')} ${h(peer)} · ${shared.length} ${choose('shared '+(left?'inputs':'outputs'),left?'个共同输入':'个共同输出')}</h3><p class="mini">${note(`${left?before.length:after.length} for ${r} · ${other.length} for ${peer}. Counts use the enabled layers.`,`${r} 共 ${left?before.length:after.length} 个，${peer} 共 ${other.length} 个。仅统计已开启的图层。`)}</p><div class="nca-tags">${shared.map(e=>link({edge:map.get(endpoint(e)).key},keyText(map.get(endpoint(e)).key),'nca-tag')).join('')}</div>`;
    }
    if(paths){
      const end=get('end');
      const first=new Map(after.map(e=>[e.target,e]));
      walks=pairs.filter(e=>first.has(e.source)&&e.target!==r&&(!end||e.target===end)).map(e=>[first.get(e.source),e]);
      down=[...new Set(walks.map(w=>w[0]))];
      extra=`<h3>${bi('Two-step walks')} · ${walks.length}</h3><p class="mini">${note('Each step has separate evidence. A walk does not demonstrate transmission through both steps in one experiment.','每一步有各自的证据。拼接两段连接无法证明同一实验中存在连续传递。')}</p><div class="path-list">${walks.map(([a,b])=>`<div>${link({edge:a.key},keyText(a.key))} <span>${choose('then','再到')}</span> ${link({edge:b.key},keyText(b.key))}</div>`).join('')}</div>`;
    }
    const context=[...up,...down];
    const exportPairs=[...new Set(context.concat(walks.map(w=>w[1]),common?pairs.filter(e=>mode==='commonIn'?e.target===peer&&up.some(x=>x.source===e.source):e.source===peer&&down.some(x=>x.target===e.target)):[]))];
    const selected=exportPairs.find(e=>e.key===get('edge'))||context[0];
    const take=list=>{
      const short=list.slice(0,7);
      if(list.includes(selected)&&!short.includes(selected))short[6]=selected;
      return short;
    };
    const select=(key,label,value,options)=>`<label>${bi(label)}<select data-control="${key}">${options.map(([v,label])=>`<option value="${h(v)}" ${value===v?'selected':''}>${h(dual(label))}</option>`).join('')}</select></label>`;
    const options=[...new Set([r,peer,...nodes])].map(a=>[a,a+' · '+regionName(db.regionsByName.get(a))]);
    const legend=Object.entries(labels).map(([k,label])=>`<label style="--ink:${palette[k]}"><input type="checkbox" data-layer="${k}" ${active.has(k)?'checked':''}>${bi(label)}</label>`).join('');
    const plot=`<div class="plot"><div class="plot-title"><span>${bi('Inputs')} · ${up.length}</span>${brain(r)}<span>${bi('Outputs')} · ${down.length}</span></div>
      <div class="svg-rail">${svg(r,take(up),take(down),selected?.key,db)}</div>
      <div class="plot-caption">${note('Open the center node in Atlas. Each side shows up to seven neighbors, ordered by literature coverage and then by record count.','点中心节点进入图谱。每侧最多显示七个相邻脑区，优先展示有文献记录的连接，再按记录数排序。')}</div></div>`;
    if(!allen)return {plot};
    const html=`<div class="controls graph-controls">${select('r','Region',r,options)}${select('mode','Explore',mode,[['both','Inputs and outputs'],['in','Upstream'],['out','Downstream'],['path','Two-step pathways'],['commonIn','Common inputs'],['commonOut','Common outputs']])}${common?select('peer','Compare with',peer,options):paths?select('end','Destination',get('end'),[['','All destinations'],...options]):''}${active.has('allen')?select('floor','Min. volume (mm³)',get('floor'),[['','Any positive'],['0.001','0.001'],['0.01','0.01'],['0.1','0.1']]):''}<button id="network-export"  ${exportPairs.length?'':'disabled'}>${t('Export JSON')}</button></div>
      <div class="layer-key">${legend}${active.has('allen')?'<label><input type="checkbox" id="single" '+(get('single')?'checked':'')+`>${bi('Single injection structure')}</label>`:''}</div>
      <div class="network-box">
      ${plot}<aside class="evidence-pane">${evidence(selected,db,observation)}</aside></div>
      ${active.has('allen')?`<p class="mini">${note('Dashed lines show selected Allen projection signals, independently of publication filters. Five reference targets are oversampled. Degree cannot rank biological strength.','虚线表示独立于文献筛选的 Allen 投射信号。五个参考靶区抽样较多，不能用连接数量判断生物学强度。')} <a href="https://connectivity.brain-map.org/">Allen Mouse Brain Connectivity Atlas</a> · <a href="https://doi.org/10.1038/nature13186">Oh et al., 2014</a>. <a href="#sources">${bi('Methods and sources')}</a></p>`:''}
      ${extra}
      ${context.length?`<div class="section-line"><h3>${bi('Region pairs')} · ${context.length}</h3></div><div class="nca-tags pair-list">${context.map(e=>link({edge:e.key},keyText(e.key)+'  ·  '+e.rows.length,'nca-tag '+(selected===e?'chosen':''))).join('')}</div>`:''}`;
    return {html,network:{region:r,mode,criteria:location.search,records:exportPairs.flatMap(p=>p.rows),walks:walks.map(([a,b])=>[a.key,b.key]),sources:[allen?.url,'https://pubmed.ncbi.nlm.nih.gov/'],interpretation:'Separate records, including unverified extractions. Projection signal is not proof of direct connectivity. Walks join independent records.'}};
  }
  window.Network={build,groupEdges,layers,labels};
})();
