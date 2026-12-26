(() => {
  'use strict';
  const store=window.atlasStore;
  const rules=window.PUBMED_RULES;
  const curated = (window.CIRCUIT_PAPERS || []).filter(p => rules.articleUrl(p.pmid));
  const normalize = entry => {const inferred=entry.source==='live'?window.classifyCandidateTaxonomy(entry):entry;const p=entry.source==='live'&&window.applyCandidateContent?window.applyCandidateContent(inferred):inferred;return ({...p, species:window.atlasSpeciesTags(p), category:window.TOPIC_LABELS[p.category]||p.category, subregions:p.subregions||p.regions||[], regions:window.classifyRegions({...p,regions:p.subregions||p.regions||[]})});};
  curated.forEach((p,i)=>curated[i]=normalize(p));
  const reviewedCandidateIds=new Set((window.CANDIDATE_CONTENT_SUMMARIES||[]).map(p=>p.pmid));
  let candidates = (window.PUBMED_SNAPSHOT||[]).map(rules.candidate).filter(p=>p&&reviewedCandidateIds.has(p.pmid)).map(normalize);
  const $ = id => document.getElementById(id);
  const favorites=window.ATLAS_FAVORITES||new Set();
  let favoritesOnly=typeof location!=='undefined'&&new URLSearchParams(location.search).get('favorites')==='1';
  // Provisional cards are deliberately separate from both accepted articles and legacy candidates.
  const provisional=(window.ATLAS_PROVISIONAL||[]).map(normalize);
  const controls = ['query','period','region','species','behavior','method','journal-tier','sort'].map($);
  const esc = v => String(v ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const displayTitle=p=>`<span class="title-en">${esc(plain(p.title))}</span>`+(!window.atlasEnglish?.()&&window.chineseTitle?.(p)?`<span class="title-zh">（${esc(window.chineseTitle(p))}）</span>`:'');
  const plain = s => String(s||'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
  const iso = d => d.toISOString().slice(0,10);
  const ago = n => {const d=new Date();d.setUTCDate(d.getUTCDate()-n);return iso(d)};
  const journalTiers=['CNS Flagship','CNS Family','JCR Q1 (Other)','JCR Q2–Q4','JCR Unverified'];
  const journalKey=s=>plain(s).toLowerCase().replace(/\s+/g,' ');
  const flagship=new Set(['cell','nature','science','science (new york, n.y.)']);
  // Exact journal titles only; brand-family membership, not a JCR tier.
  const family=new Set(['nature communications','nature neuroscience','nature human behaviour','nature metabolism','nature medicine','communications biology','scientific reports',"npj parkinson's disease",'molecular psychiatry','translational psychiatry','cell reports','cell stem cell','cell metabolism','neuron','current biology','current biology : cb','iscience','molecular therapy','molecular therapy : the journal of the american society of gene therapy','science advances','science translational medicine','science signaling']);
  // 2025 JCR release (2024 JIF data). Exact NLM title aliases for this corpus; each entry gives best JIF quartile, PDF page and one category.
  const jcrSource="https://uefiscdi.gov.ro/resource-865587-JCR_2024.18.iunie.2025.pdf";
  const ranks=new Map([
    ["addiction biology",[2,745,"SUBSTANCE ABUSE"]],
    ["addiction neuroscience",[3,530,"NEUROSCIENCES"]],
    ["advanced science",[1,91,"CHEMISTRY, MULTIDISCIPLINARY"]],
    ["advanced science (weinheim, baden-wurttemberg, germany)",[1,91,"CHEMISTRY, MULTIDISCIPLINARY"]],
    ["alpha psychiatry",[1,633,"PSYCHIATRY"]],
    ["alzheimer's & dementia : the journal of the alzheimer's association",[1,104,"CLINICAL NEUROLOGY"]],
    ["alzheimer's research & therapy",[1,104,"CLINICAL NEUROLOGY"]],
    ["american journal of physiology. lung cellular and molecular physiology",[1,614,"PHYSIOLOGY"]],
    ["applied psychophysiology and biofeedback",[2,646,"PSYCHOLOGY, CLINICAL"]],
    ["behavioral sciences",[2,657,"PSYCHOLOGY, MULTIDISCIPLINARY"]],
    ["biological cybernetics",[3,125,"COMPUTER SCIENCE, CYBERNETICS"]],
    ["biological psychiatry",[1,531,"NEUROSCIENCES"]],
    ["biology",[1,52,"BIOLOGY"]],
    ["biomedicine & pharmacotherapy = biomedecine & pharmacotherapie",[1,501,"MEDICINE, RESEARCH & EXPERIMENTAL"]],
    ["bmc biology",[1,52,"BIOLOGY"]],
    ["bmc neuroscience",[3,531,"NEUROSCIENCES"]],
    ["brain : a journal of neurology",[1,104,"CLINICAL NEUROLOGY"]],
    ["brain and behavior",[2,40,"BEHAVIORAL SCIENCES"]],
    ["brain communications",[1,104,"CLINICAL NEUROLOGY"]],
    ["brain research",[3,531,"NEUROSCIENCES"]],
    ["brain research bulletin",[2,531,"NEUROSCIENCES"]],
    ["brain sciences",[3,531,"NEUROSCIENCES"]],
    ["brain stimulation",[1,104,"CLINICAL NEUROLOGY"]],
    ["brain structure & function",[1,12,"ANATOMY & MORPHOLOGY"]],
    ["brain structure and function",[1,12,"ANATOMY & MORPHOLOGY"]],
    ["brain, behavior, and immunity",[1,366,"IMMUNOLOGY"]],
    ["cell",[1,44,"BIOCHEMISTRY & MOLECULAR BIOLOGY"]],
    ["cell death discovery",[1,80,"CELL BIOLOGY"]],
    ["cell metabolism",[1,80,"CELL BIOLOGY"]],
    ["cell reports",[1,80,"CELL BIOLOGY"]],
    ["cell research",[1,80,"CELL BIOLOGY"]],
    ["cell stem cell",[1,78,"CELL & TISSUE ENGINEERING"]],
    ["cerebral cortex",[2,531,"NEUROSCIENCES"]],
    ["cerebral cortex (new york, n.y. : 1991)",[2,531,"NEUROSCIENCES"]],
    ["cns neuroscience & therapeutics",[1,532,"NEUROSCIENCES"]],
    ["cognitive neurodynamics",[2,532,"NEUROSCIENCES"]],
    ["communications biology",[1,52,"BIOLOGY"]],
    ["current biology",[1,45,"BIOCHEMISTRY & MOLECULAR BIOLOGY"]],
    ["current biology : cb",[1,45,"BIOCHEMISTRY & MOLECULAR BIOLOGY"]],
    ["current issues in molecular biology",[3,45,"BIOCHEMISTRY & MOLECULAR BIOLOGY"]],
    ["depression and anxiety",[1,641,"PSYCHOLOGY"]],
    ["development (cambridge, england)",[1,169,"DEVELOPMENTAL BIOLOGY"]],
    ["developmental psychobiology",[2,170,"DEVELOPMENTAL BIOLOGY"]],
    ["developmental science",[1,655,"PSYCHOLOGY, EXPERIMENTAL"]],
    ["drug and alcohol dependence",[1,635,"PSYCHIATRY                                           SCIE,"]],
    ["ebiomedicine",[1,502,"MEDICINE, RESEARCH & EXPERIMENTAL"]],
    ["embo reports",[1,45,"BIOCHEMISTRY & MOLECULAR BIOLOGY"]],
    ["eneuro",[3,532,"NEUROSCIENCES"]],
    ["epilepsia",[1,105,"CLINICAL NEUROLOGY"]],
    ["experimental & molecular medicine",[1,45,"BIOCHEMISTRY & MOLECULAR BIOLOGY"]],
    ["experimental neurology",[1,532,"NEUROSCIENCES"]],
    ["frontiers in behavioral neuroscience",[1,40,"BEHAVIORAL SCIENCES"]],
    ["frontiers in cell and developmental biology",[1,170,"DEVELOPMENTAL BIOLOGY"]],
    ["frontiers in cellular neuroscience",[2,533,"NEUROSCIENCES"]],
    ["frontiers in computational neuroscience",[2,457,"MATHEMATICAL & COMPUTATIONAL BIOLOGY"]],
    ["frontiers in genome editing",[1,58,"BIOTECHNOLOGY & APPLIED MICROBIOLOGY"]],
    ["frontiers in neural circuits",[2,533,"NEUROSCIENCES"]],
    ["frontiers in neurology",[2,106,"CLINICAL NEUROLOGY"]],
    ["frontiers in neuroscience",[2,533,"NEUROSCIENCES"]],
    ["frontiers in nutrition",[1,544,"NUTRITION & DIETETICS"]],
    ["frontiers in pharmacology",[1,588,"PHARMACOLOGY & PHARMACY"]],
    ["genes & development",[1,81,"CELL BIOLOGY"]],
    ["genes & diseases",[1,46,"BIOCHEMISTRY & MOLECULAR BIOLOGY"]],
    ["genetics",[1,298,"GENETICS & HEREDITY"]],
    ["glia",[1,533,"NEUROSCIENCES"]],
    ["gut",[1,295,"GASTROENTEROLOGY & HEPATOLOGY"]],
    ["hearing research",[1,36,"AUDIOLOGY & SPEECH-LANGUAGE PATHOLOGY"]],
    ["hippocampus",[3,533,"NEUROSCIENCES"]],
    ["hormones and behavior",[2,40,"BEHAVIORAL SCIENCES"]],
    ["human brain mapping",[1,689,"RADIOLOGY, NUCLEAR MEDICINE & MEDICAL IMAGING"]],
    ["infancy : the official journal of the international society on infant studies",[2,651,"PSYCHOLOGY, DEVELOPMENTAL"]],
    ["innovation (cambridge (mass.))",[1,521,"MULTIDISCIPLINARY SCIENCES"]],
    ["international journal of molecular sciences",[1,46,"BIOCHEMISTRY & MOLECULAR BIOLOGY"]],
    ["international journal of neural systems",[1,121,"COMPUTER SCIENCE, ARTIFICIAL INTELLIGENCE"]],
    ["international journal of oral science",[1,163,"DENTISTRY, ORAL SURGERY & MEDICINE"]],
    ["iscience",[1,521,"MULTIDISCIPLINARY SCIENCES"]],
    ["jci insight",[1,503,"MEDICINE, RESEARCH & EXPERIMENTAL"]],
    ["journal of advanced research",[1,521,"MULTIDISCIPLINARY SCIENCES"]],
    ["journal of affective disorders",[1,106,"CLINICAL NEUROLOGY"]],
    ["journal of cognitive neuroscience",[1,655,"PSYCHOLOGY, EXPERIMENTAL"]],
    ["journal of comparative physiology. a, neuroethology, sensory, neural, and behavioral physiology",[1,783,"ZOOLOGY"]],
    ["journal of ethnopharmacology",[1,90,"CHEMISTRY, MEDICINAL"]],
    ["journal of hazardous materials",[1,245,"ENGINEERING, ENVIRONMENTAL"]],
    ["journal of neural engineering",[2,225,"ENGINEERING, BIOMEDICAL"]],
    ["journal of neurodevelopmental disorders",[1,106,"CLINICAL NEUROLOGY"]],
    ["journal of neuroendocrinology",[1,534,"NEUROSCIENCES"]],
    ["journal of neurophysiology",[3,534,"NEUROSCIENCES"]],
    ["journal of neuroscience methods",[3,42,"BIOCHEMICAL RESEARCH METHODS"]],
    ["journal of pharmacological sciences",[2,590,"PHARMACOLOGY & PHARMACY"]],
    ["journal of sport and health science",[1,353,"HOSPITALITY, LEISURE, SPORT & TOURISM"]],
    ["journal of the international neuropsychological society : jins",[2,107,"CLINICAL NEUROLOGY"]],
    ["lab on a chip",[1,42,"BIOCHEMICAL RESEARCH METHODS"]],
    ["mathematical biosciences",[2,53,"BIOLOGY"]],
    ["metabolism: clinical and experimental",[1,217,"ENDOCRINOLOGY & METABOLISM"]],
    ["molecular biology reports",[3,48,"BIOCHEMISTRY & MOLECULAR BIOLOGY"]],
    ["molecular brain",[2,535,"NEUROSCIENCES"]],
    ["molecular medicine (cambridge, mass.)",[1,48,"BIOCHEMISTRY & MOLECULAR BIOLOGY"]],
    ["molecular metabolism",[1,217,"ENDOCRINOLOGY & METABOLISM"]],
    ["molecular neurobiology",[1,535,"NEUROSCIENCES"]],
    ["molecular pain",[3,535,"NEUROSCIENCES"]],
    ["molecular psychiatry",[1,48,"BIOCHEMISTRY & MOLECULAR BIOLOGY"]],
    ["molecular therapy",[1,59,"BIOTECHNOLOGY & APPLIED MICROBIOLOGY"]],
    ["molecular therapy : the journal of the american society of gene therapy",[1,59,"BIOTECHNOLOGY & APPLIED MICROBIOLOGY"]],
    ["national science review",[1,521,"MULTIDISCIPLINARY SCIENCES"]],
    ["nature",[1,521,"MULTIDISCIPLINARY SCIENCES"]],
    ["nature communications",[1,521,"MULTIDISCIPLINARY SCIENCES"]],
    ["nature human behaviour",[1,522,"MULTIDISCIPLINARY SCIENCES"]],
    ["nature medicine",[1,48,"BIOCHEMISTRY & MOLECULAR BIOLOGY"]],
    ["nature metabolism",[1,217,"ENDOCRINOLOGY & METABOLISM"]],
    ["nature neuroscience",[1,535,"NEUROSCIENCES"]],
    ["neural computation",[3,123,"COMPUTER SCIENCE, ARTIFICIAL INTELLIGENCE"]],
    ["neural networks",[1,124,"COMPUTER SCIENCE, ARTIFICIAL INTELLIGENCE"]],
    ["neural regeneration research",[1,83,"CELL BIOLOGY"]],
    ["neurobiology of disease",[1,535,"NEUROSCIENCES"]],
    ["neurochemical research",[2,48,"BIOCHEMISTRY & MOLECULAR BIOLOGY"]],
    ["neurochemistry international",[2,48,"BIOCHEMISTRY & MOLECULAR BIOLOGY"]],
    ["neurogastroenterology and motility",[2,108,"CLINICAL NEUROLOGY"]],
    ["neuroimage",[1,693,"RADIOLOGY, NUCLEAR MEDICINE & MEDICAL IMAGING"]],
    ["neuroimage. clinical",[1,530,"NEUROIMAGING"]],
    ["neuroinformatics",[2,141,"COMPUTER SCIENCE, INTERDISCIPLINARY APPLICATIONS"]],
    ["neurological sciences : official journal of the italian neurological society and of the italian society of clinical neurophysiology",[3,108,"CLINICAL NEUROLOGY"]],
    ["neuron",[1,536,"NEUROSCIENCES"]],
    ["neurophotonics",[2,536,"NEUROSCIENCES"]],
    ["neuropsychopharmacology : official publication of the american college of neuropsychopharmacology",[1,536,"NEUROSCIENCES"]],
    ["neuroscience",[3,536,"NEUROSCIENCES"]],
    ["neuroscience bulletin",[1,536,"NEUROSCIENCES"]],
    ["neuroscience letters",[4,536,"NEUROSCIENCES"]],
    ["neuroscience research",[3,536,"NEUROSCIENCES"]],
    ["npj parkinson's disease",[1,536,"NEUROSCIENCES"]],
    ["pain",[1,13,"ANESTHESIOLOGY"]],
    ["pakistan journal of pharmaceutical sciences",[4,591,"PHARMACOLOGY & PHARMACY"]],
    ["pharmacology, biochemistry, and behavior",[2,40,"BEHAVIORAL SCIENCES"]],
    ["physiology & behavior",[2,40,"BEHAVIORAL SCIENCES"]],
    ["plos biology",[1,49,"BIOCHEMISTRY & MOLECULAR BIOLOGY"]],
    ["plos computational biology",[1,459,"MATHEMATICAL & COMPUTATIONAL BIOLOGY"]],
    ["plos genetics",[2,301,"GENETICS & HEREDITY"]],
    ["plos one",[2,522,"MULTIDISCIPLINARY SCIENCES"]],
    ["pnas",[1,522,"MULTIDISCIPLINARY SCIENCES"]],
    ["proceedings of the national academy of sciences",[1,522,"MULTIDISCIPLINARY SCIENCES"]],
    ["proceedings of the national academy of sciences of the united states of america",[1,522,"MULTIDISCIPLINARY SCIENCES"]],
    ["progress in neuro-psychopharmacology & biological psychiatry",[1,109,"CLINICAL NEUROLOGY"]],
    ["progress in neurobiology",[1,537,"NEUROSCIENCES"]],
    ["psychiatry research",[1,639,"PSYCHIATRY                                           SCIE,"]],
    ["psychiatry research. neuroimaging",[3,109,"CLINICAL NEUROLOGY"]],
    ["psychological medicine",[1,639,"PSYCHIATRY                                           SCIE,"]],
    ["psychopharmacology",[2,537,"NEUROSCIENCES"]],
    ["research (washington, d.c.)",[1,522,"MULTIDISCIPLINARY SCIENCES"]],
    ["schizophrenia bulletin",[1,640,"PSYCHIATRY                                           SCIE,"]],
    ["science (new york, n.y.)",[1,522,"MULTIDISCIPLINARY SCIENCES"]],
    ["science advances",[1,522,"MULTIDISCIPLINARY SCIENCES"]],
    ["science bulletin",[1,522,"MULTIDISCIPLINARY SCIENCES"]],
    ["science signaling",[1,49,"BIOCHEMISTRY & MOLECULAR BIOLOGY"]],
    ["science translational medicine",[1,83,"CELL BIOLOGY"]],
    ["scientific reports",[1,523,"MULTIDISCIPLINARY SCIENCES"]],
    ["signal transduction and targeted therapy",[1,49,"BIOCHEMISTRY & MOLECULAR BIOLOGY"]],
    ["the american journal of pathology",[1,576,"PATHOLOGY"]],
    ["the american journal of psychiatry",[1,634,"PSYCHIATRY                                           SCIE,"]],
    ["the embo journal",[1,45,"BIOCHEMISTRY & MOLECULAR BIOLOGY"]],
    ["the european journal of neuroscience",[3,532,"NEUROSCIENCES"]],
    ["the journal of cell biology",[1,82,"CELL BIOLOGY"]],
    ["the journal of clinical investigation",[1,503,"MEDICINE, RESEARCH & EXPERIMENTAL"]],
    ["the journal of comparative neurology",[1,783,"ZOOLOGY"]],
    ["the journal of experimental medicine",[1,369,"IMMUNOLOGY"]],
    ["the journal of headache and pain",[1,106,"CLINICAL NEUROLOGY"]],
    ["the journal of investigative dermatology",[1,167,"DERMATOLOGY"]],
    ["the journal of neuroscience : the official journal of the society for neuroscience",[2,534,"NEUROSCIENCES"]],
    ["the journal of physiological sciences : jps",[2,616,"PHYSIOLOGY"]],
    ["the journal of physiology",[1,534,"NEUROSCIENCES"]],
    ["translational psychiatry",[1,640,"PSYCHIATRY"]],
    ["translational research : the journal of laboratory and clinical medicine",[1,492,"MEDICAL LABORATORY TECHNOLOGY"]],
    ["tremor and other hyperkinetic movements (new york, n.y.)",[3,110,"CLINICAL NEUROLOGY"]],
  ]);
  const journalTier=p=>{const key=journalKey(p.journal);if(flagship.has(key))return journalTiers[0];if(family.has(key))return journalTiers[1];const rank=ranks.get(key);return rank?journalTiers[rank[0]===1?2:3]:journalTiers[4]};
  const journalEvidence=p=>{const tier=journalTier(p),rank=ranks.get(journalKey(p.journal));return rank&&(tier===journalTiers[2]||tier===journalTiers[3])?`<a class="tag journal-tag" href="${esc(jcrSource)}#page=${rank[1]}" title="${esc('2024 JIF · '+rank[2]+' · Q'+rank[0])}" target="_blank" rel="noopener noreferrer">${esc(tier)}</a>`:`<span class="tag journal-tag">${esc(tier)}</span>`};
  const facets=[['region','regions'],['species','species'],['behavior','behaviors'],['method','methods'],['journal-tier','journal']];
  const facetIds=['period',...facets.map(([id])=>id)];
  const facetNames={'period':['时间','All time'],'region':['脑区','All regions'],'species':['物种','All species'],'behavior':['行为','All behaviors'],'method':['方法','All methods'],'journal-tier':['期刊','All journals']};
  const selected=id=>Array.from($(id).selectedOptions||[{value:$(id).value}]).map(o=>o.value).filter(v=>v&&v!=='all');
  function syncFacet(id) {
    const values=selected(id), [name]=facetNames[id],summary=$(id+'-summary');
    const label=window.atlasEnglish?.()?window.atlasTranslate(name):name;
    summary.textContent=label;
    if(summary.dataset)summary.dataset.total=values.length||'';
    if($('open-filters').dataset)$('open-filters').dataset.total=facetIds.reduce((n,key)=>n+selected(key).length,0)||'';
    summary.setAttribute?.('aria-label',label+(values.length?' · '+values.join(', '):''));
    summary.title=values.join(' · ');
    $(id+'-choices').querySelectorAll?.('input').forEach(c=>{c.checked=values.includes(c.value)});
  }
  function closeFacets(except='') {
    for(const id of facetIds)if(id!==except)$(id+'-picker').open=false;
  }
  function fillFilters(refresh=false) {
    for(const [id] of facets) {
      const labels=store?.meta.labels[id] || (id==='journal-tier'?journalTiers:id==='region'?window.REGION_TAXONOMY:id==='species'?window.atlasSpeciesOptions():id==='behavior'?window.ATLAS_TAXONOMY.behaviors:window.ATLAS_TAXONOMY.methods);
      const old=refresh?selected(id):[];
      if(refresh)$(id).options.length=1;
      labels.forEach(label=>$(id).add(new Option(label,label,false,old.includes(label))));
    }
    for(const id of facetIds) {
      const select=$(id),picker=$(id+'-picker'), panel=$(id+'-choices'), summary=$(id+'-summary');
      const papers=[...curated,...candidates];
      const field=facets.find(([key])=>key===id)?.[1];
      const counts=new Map(store?.meta.counts[id]);
      if(!store&&id!=='period')for(const p of papers){
        const values=id==='journal-tier'?[journalTier(p)]:new Set(p[field]||[]);
        for(const v of values)counts.set(v,(counts.get(v)||0)+1);
      }
      const optionCount=value=>{
        if(id!=='period')return counts.get(value)||0;
        const year=/^20\d\d$/.test(value),cutoff=year?value:ago(Number(value));
        if(store)return store.meta.dates.reduce((sum,[date,n])=>sum+((year?date.startsWith(value):date>=cutoff)?n:0),0);
        return papers.filter(p=>year?p.date.startsWith(cutoff):p.date>=cutoff).length;
      };
      panel.innerHTML=Array.from(select.options).filter(o=>o.value&&o.value!=='all').map(o=>`<label class="facet-option"><input type="checkbox" value="${esc(o.value)}"><span>${esc(o.text)}</span><small>${optionCount(o.value)}</small></label>`).join('');
      if(refresh){syncFacet(id);continue}
      panel.addEventListener('change',event=>{
        const box=event.target;
        if(box.type!=='checkbox')return;
        for(const o of select.options)if(o.value===box.value)o.selected=box.checked;
        syncFacet(id);render();
      });

      picker.addEventListener('keydown',event=>{if(event.key==='Escape'&&picker.open){event.preventDefault();picker.open=false;summary.focus()}});
      syncFacet(id);
    }
  }

  const searchCache={en:new WeakMap(),both:new WeakMap()};
  function searchText(p) {
    const cache=window.atlasEnglish?.()?searchCache.en:searchCache.both;
    if(cache.has(p))return cache.get(p);
    if(p.source==='provisional'){
      const text=[p.title,p.pmid,p.journal,p.doi,p.date,...p.regions,...p.species,...p.behaviors,...p.methods,
        p.reviewStatus==='needs_review'?'Awaiting evidence 待补证':'Unverified 待核验'].join(' ').toLocaleLowerCase();
      cache.set(p,text);
      return text;
    }
    const searchable=[p.title,window.displayCircuit(p),...(window.atlasEnglish?.() ? (p.editorialEn ? Object.values(p.editorialEn) : [p.methodsText,p.finding,p.novelty].map(window.atlasTranslate)).concat(p.abstract||window.atlasExcerpts[p.pmid]||'') : []),window.chineseTitle?.(p),p.pmid,p.journal,p.doi,p.circuit,p.methodsText,p.finding,p.novelty,p.category,...p.regions,...(p.subregions||[]),...(p.species||[]),...p.behaviors,...p.methods].join(' ').toLocaleLowerCase();
    cache.set(p,searchable);
    return searchable;
  }

  function card(p,i) {
    const englishDraft = window.atlasEnglish?.() && !p.editorialEn;
    if (window.atlasEnglish?.() && p.editorialEn) p={...p,...p.editorialEn};
    const chips=values=>values.map(v=>`<span class="tag">${esc(v)}</span>`).join('');
    const live=p.source==='live';
    const species=window.atlasVisibleSpecies(p);
    if(p.source==='provisional'){
      const en=window.atlasEnglish?.(),held=p.reviewStatus==='needs_review';
      const status=held?(en?'Awaiting evidence':'待补证'):(en?'Unverified':'待核验');
      const flag=en?'Provisional tags':'初步标签';
      return `<article class="paper-card candidate-card provisional-card"><div class="paper-index">${String(i+1).padStart(2,'0')}</div><div class="paper-body">
        <div class="paper-meta"><span class="journal">${esc(p.journal)}</span><span class="meta-divider"></span><time datetime="${esc(p.date)}">PubMed ${esc(p.date.replace(/-/g,'.'))}</time><span class="meta-divider"></span><span class="paper-status">${status} · ${flag}</span></div>
        <h3><span class="title-en">${esc(plain(p.title))}</span></h3>
        <div class="paper-tags">${journalEvidence(p)}${chips([...p.regions,...species,...p.behaviors,...p.methods])}</div>
        ${paperBottom(p)}</div></article>`;
    }
    return `<article class="paper-card ${live?'candidate-card':''}"><div class="paper-index">${String(i+1).padStart(2,'0')}</div><div class="paper-body">
      <div class="paper-meta"><span class="journal">${esc(p.journal)}</span><span class="meta-divider"></span><time datetime="${esc(p.date)}">${esc(p.dateLabel||'首次发表')} ${esc((p.displayDate||p.date).replace(/-/g,'.'))}</time><span class="meta-divider"></span><span class="paper-status">${live?(p.contentSummaryStatus==='abstract-complete'?'自动候选 · '+(p.mainTextVerification?.status==='targeted_reviewed'?'正文已定向核对':p.mainTextVerification?.status==='partial_reviewed'?'正文部分核对':'摘要内容已归纳')+(p.candidateVerification?.screening==='scope_excluded'?' · 范围不符（保留筛选记录）':' · 材料状态见下方'):'自动候选 · 分类及内容待核验'):({manuscript:'作者手稿已核对',embargo:'PMC 正文未开放',full:'正文已核对',partial_reviewed:'正文部分核对 · 待完成',partial:'正文部分核对 · 待完成',preprint:'预印本辅助 · 发表全文待核对',secondary:'公开解读辅助 · 发表全文待核对',abstract:'摘要归纳 · 推断已标注',restricted:'全文受限 · 待补充'}[p.reviewStatus||p.reviewLevel]||'待核验')}</span></div>
      <h3>${displayTitle(p)}</h3>
      <div class="paper-tags">${journalEvidence(p)}${chips([...p.regions,...p.behaviors].filter(Boolean))}</div>
      <div class="paper-detail paper-overview"><div class="detail-row"><span>环路</span><p>${esc(window.displayCircuit(p))}${!window.atlasEnglish?.()&&window.chineseCircuit(p)?`（${esc(window.chineseCircuit(p))}）`:''}</p></div></div>
      <details class="paper-expansion"><summary><span class="expand-label">展开详细信息</span><span class="collapse-label">收起详细信息</span><span class="paper-toggle" aria-hidden="true"></span></summary><div class="paper-detail">${species.length?`<div class="detail-row"><span>物种</span><div class="detail-tags">${chips(species)}</div></div>`:''}<div class="detail-row overview-methods"><span>主要方法</span><div class="detail-tags">${chips(p.methods)}</div></div></div>${englishDraft?window.atlasEvidence(p,esc):''}${englishDraft?'<details class="draft-notes"><summary>Editorial notes · Machine translation</summary><p class="translation-note">Unedited translations may misstate brain regions, experimental conditions or conclusions. Use the source above and the linked paper to verify details.</p>':''}<div class="paper-detail"><div class="detail-row"><span>方法详情</span><p>${esc(p.methodsText)}</p></div><div class="detail-row"><span>主要发现</span><p>${esc(p.finding)}</p></div><div class="detail-row novelty"><span>创新点及局限性</span><p>${esc(p.novelty)}</p></div></div>
      ${p.reviewNote?`<div class="review-note"><p>${esc(window.displayReviewNote(p.reviewNote))}${p.verifiedOn?' · '+esc(p.verifiedOn):''}</p></div>`:''}${englishDraft?'</details>':''}${p.reviewNote?`<div class="review-note">${(p.reviewSources|| (p.reviewSource?[{label:"核验来源",url:p.reviewSource}]:[])).map(s=>`<a class="source-link" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.label)} ↗</a>`).join(" ")}</div>`:''}${p.mainTextVerification?`<p class="classification-boundary">正文：${({manuscript_reviewed:'作者手稿已核对，期刊定稿待核验',not_yet_open:'PMC 尚未开放，期刊定稿待核验',targeted_reviewed:'已定向核对',partial_reviewed:'部分章节已定向核对，完整核验待完成',retrieved_not_read:'已取得，待阅读核验'}[p.mainTextVerification.versionStatus||p.mainTextVerification.status]||'待核验')}；补充材料：${({reviewed:'已核验',partial_reviewed:'部分材料已核对，尚未全部完成'}[p.supplementVerification?.status]||'待核验')}。</p>`:''}${p.supplementVerification?.files?.some(f=>f.name&&f.url)?`<details class="material-status"><summary>补充材料清单与状态（${p.supplementVerification.files.length} 项）</summary><ul>${p.supplementVerification.files.filter(f=>f.name&&f.url).map(f=>`<li><a class="source-link" href="${esc(f.url)}" target="_blank" rel="noopener noreferrer">${esc(f.name)}</a> · ${({reviewed:'已核对',partial_reviewed:'部分内容已核对',retrieved_not_read:'已取得，待核验'}[f.status]||'待取得并核验')}</li>`).join('')}</ul></details>`:''}${p.abstract&&!window.atlasEnglish?.()?`<details><summary>查看来源摘要（英文）</summary><p>${esc(p.abstract)}</p></details>`:''}</details>${paperBottom(p)}</div></article>`;
  }
  function paperBottom(p){
    return `<div class="paper-bottom">
        <a href="${rules.articleUrl(p.pmid)}" target="_blank" rel="noopener noreferrer">查看 PubMed ↗</a>
        <a href="./papers/${esc(p.pmid)}/">PMID ${esc(p.pmid)}</a>
        ${p.doi?`<a class="doi" href="https://doi.org/${esc(p.doi.split('/').map(encodeURIComponent).join('/'))}" target="_blank" rel="noopener noreferrer">DOI ${esc(p.doi)}</a>`:''}
        <button type="button" class="save-paper" data-save-pmid="${esc(p.pmid)}" aria-pressed="${favorites.has(p.pmid)}">${favorites.has(p.pmid)?'已收藏':'收藏'}<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 3h12v18l-6-4-6 4Z"/></svg></button></div>`;
  }

  const pageSize=50;
  // Cached HTML may predate this script during a rolling static deployment.
  if(!$('pagination'))$('explore').insertAdjacentHTML('afterend',
    '<div class="sr-only" id="page-status" role="status"></div><nav id="pagination" hidden></nav>');
  const pager=$('pagination');
  const loadingMarkup=$('paper-list').innerHTML;
  let request=0;
  let page=1, shown=[], sharePage=false;
  const initialPage=typeof location==='undefined'?1:Number(new URLSearchParams(location.search).get('page'));

  function drawPager(last) {
    const en=window.atlasEnglish?.();
    pager.hidden=last<2;
    pager.setAttribute?.('aria-label',en?'Research pages':'文献翻页');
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

  function showPage(requested) {
    if(store)return render(requested);
    const n=Math.max(1,Math.min(requested,Math.ceil(shown.length/pageSize)));
    paint(n,shown.length,shown.slice((n-1)*pageSize,n*pageSize));
  }
  function paint(requested,size,rows) {
    const last=Math.max(1,Math.ceil(size/pageSize));
    page=Number.isInteger(requested)?Math.min(last,Math.max(1,requested)):1;
    const start=(page-1)*pageSize;
    $('count').textContent=size;
    $('empty').hidden=size>0;
    $('paper-list').removeAttribute?.('aria-busy');
    $('paper-list').innerHTML=rows.map((p,i)=>card(p,start+i)).join('');
    window.atlasLocalize?.($('paper-list'));
    window.NCA?.decorate(rows);
    drawPager(last);
    const en=window.atlasEnglish?.();
    const total=en?size+(size===1?' record':' records'):size+' 条记录';
    $('page-status').textContent=total+(last<2?'':en?`, page ${page} of ${last}`:`，第 ${page} 页，共 ${last} 页`);
    // Open an explicit page link once. Ordinary paging must not turn the home URL
    // into a bookmark to an older slice of the catalogue.
    const context=$('page-context');
    if(context){
      context.hidden=!(sharePage && page>1);
      $('page-link').textContent=en?'Page '+page+' of '+last:'第 '+page+' 页，共 '+last+' 页';
      $('show-latest').textContent=en?'Latest studies':'返回最新文献';
    }
    if(typeof location!=='undefined'&&/^https?:$/.test(location.protocol)){
      const url=new URL(location.href);
      url.searchParams.delete('page');
      if(url.href!==location.href)try{history.replaceState(history.state,'',url)}catch{}
      if(context&&!context.hidden){
        url.searchParams.set('page',page);
        url.hash='explore';
        $('page-link').href=url.href;
      }
    }
  }
  function turnPage(n) {
    showPage(n);
    const title=$('explore-title');
    title.setAttribute?.('tabindex','-1');
    title.focus?.({preventScroll:true});
    title.scrollIntoView?.({block:'start',behavior:'instant'});
  }
  pager.addEventListener('click',event=>{
    const button=event.target.closest('button[data-page]');
    if(button&&!button.disabled)turnPage(Number(button.dataset.page));
  });
  pager.addEventListener('change',event=>turnPage(Number(event.target.value)));

  async function loadPage(criteria,requested) {
    const id=++request, list=$('paper-list');
    list.setAttribute('aria-busy','true');
    if($('page-context'))$('page-context').hidden=true;
    list.innerHTML=loadingMarkup;
    $('empty').hidden=true;
    pager.hidden=true;
    $('count').textContent=sharePage?store.meta.total:'…';
    $('page-status').textContent='Loading';
    try {
      const result=await store.read(criteria,requested,()=>id===request);
      if(id!==request)return;
      paint(result.page,result.total,result.rows);
      return true;
    } catch(error){
      if(id!==request)return;
      console.warn('Catalogue request failed',error?.message);
      list.removeAttribute('aria-busy');
      const en=window.atlasEnglish?.();
      const message=en?'Unable to load studies. Please retry or refresh this page.':'文献加载失败，请重试或刷新页面。';
      $('page-status').textContent=message;
      list.innerHTML=`<div class="load-error" role="alert">${message}<button type="button">${en?'Retry':'重试'}</button></div>`;
      list.querySelector('button').onclick=()=>render(requested);
    }
  }

  function render(requested=1) {
    const q=$('query').value.trim().toLocaleLowerCase();
    const periods=selected('period').map(v=>/^20\d\d$/.test(v)?v:ago(Number(v)));
    const active=facets.map(([id,key])=>[key,selected(id)]).filter(([,values])=>values.length);
    const newest=$('sort').value==='new';
    sharePage=!window.NCA?.restricted()&&!favoritesOnly&&!q&&!periods.length&&!active.length&&newest;
    $('nav-favorites').setAttribute?.('aria-pressed',String(favoritesOnly));
    if(store){
      const criteria={q,periods,active,newest,saved:favoritesOnly?favorites:null,en:!!window.atlasEnglish?.()};
      window.NCA?.sync(facetIds, selected, criteria);
      return loadPage(criteria,requested);
    }
    shown=[...curated,...candidates].filter(p=>{
      if(favoritesOnly&&!favorites.has(p.pmid))return false;
      if(periods.length&&!periods.some(v=>v.length===4?p.date.startsWith(v):p.date>=v))return false;
      for(const [key,wanted] of active){
        const values=key==='journal'?[journalTier(p)]:p[key]||[];
        if(!wanted.some(v=>values.includes(v)))return false;
      }
      return !q||searchText(p).includes(q);
    }).sort((a,b)=>newest?b.date.localeCompare(a.date):a.date.localeCompare(b.date));
    showPage(requested);
  }
  function clearFilters() {controls.forEach(c=>{c.value=c.id==='period'?'all':c.id==='sort'?'new':''});facetIds.forEach(syncFacet);closeFacets()}
  function reset() {window.NCA?.reset();favoritesOnly=false;clearFilters();render()}

  $('show-latest')?.addEventListener('click',()=>turnPage(1));
  $('atlas-home')?.addEventListener('click',event=>{
    if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    event.preventDefault();
    reset();
    $('nav-favorites')?.setAttribute?.('aria-pressed','false');
    if(typeof location!=='undefined'&&/^https?:$/.test(location.protocol)){
      const url=new URL(location.href);
      url.searchParams.delete('page');
      url.searchParams.delete('favorites');
      url.hash='';
      try{history.replaceState(history.state,'',url)}catch{}
    }
    window.scrollTo?.({top:0,behavior:'instant'});
  });
  controls.forEach(c=>c.addEventListener(c.id==='query'?'input':'change',()=>render()));
  $('reset').addEventListener('click',reset);$('empty-reset').addEventListener('click',reset);

  candidates=candidates.filter(p=>!curated.some(c=>c.pmid===p.pmid)&&!(rules.isReviewed(p.pmid)||window.REVIEW_EXCLUDED_IDS?.has(p.pmid)));
  candidates.push(...provisional);
  const daily=window.DAILY_UPDATE_REPORT;
  document.addEventListener?.('click',event=>{

    const save=event.target.closest?.('[data-save-pmid]');
    if(save){const id=save.dataset.savePmid;favorites.has(id)?favorites.delete(id):favorites.add(id);window.ATLAS_FAVORITES=favorites;window.saveAtlasFavorites?.();
      if(favoritesOnly)render(page);
      else {
        save.setAttribute('aria-pressed',String(favorites.has(id)));
        save.firstChild.nodeValue=window.atlasEnglish?.()?(favorites.has(id)?'Saved':'Save'):(favorites.has(id)?'已收藏':'收藏');
      }}
    if(event.target.closest?.('#nav-search')){event.preventDefault();favoritesOnly=false;render();$('query').scrollIntoView({block:'center',behavior:'smooth'});$('query').focus({preventScroll:true});}
    if(event.target.closest?.('#nav-favorites')){event.preventDefault();window.NCA?.reset();favoritesOnly=!favoritesOnly;clearFilters();render();event.target.closest('#nav-favorites').setAttribute('aria-pressed',String(favoritesOnly));$('paper-list').scrollIntoView({block:'start',behavior:'smooth'});}
  });
  window.addEventListener?.('atlas-language',async()=>{
    const open=Array.from($('paper-list').querySelectorAll('details[open]'),d=>[d.closest('article').querySelector('[data-save-pmid]').dataset.savePmid,d.className]);
    facetIds.forEach(syncFacet);
    if(store){if(!await render(page))return}else render(page);
    for(const [id,cls] of open){
      const card=$('paper-list').querySelector('[data-save-pmid="'+id+'"]')?.closest('article');
      const details=card&&Array.from(card.querySelectorAll('details')).find(d=>d.className===cls);
      if(details)details.open=true;
    }
  });
  if(document.documentElement){
    const media=window.matchMedia('(max-width:810px)');
    const filters=$('filters'), opener=$('open-filters'), results=$('explore-title');
    function goToResults(){
      results.setAttribute('tabindex','-1');
      results.focus({preventScroll:true});
      $('explore').scrollIntoView({block:'start'});
    }
    $('search-form').addEventListener('submit',event=>{event.preventDefault();goToResults()});
    function drawer(open){
      const wasOpen=filters.classList.contains('visible');
      filters.classList.toggle('visible',open);
      opener.setAttribute('aria-expanded',String(open));
      $('filter-shade').hidden=!open;
      document.body.classList.toggle('drawer-open',open);
      for(const el of document.querySelectorAll('.topbar,.masthead,.results,#pagination,.footer,[data-page-jump]'))el.inert=open;
      if(open){
        filters.setAttribute('role','dialog');filters.setAttribute('aria-modal','true');
        $('close-filters').focus();
      }else{
        filters.removeAttribute('role');filters.removeAttribute('aria-modal');
        if(wasOpen&&media.matches)opener.focus({preventScroll:true});
      }
    }
    opener.onclick=()=>drawer(true);
    $('filter-shade').onclick=$('close-filters').onclick=()=>drawer(false);
    $('apply-filters').onclick=()=>{drawer(false);goToResults()};

    filters.addEventListener('keydown',event=>{if(event.key==='Escape'&&media.matches)drawer(false)});
    media.addEventListener('change',()=>drawer(false));
    function view(grid){
      $('paper-list').classList.toggle('grid-view',grid);
      $('grid-view').setAttribute('aria-pressed',String(grid));
      $('list-view').setAttribute('aria-pressed',String(!grid));

    }
    $('grid-view').onclick=()=>view(true);
    $('list-view').onclick=()=>view(false);

  }
  if(window.ATLAS_EXPORT){
    window.ATLAS_EXPORT({papers:[...curated,...candidates],pageSize,facets,journalTier,journalTiers,card,searchText});
    return;
  }
  if(store)store.onRefresh=()=>{window.NCA?.invalidate();fillFilters(true)};
  fillFilters();
  window.NCA?.restore(facetIds,syncFacet);
  render(initialPage);

})();
