/* 2026-10-28: incremental screening and material-specific verification. */
window.REVIEW_EXCLUSIONS.push(...[
  {pmid:'42926777',title:'A CNS-targeted atovaquone nanotherapy mitigates complement activation and neuromuscular degeneration in ALS.',reason:'药物递送、补体炎症与整体神经肌肉退变为主要结果；未解析明确神经元亚群之间的具体 circuit。',decision:'excluded',reviewLevel:'abstract',reviewStatus:'abstract',verifiedOn:'2026-10-28',url:'https://pubmed.ncbi.nlm.nih.gov/42926777/',reviewSource:'https://europepmc.org/article/MED/42926777'},
  {pmid:'42927268',title:'StrokeTime: A comprehensive longitudinal scRNA-seq atlas of the ischemic mouse brain.',reason:'整合既有单细胞数据的卒中转录组图谱资源；未报告具体神经元亚群、局部微环路或跨区 circuit 的原始连接/活动结果。',decision:'excluded',reviewLevel:'abstract',reviewStatus:'abstract',verifiedOn:'2026-10-28',url:'https://pubmed.ncbi.nlm.nih.gov/42927268/',reviewSource:'https://europepmc.org/article/MED/42927268'},
  {pmid:'42927082',title:'A bioinformatic approach to investigate placental and fetal gene expression during diabetic stress in pregnancy.',reason:'公共微阵列数据的胎盘和胎儿组织表达分析；轴突导向通路富集不等于具体 neural circuit 证据。',decision:'excluded',reviewLevel:'abstract',reviewStatus:'abstract',verifiedOn:'2026-10-28',url:'https://pubmed.ncbi.nlm.nih.gov/42927082/',reviewSource:'https://europepmc.org/article/MED/42927082'},
  {pmid:'42927174',title:'Sex-dependent cross-resilience to social defeat and learned helplessness: The role of BDNF-ERK signaling and norepinephrine.',reason:'行为与多个脑区的分子信号比较为主；未解析命名投射或局部神经元连接，不能仅凭涉及VTA、NAc与amygdala纳入。',decision:'excluded',reviewLevel:'abstract',reviewStatus:'abstract',verifiedOn:'2026-10-28',url:'https://pubmed.ncbi.nlm.nih.gov/42927174/',reviewSource:'https://europepmc.org/article/MED/42927174'}
]);
window.REVIEW_EXCLUDED_IDS=new Set(window.REVIEW_EXCLUSIONS.map(p=>p.pmid));

const d28=window.CIRCUIT_PAPERS.find(p=>p.pmid==='42926843');
if(d28){
  Object.assign(d28,{
    species:['Little skate (Leucoraja erinacea)','Chicken (Gallus gallus)'],
    behaviors:[],
    methods:['Genetic and molecular methods','Histology and structural imaging','Neuroanatomical tract-tracing techniques'],
    circuit:'Little skate DRG sensory afferents → molecularly layered dorsal spinal cord; peripheral fin targets → DRG identity and central projection pattern.',
    finding:'Little skate embryos showed molecularly layered dorsal spinal cord populations and dorsally restricted VGLUT1-positive DRG afferents. DRG identities used divergent ntrk/transcription-factor combinations. Fin ablation altered sensory-neuron identity and central projection patterns; chick limb-bud ablation served as a comparative developmental preparation.',
    novelty:'Separates conservation of somatosensory circuit architecture from conservation of its molecular specification program. The study is developmental and anatomical: cell-type homologies rely on markers and position, not direct modality-specific physiology or behavior; embryonic sampling may miss adult diversity; fin ablation perturbs multiple target-derived signals.',
    methodsText:'Little skate and chick embryonic target ablation; bulk RNA-seq; snRNA-seq/PIP-seq; Xenium spatial transcriptomics; HCR RNA-FISH; immunohistochemistry; VGLUT1 afferent labeling and histological projection analysis.',
    reviewLevel:'full',reviewStatus:'full',verifiedOn:'2026-10-28',
    reviewNote:'已实际阅读正式PMC正文全部Results、Discussion、Limitations、STAR Methods及图1–7图注。正文报告22,274个质控后细胞核，bulk RNA-seq为3个生物学重复；物种包括little skate及用于比较的chick。未进行直接电生理、活动成像或行为测定，功能同源与感觉模态仍需验证。5份补充材料仅确认清单，尚未全部实际阅读。',
    mainTextVerification:{status:'targeted_reviewed',checkedOn:'2026-10-28',source:'https://www.ebi.ac.uk/europepmc/webservices/rest/PMC13694853/fullTextXML',scope:'Read all Results, Discussion, Limitations, STAR Methods, and figure legends 1–7; no independent reanalysis of deposited sequencing data.'},
    supplementVerification:{status:'pending',checkedOn:'2026-10-28',note:'已确认Document S1（Figures S1–S12）及Tables S1–S4共5份附件；尚未逐份完整阅读，不能升级为reviewed。',files:[
      {name:'Document S1 · Figures S1–S12',url:'https://pmc.ncbi.nlm.nih.gov/articles/instance/13694853/bin/mmc1.pdf',status:'pending'},
      {name:'Table S1 · Xenium panel genes',url:'https://pmc.ncbi.nlm.nih.gov/articles/instance/13694853/bin/mmc2.xlsx',status:'pending'},
      {name:'Table S2 · Xenium panel results',url:'https://pmc.ncbi.nlm.nih.gov/articles/instance/13694853/bin/mmc3.xlsx',status:'pending'},
      {name:'Table S3 · transcription-factor expression',url:'https://pmc.ncbi.nlm.nih.gov/articles/instance/13694853/bin/mmc4.xlsx',status:'pending'},
      {name:'Table S4 · SC and DRG snRNA-seq analyses',url:'https://pmc.ncbi.nlm.nih.gov/articles/instance/13694853/bin/mmc5.xlsx',status:'pending'}
    ]}
  });
  d28.reviewSources=d28.reviewSources||[];
  d28.reviewSources.push({label:'本轮实际阅读的正式发表正文 · Europe PMC',url:d28.mainTextVerification.source});
}
window.DAILY_UPDATE_REPORT={checkedOn:'2026-10-28',searchThrough:'2026-10-28',retrievedHits:8,previouslyProcessed:4,screenedNew:4,newIncluded:0,newExcluded:4,bodyCompleted:1,supplementCompleted:0,formalBodyPending:180,candidateBodyPending:1,formalSupplementIncomplete:435,candidateSupplementIncomplete:12,historicalInventoryFullyScreened:false,scope:'Incremental Europe PMC/PubMed window screened record by record; historical and peripheral inventories remain incomplete.'};
