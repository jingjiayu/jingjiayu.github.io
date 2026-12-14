/* Material-specific continuation. This run did not perform a new literature search. */
(() => {
  const date='2026-10-29';
  const get=id=>window.CIRCUIT_PAPERS.find(p=>p.pmid===id);
  const addSource=(p,label,url)=>{p.reviewSources=p.reviewSources||[];if(!p.reviewSources.some(s=>s.url===url&&s.label===label))p.reviewSources.push({label,url});};
  const beetle=get('42945321');
  if(beetle){
    Object.assign(beetle,{
      reviewStatus:'full',reviewLevel:'full',verifiedOn:date,
      finding:'赤拟谷盗成年脑中按胞体位置及主要投射划分出9簇Tc-foxQ2II阳性神经元。重建以1个脑为主、另5个脑确认；20个23°C培养脑的Brainbow标记共79个细胞或小群体，除LC3外均有稀疏标记支持。各簇含ChAT/谷氨酸标志阳性细胞，部分含TH/TBH阳性细胞；不等于簇内每个神经元均共表达这些递质。',
      novelty:'将foxQ2II研究从胚胎前端模式形成延伸至成年神经元群的投射组织。成年EGFP与FoxQ2并非完全重叠；永久Brainbow标记可反映既往发育期表达。STED和稀疏标记仍不足以确认单个神经元同时连接蘑菇体与中央复合体，物种间同源对应仍属推定。未直接测量递质释放、神经活动或行为功能。',
      reviewNote:'本轮实际阅读eLife正式版本的全部Results、Discussion、Materials and methods及主图1–12图注。正文中25.8%（全脑、排除视叶）与各簇内60–90%的TH/FoxQ2重叠比例分母不同，不混用；引言仍有约71.2%的表述，与结果口径不一致，未据此确定全脑比例。补充图18幅的图注已读，Appendix 1仅检查构建说明；尚未逐幅检查所有原图或校验构建序列，附件保留部分核验。',
      mainTextVerification:{status:'targeted_reviewed',checkedOn:date,source:'https://elifesciences.org/articles/111703',scope:'Read all formal Results, Discussion, Materials and methods and main figure legends 1–12; targeted claim verification, not independent image-stack reanalysis.'},
      supplementVerification:{status:'partial_reviewed',checkedOn:date,note:'已读18幅补充图的全部图注及Appendix 1构建说明；全部补充原图、序列与关联图像栈尚未逐项核验。',files:[
        {name:'Figure supplements · 18 figures',url:'https://elifesciences.org/articles/111703/figures',status:'partial_reviewed',note:'All captions read; not all original panels visually examined.'},
        {name:'Appendix 1 · Brainbow construct map and sequence',url:'https://elifesciences.org/articles/111703#appendix-1',status:'partial_reviewed',note:'Construct description checked; complete sequence not independently validated.'},
        {name:'Original image stacks · GRO.data',url:'https://doi.org/10.25625/FWBHWP',status:'pending'},
        {name:'Associated stack movies · Figshare',url:'https://doi.org/10.6084/m9.figshare.30531422',status:'pending'}
      ]}
    });
    addSource(beetle,'本轮实际阅读全文 · eLife正式版本',beetle.mainTextVerification.source);
    addSource(beetle,'补充图及图注 · eLife', 'https://elifesciences.org/articles/111703/figures');
  }
  const pd=get('42117428');
  if(pd){
    Object.assign(pd,{
      reviewStatus:'full',reviewLevel:'full',verifiedOn:date,
      circuit:'Basal forebrain Ch4 cholinergic projection pathways → insular, limbic, frontal and cingulate targets; periventricular white-matter lesions overlap atlas-defined pathways.',
      circuitZh:'基底前脑Ch4胆碱能投射通路指向岛叶、边缘系统、额叶与扣带靶区；脑室周白质病灶与图谱定义的通路重叠。',
      methods:['MRI and functional neuroimaging','Behavioral assays','Computational modeling and analysis'],
      methodsText:'127名无痴呆PD患者的T1/FLAIR MRI、18F-FEOBV PET、CHIPS/JHU图谱病灶重叠、五认知域测验、Holm/FWE校正、5000次bootstrap中介分析与ROBMED敏感性分析。',
      finding:'127名PD患者中，脑室周病灶较深部病灶更常累及多数CHIPS通路，并与岛叶—边缘—额叶—扣带18F-FEOBV信号降低及认知表现相关。控制脑室周负荷后，深部病灶与PET的显著簇消失。末梢PET信号的中介结果较稳定；基底前脑体积对整体认知及注意的中介作用未获ROBMED确认。',
      novelty:'联合分子PET、MRI病灶定位与神经心理测验研究递质相关长程通路。横断面中介不能确立病灶→逆行退变→认知损害的因果/时间顺序；CHIPS和基底前脑体积均包含非胆碱能成分。两种PET扫描仪、便利样本及无痴呆范围限制泛化；未完整核对附件中的扫描仪敏感性结果。',
      reviewNote:'已实际阅读正式PMC全文的全部Methods、Results、Discussion、Conclusions、主图1–4图注与表1–4。127名患者（29女/98男），53名MCI；各认知域样本数121–127，不能一律写成n=127。另读UCL公开的配套科学评论正文，强调CHIPS间接定位、路径非特异性及纵向因果验证需求。附件ZIP尚未完整取得并阅读，仍待核验。',
      mainTextVerification:{status:'targeted_reviewed',checkedOn:date,source:'https://www.ebi.ac.uk/europepmc/webservices/rest/PMC13626049/fullTextXML',scope:'Read all formal Methods, Results, Discussion, Conclusions, main figure legends 1–4 and Tables 1–4; no independent PET/MRI or statistical reanalysis.'},
      supplementVerification:{status:'pending',checkedOn:date,note:'正式XML列出1个Supplementary Data ZIP，正文引用补充图1–12、表1–4及扫描仪敏感性分析；包内文件尚未完整取得/阅读。',files:[{name:'Supplementary Data · awag172',url:'https://pmc.ncbi.nlm.nih.gov/articles/instance/13634650/bin/awag172_supplementary_data.zip',status:'pending'}]},
      secondarySourceVerification:{status:'read',checkedOn:date,source:'https://discovery.ucl.ac.uk/id/eprint/10230317/1/awag295.pdf',type:'Scientific commentary · accepted manuscript',scope:'Read scientific commentary body; its perspective is separate from original study evidence.'}
    });
    addSource(pd,'本轮实际阅读全文 · Europe PMC正式正文',pd.mainTextVerification.source);
    addSource(pd,'公开科学评论 · Murphy et al. / UCL作者接受稿',pd.secondarySourceVerification.source);
  }
  const candidate=window.CANDIDATE_CONTENT_SUMMARIES.find(p=>p.pmid==='42827930');
  if(candidate){
    const note='2026-10-29已逐页阅读/目视核对唯一正式补充DOCX的全部11页（补充图1–9、表1–4），包括嵌入图像、坐标/变量、参与者编号和数值表，而非仅图题。NE/DA/5-HT及x1/x2为模型输出；LMG/Pratt为14个预测量的统计贡献，不能当作神经递质的直接测量或因果效应。未独立重跑模型或复算所有回归。';
    candidate.verifiedOn=date;
    candidate.reviewNote='正文已有定向核对；9名参与者×16个视频，单胺量为模型推算，跨参与者泛化较弱。 '+note;
    candidate.novelty='结合假设性深部单胺神经元模型、EEG及心肺反馈解释情绪评分。补充图表显示参与者间拟合与贡献分布不同；高拟合/高调整R²不等于独立预测有效或真实单胺浓度已获验证。已核对正文条目陈述和所列唯一补充材料，未作独立代码复现。';
    candidate.supplementVerification={status:'reviewed',checkedOn:date,note,scope:'All 11 rendered pages of the sole listed supplementary DOCX, Figures S1–S9 and Tables S1–S4; not independent numerical reproduction.',files:[{name:'Supplementary_file_1.docx · Figures S1–S9 / Tables S1–S4',url:'https://www.ebi.ac.uk/europepmc/webservices/rest/PMC13631044/supplementaryFiles',status:'reviewed',note:'Read all 11 pages including image-based numerical tables and plots.'}]};
    addSource(candidate,'本轮完整核对的唯一补充材料 · Europe PMC',candidate.supplementVerification.files[0].url);
  }
  const model=get('42801104');
  if(model){
    // Keep source level consistent with the already explicit partial-body status.
    model.reviewStatus='partial_reviewed';model.reviewLevel='partial';
    model.supplementVerification.checkedOn=date;
    model.supplementVerification.note+=' 2026-10-29重试：PMC单文件返回21,571字节HTML验证码页，Europe PMC附件包35秒后130,555字节仍不完整；不记为成功取得或已核验。';
  }
  for(const p of [beetle,pd].filter(Boolean)){
    window.VERIFICATION_ACCESS_RECORDS.push({pmid:p.pmid,checkedOn:date,mainTextStatus:'targeted_reviewed',bodyReviewed:true,supplementsReviewed:false,source:p.mainTextVerification.source});
  }
  window.VERIFICATION_ACCESS_RECORDS.push({pmid:'42827930',checkedOn:date,mainTextStatus:'targeted_reviewed',bodyReviewed:true,supplementStatus:'reviewed',supplementsReviewed:true,scope:'All formally listed supplementary items read; no independent numerical reproduction.'});
  const cr=window.CANDIDATE_CONTENT_REPORT;
  if(cr){cr.supplementsReviewed=window.CANDIDATE_CONTENT_SUMMARIES.filter(p=>p.supplementVerification?.status==='reviewed').length;cr.supplementsPartiallyReviewed=window.CANDIDATE_CONTENT_SUMMARIES.filter(p=>p.supplementVerification?.status==='partial_reviewed').length;cr.supplementsPending=window.CANDIDATE_CONTENT_SUMMARIES.filter(p=>p.supplementVerification?.status==='pending').length;}
  window.MATERIAL_REVIEW_REPORT={checkedOn:date,bodyCompleted:['42945321','42117428'],supplementCompleted:['42827930'],supplementPartiallyReviewed:['42945321'],publicCommentaryRead:['42117428'],accessRetryIncomplete:['42801104'],formalBodyIncomplete:window.CIRCUIT_PAPERS.filter(p=>p.mainTextVerification?.status!=='targeted_reviewed').length,formalSupplementIncomplete:window.CIRCUIT_PAPERS.filter(p=>p.supplementVerification?.status!=='reviewed').length,candidateBodyIncomplete:window.CANDIDATE_CONTENT_SUMMARIES.filter(p=>p.mainTextVerification?.status!=='targeted_reviewed').length,candidateSupplementIncomplete:window.CANDIDATE_CONTENT_SUMMARIES.filter(p=>p.supplementVerification?.status!=='reviewed').length,scope:'Existing records only; no new search and no increase in literature count.'};
})();

/* Same-day continuation: original materials, not a fresh database search. */
(() => {
  const date='2026-10-29';
  const p=window.CIRCUIT_PAPERS.find(p=>p.pmid==='41789478');
  if(p){
    Object.assign(p,{
      reviewStatus:'full',reviewLevel:'full',verifiedOn:date,
      circuit:'Local excitatory neuronal populations in mosaic human dorsal cortical organoids containing DEPDC5+/− and DEPDC5−/− cells; spontaneous activity measured at organoid level.',
      circuitZh:'包含DEPDC5杂合与双等位缺失细胞的嵌合人背侧皮层类器官内局部兴奋性神经元群；自发活动在类器官水平记录。',
      methodsText:'患者及未患病兄弟来源hiPSC；CRISPR-Cas9、EGFP标记、嵌合皮层类器官；1/3/6月单细胞RNA测序与RNA velocity；64通道MEA自发放电；免疫染色、氨基酸剥夺与雷帕霉素处理。',
      finding:'DEPDC5嵌合双击模型出现持续mTOR活化、畸形样神经元和更高自发放电。73,685个细胞的单细胞分析显示，杂合与嵌合模型均提前生成上层兴奋性神经元，双击细胞另有代谢、翻译及离子通道相关变化。MEA中有活跃电极的类器官仅为对照7/23、杂合3/14、嵌合4/14；细胞数或电极数不能当作供体数。',
      novelty:'将嵌合遗传模型、细胞类型轨迹和局部群体活动结合研究皮层发育异常。仅1名患者及其兄弟对照，可靠的校正同基因背景对照未建立；少量活跃类器官及短时记录限制泛化。MEA不能定位到特定基因型或证明直接突触连接；更高放电不等同已记录到癫痫发作。',
      reviewNote:'本轮实际阅读正式PMC正文全部Materials and methods、5节Results、Discussion、主图1–7图注及表1。6月MEA每个类器官记录3分钟，至少3批；按活跃电极统计，使用Kruskal–Wallis及未校正Dunn比较。对照来自未患病兄弟而非成功校正的同基因背景系；雷帕霉素的分子/形态作用不写成已证明恢复网络放电。附件ZIP中的全部图表仍待阅读，保留pending。',
      mainTextVerification:{status:'targeted_reviewed',checkedOn:date,source:'https://www.ebi.ac.uk/europepmc/webservices/rest/PMC13634633/fullTextXML',scope:'Read all Materials and methods, five Results sections, Discussion, main figure legends 1–7 and Table 1; no raw sequencing/MEA reanalysis.'},
      supplementVerification:{status:'pending',checkedOn:date,note:'正式XML列出Supplementary Data ZIP，正文引用补充方法/结果、图1–5及表1–7；尚未完整取得并阅读包内全部材料。',files:[{name:'Supplementary Data · awag086',url:'https://www.ebi.ac.uk/europepmc/webservices/rest/PMC13634633/supplementaryFiles',status:'pending'}]}
    });
    p.reviewSources.push({label:'本轮实际阅读的正式发表正文 · Europe PMC',url:p.mainTextVerification.source});
  }
  const c=window.CANDIDATE_CONTENT_SUMMARIES.find(p=>p.pmid==='42809650');
  if(c){
    const note='本轮逐页读取并目视核对补充PDF全部8页（图S1–S7），并读取三份Excel全部非空记录，检查字段、数值范围及跨表清单：S1为272个DEG（100上调/172下调）；S2为61个基因的75条剪接类型记录；S3的61基因及剪接类型集合与S2一致。已读不等于独立重跑测序或证明数据无误。S1第三列表头写−log10(Padj)，但其数值处于3.88e−195至0.0493的概率尺度，字段含义仍需作者澄清，未擅自转换；图S3图注明示成虫脑却又使用幼虫措辞，保留该不一致。';
    c.verifiedOn=date;
    c.reviewNote='正文条目陈述已有定向核对；转录组来自全身幼虫而非分选运动神经元，不能直接归因为特定神经元的转录机制。 '+note;
    c.novelty='以遗传、行为和神经肌肉接头结构结果连接Daao1与神经肌肉完整性。补充材料支持组织限制实验、Srr敲低验证及肌肉面积控制；三份转录组清单计数可以互相对应，但存在统计列表头和图注对象表述不一致，详见核验注记。人DAO仅部分救援存活；未据此宣称完全逆转。';
    c.supplementVerification={status:'reviewed',checkedOn:date,note,scope:'All four files in the formally listed ZIP read: 8-page PDF plus all nonblank entries in Datasets S1–S3; selected cross-table reconciliation, not independent RNA-seq reanalysis.',files:[
      {name:'Supplementary PDF · Figures S1–S7 · 8 pages',status:'reviewed',url:'https://www.ebi.ac.uk/europepmc/webservices/rest/PMC13626214/supplementaryFiles'},
      {name:'Dataset S1 · 272 differentially expressed genes',status:'reviewed',url:'https://www.ebi.ac.uk/europepmc/webservices/rest/PMC13626214/supplementaryFiles'},
      {name:'Dataset S2 · 61 genes / 75 splice-type records',status:'reviewed',url:'https://www.ebi.ac.uk/europepmc/webservices/rest/PMC13626214/supplementaryFiles'},
      {name:'Dataset S3 · grouped alternative-splicing types',status:'reviewed',url:'https://www.ebi.ac.uk/europepmc/webservices/rest/PMC13626214/supplementaryFiles'}
    ]};
    c.reviewSources.push({label:'本轮完整读取的补充PDF与Datasets S1–S3',url:'https://www.ebi.ac.uk/europepmc/webservices/rest/PMC13626214/supplementaryFiles'});
  }
  const excluded=window.REVIEW_EXCLUSIONS.find(p=>p.pmid==='42733165');
  if(excluded){
    Object.assign(excluded,{reviewStatus:'full',reviewLevel:'full',verifiedOn:date,reviewSource:'https://www.ebi.ac.uk/europepmc/webservices/rest/PMC13650806/fullTextXML',reason:'阅读全文Results and Discussion、Methods、Conclusion及图1–11图注后维持排除：主结果为抗污电极涂层与感测性能。脑区活动/运动及多巴胺示例明确为proof-of-concept，含单动物23小时与单动物机械表面探索；未系统检验具体circuit的连接或功能机制，不将这些演示升格为独立环路研究。'});
  }
  window.VERIFICATION_ACCESS_RECORDS.push({pmid:'41789478',checkedOn:date,mainTextStatus:'targeted_reviewed',bodyReviewed:true,supplementsReviewed:false,source:p?.mainTextVerification.source},{pmid:'42809650',checkedOn:date,mainTextStatus:'targeted_reviewed',bodyReviewed:true,supplementStatus:'reviewed',supplementsReviewed:true},{pmid:'42733165',checkedOn:date,mainTextStatus:'scope_excluded_after_full_text',bodyReviewed:true,supplementsReviewed:false});
  const cr=window.CANDIDATE_CONTENT_REPORT;
  if(cr){cr.supplementsReviewed=window.CANDIDATE_CONTENT_SUMMARIES.filter(p=>p.supplementVerification?.status==='reviewed').length;cr.supplementsPartiallyReviewed=window.CANDIDATE_CONTENT_SUMMARIES.filter(p=>p.supplementVerification?.status==='partial_reviewed').length;cr.supplementsPending=window.CANDIDATE_CONTENT_SUMMARIES.filter(p=>p.supplementVerification?.status==='pending').length;}
  window.MATERIAL_REVIEW_HISTORY=[window.MATERIAL_REVIEW_REPORT];
  window.MATERIAL_REVIEW_REPORT={checkedOn:date,bodyCompleted:['41789478'],supplementCompleted:['42809650'],supplementPartiallyReviewed:[],publicCommentaryRead:[],exclusionBodyRechecked:['42733165'],formalBodyIncomplete:window.CIRCUIT_PAPERS.filter(p=>p.mainTextVerification?.status!=='targeted_reviewed').length,formalSupplementIncomplete:window.CIRCUIT_PAPERS.filter(p=>p.supplementVerification?.status!=='reviewed').length,candidateBodyIncomplete:window.CANDIDATE_CONTENT_SUMMARIES.filter(p=>p.mainTextVerification?.status!=='targeted_reviewed').length,candidateSupplementIncomplete:window.CANDIDATE_CONTENT_SUMMARIES.filter(p=>p.supplementVerification?.status!=='reviewed').length,scope:'Existing material queue only; no fresh database search. Excluded technology-paper body review is not counted as a newly completed formal-index body.'};
})();
