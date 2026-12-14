// Shared, conservative metadata screening. Candidate status never implies full-text review.
window.PUBMED_RULES = (() => {
  const topics = [
    ['导航与空间编码', /navigat|spatial|place cell|grid cell|head.direction/i],
    ['记忆与睡眠', /memory|sleep|ripple|consolidation|engram/i],
    ['决策与奖赏', /decision|reward|reinforcement|choice|value.based/i],
    ['情绪与社会', /fear|social|anxiety|stress|depress|emotion/i],
    ['稳态与动机', /feeding|hunger|thirst|homeosta|motivation|appetite/i],
    ['感觉与运动', /sensory|motor|visual|auditory|olfact|touch|locomot|movement|pain/i],
    ['结构与计算', /connectom|wiring|comput|model|circuit/i]
  ];
  const evidence = [
    ['记录', /record(?:ed|ing|ings)|electrophysiol|calcium imaging|photometry|neuropixels|two.photon|spik(?:e|ing)/i],
    ['干预', /optogenetic|chemogenetic|silenc|inactivat|ablat|perturb|knockout|stimulation/i],
    ['连线', /tracing|connectom|electron microscopy|synaptic connect|monosynaptic|retrograde|anterograde/i],
    ['模型', /computational model|network model|biophysical model|simulation|attractor model/i]
  ];
  const regions = [['海马',/hippocamp|\bCA[123]\b|dentate|subicul/i],['前额叶',/prefrontal|orbitofrontal/i],['丘脑',/thalam|reuniens/i],['杏仁核',/amygdal/i],['内嗅皮层',/entorhinal/i],['下丘脑',/hypothalam/i],['纹状体',/striat|accumbens/i],['皮层',/cortex|cortical/i],['小脑',/cerebell/i],['脑干',/brainstem|raphe/i],['中央复合体',/central complex/i]];
  const methods = [['钙成像',/calcium imaging|two.photon/i],['光纤记录',/photometry/i],['电生理',/electrophysiol|neuropixels|recording|spik(?:e|ing)/i],['光遗传学',/optogenetic/i],['化学遗传学',/chemogenetic/i],['环路示踪',/tracing|retrograde|anterograde/i],['连接组',/connectom|electron microscopy/i],['计算建模',/computational model|network model|simulation/i]];
  const behaviors = [['空间导航',/navigat|spatial/i],['记忆',/memory|engram/i],['睡眠',/sleep/i],['决策',/decision|choice/i],['奖赏',/reward/i],['社会行为',/social/i],['恐惧',/fear/i],['摄食',/feeding|appetite/i],['运动',/locomot|movement/i]];
  const plain = s => String(s || '').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
  const reviewed = new Set(["39632090", "39632091", "39688302", "39689061", "39692597", "39693341", "39693408", "39694033", "39695278", "39695833", "39696423", "39700116", "39701305", "39702668", "39704728", "39705066", "39706173", "39711648", "39713923", "39714485", "39716224", "39716869", "39719703", "39721025", "39724942", "39729407", "39730615", "39737978", "39739791", "39740693", "39746567", "39758319", "39768683", "39791726", "39831141", "39839965", "40170996", "40800483", "41410730", "41410764", "41411344", "41413201", "41417182", "41417730", "41419678", "41421606", "41422043", "41423699", "41424252", "41427473", "41427690", "41428485", "41428878", "41429293", "41429841", "41432054", "41432370", "41433019", "41436468", "41436554", "41436585", "41436626", "41436700", "41437114", "41439747", "41443375", "41444415", "41447526", "41453123", "41453863", "41454087", "41454132", "41454133", "41455075", "41459640", "41460883", "41460929", "41461641", "41461905", "41462022", "41467597", "41468883", "41478467", "41482270", "41496389", "41506130", "41516103", "41521984", "41552279", "41561384", "41633810", "42065110", "42339206", "42532843", "42601215", "42665536", "42669874", "42674867", "42676057", "42678916", "42679807", "42679881", "42680757", "42680907", "42683605", "42684829", "42685078", "42685137", "42685193", "42685204", "42685898", "42685902", "42686902", "42689157", "42691995", "42691996", "42691997", "42692021", "42692308", "42695443", "42696589", "42697731", "42697880", "42698270", "42700599", "42700720", "42703558", "42706685", "42710367", "42710528", "42711934", "42712917", "42715242", "42715320", "42716337", "42721124", "42721904", "42721970", "42722313", "42722686", "42723213", "42723563", "42726852", "42726869", "42727474", "42730856", "42732882", "42735793", "42736026", "42740373", "42740407", "42743376", "42745965", "42747606", "42747886", "42750134", "42750245", "42750452", "42752087", "42756291", "42757072", "42758335", "42758538", "42758826", "42762355", "42765051", "42765387", "42765678", "42767515", "42768120", "42771501", "42773124", "42774192", "42774564"]);
  const names = (rules,text) => rules.filter(([,r])=>r.test(text)).map(([name])=>name);
  function articleUrl(value) {
    const pmid = String(value ?? '');
    return /^[1-9]\d*$/.test(pmid) ? `https://pubmed.ncbi.nlm.nih.gov/${pmid}/` : null;
  }

  function candidate(raw) {
    const title=plain(raw.title), abstract=plain(raw.abstractText), text=title+' '+abstract;
    const types=raw.pubTypeList?.pubType || [];
    const online=raw.electronicPublicationDate;
    const date=/^\d{4}-\d{2}-\d{2}$/.test(online||'')?online:raw.firstPublicationDate;
    if(reviewed.has(String(raw.pmid || raw.id || ''))||window.REVIEW_EXCLUDED_IDS?.has(String(raw.pmid||raw.id||''))||window.CIRCUIT_PAPERS?.some(p=>p.pmid===String(raw.pmid||raw.id||''))||window.CANDIDATE_SCOPE_EXCLUDED_IDS?.has(String(raw.pmid||raw.id||'')))return null;
    const pmid=String(raw.pmid || raw.id || '');
    const url=articleUrl(pmid);
    if(raw.source!=='MED' || !url || !date || date<'2020-01-01' || date>new Date().toISOString().slice(0,10))return null;
    if(types.some(t=>/review|meta.analysis|editorial|comment|letter|preprint|published erratum/i.test(t)))return null;
    if(/\b(review|meta-analysis|protocol|perspective|toolbox|software|benchmark|pipeline)\b/i.test(title))return null;
    if(/memrist|analog circuit|optimization problem|robotic|representation learning|image classification/i.test(title))return null;
    if(!/neuron|neural|hippocamp|cortical|brain|synap/i.test(text) || !/circuit|neuron(?:al)? population|ensemble|assembl|engram|population cod|projection|pathway|connectom|microcircuit/i.test(text))return null;
    if(!names(regions,text).length && !/amygdal|dopamin|GABA|glutamat|seroton|cholinergic|interneuron|pyramidal|Purkinje|spinal|retina|olfact|Drosophila|zebrafish|C\. elegans|brainstem|superior colliculus|ventral tegmental/i.test(text))return null;
    const ev=names(evidence,text); if(!ev.length || !abstract)return null;
    const ms=names(methods,text);
    return {id:pmid,pmid,title,journal:raw.journalInfo?.journal?.title || '期刊待核验',date,
      dateLabel:date===online?'ONLINE':'首次发表（online 未确认）',doi:raw.doi||'',url,source:'live',
      category:topics.find(([,r])=>r.test(title))?.[0] || topics.find(([,r])=>r.test(abstract))?.[0] || '结构与计算',
      evidence:ev,regions:names(regions,text),behaviors:names(behaviors,text),methods:ms,
      circuit:'摘要提示环路相关；具体神经元群、连接方向及功能读出待全文核验。',
      methodsText:(ms.join('、') || '待核验')+'（摘要关键词初筛）',
      finding:'待人工整理；可展开查看来源摘要。',novelty:'待阅读全文评价；纯工具论文与缺乏明确环路证据的候选将排除。',abstract};
  }
  const query = end => `SRC:MED AND FIRST_PDATE:[2020-01-01 TO ${end}] AND ("neural circuit" OR "neuronal circuit" OR microcircuit OR "neuron population" OR "neuronal ensemble" OR (projection AND neuron) OR connectome OR TITLE_ABS:circuit* OR TITLE_ABS:engram* OR TITLE_ABS:"neuronal assembly" OR TITLE_ABS:"population coding" OR ((TITLE_ABS:optogenet* OR TITLE_ABS:chemogenet* OR TITLE_ABS:photometr* OR TITLE_ABS:"two-photon" OR TITLE_ABS:Neuropixels OR TITLE_ABS:monosynaptic) AND (TITLE_ABS:neuron* OR TITLE_ABS:neural OR TITLE_ABS:brain OR TITLE_ABS:cortical OR TITLE_ABS:hippocamp*))) NOT (PUB_TYPE:Review OR PUB_TYPE:"Meta-Analysis" OR PUB_TYPE:Editorial OR PUB_TYPE:Preprint)`;
  return {isReviewed:id=>reviewed.has(String(id))||Boolean(window.CANDIDATE_SCOPE_EXCLUDED_IDS?.has(String(id))),candidate,articleUrl,query,topics:topics.map(x=>x[0]),evidence:evidence.map(x=>x[0])};
})();
