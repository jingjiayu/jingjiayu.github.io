/* Targeted two-paper follow-up, not a completed daily search. */
(() => {
const url='https://link.springer.com/article/10.1007/s00429-026-03218-1';
const p={id:'42955404',pmid:'42955404',doi:'10.1007/s00429-026-03218-1',title:'Projections from medial prefrontal cortex and hippocampus to midline thalamus and perirhinal cortex: a double retrograde tracing study in rats.',titleZh:'内侧前额叶皮层和海马至中线丘脑及嗅周皮层的投射：大鼠双逆行示踪研究',journal:'Brain Structure and Function',date:'2026-10-29',dateLabel:'ONLINE',source:'curated',url:'https://pubmed.ncbi.nlm.nih.gov/42955404/',category:'Structure and computation',evidence:['连线'],regions:['Prefrontal cortex (PFC)','Hippocampal formation','Thalamus','Entorhinal & parahippocampal regions'],subregions:['PL','IL','dCA1','vCA1','dSub','vSub','pPVT','periRE','PRC'],species:['Rat (Rattus norvegicus)'],behaviors:[],methods:['Neuroanatomical tract-tracing techniques','Histology and structural imaging'],circuit:'PL/IL and CA1/subiculum projections to pPVT, periRE and perirhinal cortex.',circuitZh:'PL/IL及CA1/下托至pPVT、periRE和嗅周皮层的投射',methodsText:'雄性Long-Evans大鼠双CTB逆行示踪；55只中最终每实验5只，10–14天后取材。35 μm切片、选定层面人工计数及重复测量方差分析。物种按正文确认，不沿用MeSH品系标签。',finding:'PL/IL深层偏向丘脑投射；vCA1和dSub至PRC同侧投射较强，dSub偏向periRE；双靶侧支细胞稀少。PL→pPVT的侧化在两实验间不一致，不能笼统概括为全部同侧优势。',novelty:'比较丘脑与皮层中继的输出分离。每实验仅5只；示踪覆盖和溢出、无DAPI及局部采样限制解释。解剖连线不证明突触效力、信息流或记忆行为因果。',reviewStatus:'full',reviewLevel:'full',verifiedOn:'2026-11-01',reviewSource:url,reviewSources:[{label:'实际阅读的正式全文及图1–15图注',url},{label:'PubMed索引',url:'https://pubmed.ncbi.nlm.nih.gov/42955404/'}],reviewNote:'实际读完正式网页Introduction、Materials and methods、全部Results、Discussion及图1–15图注。未独立复算统计或核验全部原始图像；图11图注部分PRC措辞与实验2的periRE不一致，保留源文疑点。正文未测量行为。',mainTextVerification:{status:'targeted_reviewed',checkedOn:'2026-11-01',source:url,scope:'Read all scientific body sections and main figure legends 1–15; no raw image reanalysis.'},supplementVerification:{status:'pending',checkedOn:'2026-11-01',note:'期刊页面未发现独立补充附件，Europe PMC hasSuppl=N；未据此宣称全部材料核验完成。',files:[]}};
if(!window.CIRCUIT_PAPERS.some(x=>x.pmid===p.pmid||x.doi===p.doi))window.CIRCUIT_PAPERS.push(p);
window.TARGETED_NOVEMBER_REVIEW={checkedOn:'2026-11-01',added:['42955404'],bodyCompleted:['42955404'],supplementCompleted:[],awaitingPubMed:[{doi:'10.1038/s42003-026-11274-w',mainText:'reviewed_article_in_press',supplements:'pending'}]};
// Persist the two complete readings from the preceding continuation.
const completed=[
 ['31919423','https://www.nature.com/articles/s41467-019-13956-y',
 '大鼠急性脑灌注压力挑战；脑血流MRI、组织氧、血压心率及肾交感活动同步评估；皮层双光子和脑干光学记录；局部细胞信号干预与清醒遥测对照。',
 '降低脑灌注引起星形胶质钙响应及交感、血压和心率代偿。局部信号阻断可消除代偿，而清醒基线指标未明显下降。皮层504个区域中408个响应，来自7只动物，不能当作504个独立动物样本。',
 '提出胶质参与脑灌注反馈调节。主要挑战在麻醉动物中完成；脑干光学信号为群体读出，不能逐细胞归属。机械感受的分子基础未直接确立，皮层钙响应先于血管扩张不等于已证明因果。',
 '全部Introduction、Results、Discussion、Methods及主图1–4图注；未独立复算原始数据。补充PDF、报告及数据表仅确认入口，尚未逐份读完。'],
 ['33293550','https://www.nature.com/articles/s41467-020-20160-w',
 '雌雄小鼠；通路定位、脑片电记录、光学活动记录及选择性活动干预；血糖时间序列、丙酮酸/葡萄糖耐量、表达分析和循环指标测量。',
 '激活ARC POMC至DMV相关通路提高血糖；抑制肝相关胆碱能输出也提高血糖。受体阻断、局部表达降低及通路中断实验支持该联系。低血糖后的群体活动增加与候选反调节机制一致。',
 '将明确中枢细胞群与外周代谢读出联系起来。血糖和耐量试验并非直接代谢通量测量，不能排除摄取减少或糖原分解；群体活动记录并非仅来自肝相关亚群，通路必要性与生理状态推广仍需谨慎。',
 '全部Introduction、Results、Discussion、Methods及主图1–6图注。已区分血糖、耐量及表达证据与直接通量；全部补充材料与原始数据未逐份读完。']
];
completed.push(['37968118','https://www.jneurosci.org/content/44/1/e1657232023',
 '15只猫（9雄、6雌）的脑干细胞内电记录、刺激响应与记录点组织学定位；结合潜伏期和逆向响应区分连接方向。部分动物数据与既往论文共用。',
 '105个INC抑制性前运动细胞及15个FFH兴奋性细胞支持垂直眼动通路的组织。INC抑制性细胞向OPN区域投射并抑制OPN，OPN反向抑制INC及FFH；水平与垂直通路可汇聚到OPN。',
 '把垂直眼动与注视联系到双重抑制反馈框架。动物处于麻醉状态、未发生实际眼动，细胞类别依据连接特征推定；刺激可影响经过纤维，潜伏期支持不等于逐对直接解剖证明。小样本关键验证和重复使用动物需与细胞数区分。',
 '已读正式期刊全部Introduction、Materials and Methods、Results、Discussion及图1–12图注。未核验全部原始轨迹或独立复算统计；附件完成状态不升级。']);
for(const [id,url,methodsText,finding,novelty,scope] of completed){
 const p=window.CIRCUIT_PAPERS.find(x=>x.pmid===id);if(!p)continue;
 Object.assign(p,{methodsText,finding,novelty,reviewStatus:'full',reviewLevel:'full',verifiedOn:'2026-11-01',reviewSource:url,mainTextVerification:{status:'targeted_reviewed',checkedOn:'2026-11-01',source:url,scope},reviewNote:'已实际阅读正式期刊科学正文与主图图注；本次保存此前未发布的完整阅读结果。'+scope});
 p.reviewSources=p.reviewSources||[];p.reviewSources.push({label:'已读正式期刊正文',url});
}
window.BODY_QUEUE_REVIEW={checkedOn:'2026-11-01',bodyCompleted:completed.map(x=>x[0]),supplementCompleted:[]};
})();

/* Priority reading continuation: seven actual scientific-body readings.
   Access detection alone never changes a verification state. */
(() => {
const rows=[
 {pmid:'37591738',url:'https://www.jneurosci.org/content/43/37/6384',
  circuit:'Hierarchically nested Drosophila mushroom-body, fan-shaped-body and visual-input subnetworks, including PFG–hΔK and MC61–TuBu motifs.',
  circuitZh:'果蝇蘑菇体、扇形体和视觉输入的层级嵌套子网络，包括PFG–hΔK及MC61–TuBu连接模体',
  methodsText:'重分析雌性果蝇幼虫蘑菇体365个神经元，以及成年雌性Hemibrain v1.1的21,733个节点、2,872,500条无向加权边。用RenEEL近似最大化广义模块度密度，改变分辨率参数，并结合细胞类型熵、完整度和连接扰动检查结构。',
  finding:'粗尺度恢复8个成年脑模块；细化后显现扇形体层状结构及PFG–hΔK近似二部网络、MC61汇聚到TuBu的空间铺排。层级并非严格嵌套，部分细胞随分辨率跨模块重组。',
  novelty:'在突触级连接组中自动识别跨尺度微环路候选。最初聚类合并双向连接，丢失方向信息；数据来自局部重建，边缘截断、系统性识别误差及非突触作用未充分涵盖。结构模块与既有功能对应仅生成假说，未新做行为或生理因果验证。',
  scope:'已读全部Introduction、Materials and Methods、Results、Discussion及主图1–14图注；核对无向化、数据规模、分辨率与重建误差边界。未重跑算法或逐份核验代码/关联补充资料。'},
 {pmid:'42946699',url:'https://www.nature.com/articles/s41398-026-04312-y',
  circuit:'A four-population cortical canonical microcircuit (superficial/deep pyramidal, spiny stellate and inhibitory cells) embedded in task-specific six-region networks.',
  circuitZh:'浅层/深层锥体、棘状星形和抑制性细胞构成的四群体皮层微环路，嵌入任务特异的六脑区网络',
  methodsText:'在人类健康参与者EEG上建立动态因果模型：配对点击266人、被动oddball 241人、主动oddball 237人；以四细胞群体卷积模型和跨区共享的兴奋/抑制自连接参数拟合平均反应，另用100人进行参数恢复检验，数值模拟ERP变化。',
  finding:'三任务总体拟合相关约0.95、0.89和0.84。降低模型中锥体细胞兴奋性可重现多个已报道ERP减弱现象；兴奋参数恢复优秀，而抑制参数仅一般。后者并非同等可靠的生物标志物。',
  novelty:'把E/I平衡与预测编码放入同一四群体框架。E/I定义为模型输出放电率之比，不是直接测量突触电流；参数可能混合局部抑制、受体及突触数量效应。病理差异主要为模拟而非新患者实证；跨区相等约束、重测可靠性及药理/细胞层验证仍待完成。正文对配对点击P2所用Cz/Pz表述不一致，保留疑点，不自行纠正。',
  scope:'已读全部Introduction、Methods（含方程、先验、任务及恢复分析）、Results、Discussion及主图1–4图注；未独立推导/重跑模型，未逐份阅读补充文件及代码。'},
 {pmid:'37507228',url:'https://www.jneurosci.org/content/43/34/6046',
  circuit:'Right VLPFC → right VMPFC → right amygdala/left insula effective-connectivity network during cognitive reappraisal.',
  circuitZh:'认知重评期间右VLPFC→右VMPFC→右杏仁核/左岛叶的有效连接网络',
  methodsText:'招募120名健康大学生，排除3人后117人（主动组59、顶点对照58）；离线rTMS后完成社会排斥图片重评/非重评fMRI，记录负性情绪及30分钟后图片评价。比较24个动态因果模型，并进行ROI、全脑和脑—行为相关分析。',
  finding:'主动组只在重评条件下报告较低负性情绪，并出现更强VLPFC/VMPFC及较弱杏仁核/岛叶反应。候选模型中，经VMPFC的间接调节模型族优于直接模型族；最佳单模型的超越概率仅0.571/0.432，不能把模型族优势等同于单模型确定。',
  novelty:'将非侵入干预与网络模型结合，支持重评相关的前额叶调节。干预直接针对VLPFC，并未分别验证VMPFC必要性或每条连接；有效连接的正负不等于直接兴奋/抑制性突触。健康大学生、四节点模型和不同刺激位置的对照限制推广；组间脑—行为相关系数差异不显著，不能据一组显著、另一组不显著声称相关增强。',
  scope:'已读全部Introduction、Materials and Methods、Results、Discussion及图1–7图注；核对样本排除、任务、ROI与模型族/单模型区别。表格原始数值和全部关联材料未独立复算，附件状态不升级。'},
 {pmid:'38857169',url:'https://elifesciences.org/articles/91532',
  circuit:'C. elegans neuronal gap-junction networks and mouse retinal bipolar-cell–retinal-ganglion-cell connectivity proxies inferred from transcriptomic features.',
  circuitZh:'由转录组特征关联的线虫神经元缝隙连接网络，以及小鼠视网膜双极细胞—神经节细胞连接代理指标',
  methodsText:'对既有线虫184个神经元、18个innexin基因和5,592对物理接触关系建立双线性模型；小鼠视网膜整合单细胞转录组与EyeWire形态分层，按细胞类型对齐、PCA降维、五折交叉验证及正则化优化。小鼠目标连接量是IPL分层曲线余弦相似度，而非逐突触计数。',
  finding:'线虫重建ROC-AUC为0.6435，既有SCM为0.6428，提升很小。小鼠全数据拟合连接代理矩阵的相关为0.83，两个潜变量对应中心/边缘与ON/OFF分层；10项未知类型伙伴预测中8项与既有功能描述相容，并非8项已被直接连线实验验证。',
  novelty:'把细胞前后端表达映射到可解释的共享潜空间，提出候选连接与关联基因。跨来源细胞类型匹配、分层相似度代理、线性模型和遗漏连接限制结论；0.83为最终重拟合一致性，不能当作独立测试集精度。基因权重与GO富集不证明基因决定连接，深度双塔结构只是未来建议而非已完成结果。',
  scope:'已读全部Introduction/Background、Results、Discussion/Future directions、Materials and methods及主图1–8图注和正文算法说明；不宣称已独立验证公式梯度或重跑代码。关联图补、5份补充文件与全部数据未逐份读完。'},
 {pmid:'40986366',url:'https://elifesciences.org/articles/103660',
  circuit:'Dorsolateral prefrontal population dynamics compared with trained recurrent inhibitory networks during probabilistic reversal learning.',
  circuitZh:'概率反转学习中的背外侧前额叶群体动力学，与受训递归抑制网络比较',
  methodsText:'重分析两只猴8个记录时段的双侧dlPFC群体电记录，每时段573–1,023个神经元；比较40个成功训练的连续时间RNN。模型仅有递归抑制连接及外部兴奋驱动，以贝叶斯观察者输出作监督目标；采用任务定向降维、奖励积分模型、收缩因子、SVR及模型空间干预。',
  finding:'反转概率相关活动在试次初始阶段相对稳定，随后沿可分离的动态轨迹演变。初态能预测后续轨迹；RNN中沿反转概率轴的扰动可提前或延后选择反转。猴的残差相关仅与此机制相容，并未实施同样的神经扰动。',
  novelty:'提出稳定初态与非平稳轨迹结合的跨试次证据积累框架。两个动物不等于大量独立动物样本；RNN受贝叶斯目标监督、仅含抑制细胞，且训练/测试试次数与猴不同。初态点吸引子证据不能证明整条线吸引子；模型干预因果性不可外推为猴脑已验证的行为因果。',
  scope:'已读全部Introduction、Results、Discussion、Methods及主图1–7图注和正文公式/算法；明确数据复用、网络符号约束与实验/模拟干预边界。未重跑分析，关联补图及代码未全部核验。'},
 {pmid:'42895094',url:'https://www.cambridge.org/core/journals/psychological-medicine/article/neural-correlates-of-selfdirected-violence-a-largesample-restingstate-fmri-study-from-uk-biobank/3714775EE81B5D62FA13CA791CB4B0DE',
  circuit:'Amygdala/striatal and orbitofrontal–occipital/temporal resting-state functional-connectivity associations in UK Biobank; no directionally established pathway.',
  circuitZh:'UK Biobank中杏仁核/纹状体及眶额—枕叶/颞叶的静息态功能连接关联，未确立有方向的通路',
  methodsText:'UK Biobank横断面研究，1,070名有相关行为史的参与者（579/491两组），精神共病排除敏感性分析为1,030人。AAL90分区提取BOLD相关，4,005对连接分别建模，控制年龄、性别、BMI与运动，并报告多重比较及5,000次置换。',
  finding:'两组比较中杏仁核及纹状体相关连接不同；较高行为频次关联眶额—枕叶连接增强。近期行为相关节点未超过置换零分布95百分位，不能将其与较稳健组间发现等量表述。这里只是宏观功能连接统计关联，不是细胞环路机制。',
  novelty:'较大样本同时比较分组、频次和近期性，但自报、横断面、以白人为主的中年样本与潜在共病限制解释；不能推断方向、致因或个体风险预测。正文称4,005次检验采用BY校正，却报告约0.05的未校正阈值，与通常BY流程不相符；未取得代码和全部附件前保留统计疑点，不据此把标记物结论写成已验证。',
  scope:'已读全部Introduction、Methods、Results、Discussion、Conclusions及主图1–3图注；保留多重比较表述疑点。未读取全部补充表/图或代码，不独立确认统计可复现性。'},
 {pmid:'33380470',url:'https://www.jneurosci.org/content/41/6/1274',
  circuit:'Local excitatory and PV-interneuron inputs to layer-5 V1 pyramidal neurons, with layer-2/3 excitatory/PV population activity during microglial depletion and repopulation.',
  circuitZh:'小胶质细胞减少及恢复过程中，V1第5层锥体细胞的局部兴奋性/PV输入与第2/3层兴奋性/PV群体活动',
  methodsText:'成年雌雄小鼠采用两种CSF1R抑制条件及停药恢复对照；组织学测量细胞与神经元周围网，脑片膜片钳结合局部光刺激映射兴奋性和PV特异抑制性输入；清醒V1纵向双光子记录，兴奋性群体来自5只、PV群体来自3只小鼠，并用混合效应模型考虑动物内聚集。',
  finding:'小胶质细胞减少后，第5层锥体细胞的兴奋性和PV抑制性输入均增强，静息膜性质总体未显著改变；第2/3层兴奋性/PV钙活动升高，恢复小胶质细胞后回落。两种干预方向一致，但不等于直接证明了小胶质细胞逐突触吞噬或PNN变化的因果中介。',
  novelty:'连接脑片功能映射与在体可逆群体活动变化。细胞数/事件数不能替代动物数；脑片与在体记录层次不同，不能一一配对解释。采集未盲法、药理选择性及重复测量限制需保留；正文/图注对部分样本数互换，所谓“四倍”与给出的106.62→663.68数值不一致，因此不沿用精确倍数。未测量视觉能力改善或以干预直接验证癫痫保护机制。',
  scope:'已读全部Introduction、Materials and Methods、Results、Discussion及主图1–7图注；核对动物/细胞层级、恢复条件和正文数值疑点。未独立复算数据或核验全部关联材料。'}
];
for(const row of rows){
 const p=window.CIRCUIT_PAPERS.find(x=>x.pmid===row.pmid);if(!p)throw new Error('Missing priority paper '+row.pmid);
 const {url,scope,...fields}=row;
 Object.assign(p,fields,{reviewStatus:'full',reviewLevel:'full',verifiedOn:'2026-11-01',reviewSource:url,
  mainTextVerification:{status:'targeted_reviewed',checkedOn:'2026-11-01',source:url,scope},
  reviewNote:scope+' 本次仅完成指定范围正文阅读；全部补充材料仍按原状态保留，不代表独立统计审计。'});
 p.reviewSources=p.reviewSources||[];p.reviewSources.push({label:'实际阅读的正式期刊科学正文及主图图注',url});
}
window.PRIORITY_BODY_REVIEW={checkedOn:'2026-11-01',bodyCompleted:rows.map(x=>x.pmid),supplementCompleted:[],remainingPriority:15};
window.BODY_QUEUE_REVIEW.bodyCompleted.push(...rows.map(x=>x.pmid));
})();
