/* 2026-11-03 actual material readings; body and supplements independent. */
(() => {
const batch={"rows":[{"pmid":"42912442","url":"https://elifesciences.org/articles/103530","version":"Version of Record, 2026-10-23; DOI 10.7554/eLife.103530.3","bodyStatus":"targeted_reviewed","methodsText":"在人类HCP青年样本中进行ZI—新皮层概率纤维追踪：7T与3T使用同一批169人，3T重测为36人，并加入独立临床级弥散MRI数据及1例DBS靶点示范。将连接矩阵分别进行扩散映射嵌入与谱聚类，以梯度、Dice、质心距离及Procrustes差异评估复现性；与NeuroSynth/neuromaps地图的空间相关采用10,000次旋转检验。","finding":"主要连接梯度沿ZI头尾轴排列：头侧偏向额极/腹侧前额叶，尾侧偏向初级感觉运动皮层，中部连接背侧前额叶。跨数据集及个体的主梯度较稳定，但个体与群体离散分区重叠较低（平均Dice约0.228，质心距离约2.456 mm）；临床级数据在较细分区时稳定性下降。认知词汇关联和单例DBS映射是功能假说及可行性示范，未直接验证每一ZI亚区的行为功能或临床疗效。","novelty":"以连续梯度和离散聚类互补描绘人类ZI的连接拓扑。六簇方案受既有啮齿类分区知识及靶向需求指导，并非自动确定存在六个生物亚区；弥散流线不证明直接轴突、突触或方向。169人的3T/7T不是两个独立人群，空间配准、种子掩膜和纤维追踪假阳性可影响结果。临床样本正文写N=23但性别人数10/14合计24，相关类型正文/方法写Pearson而图7图注写Spearman，保留报告疑点，未擅自更正或复算。","circuit":"Human zona incerta–neocortical tractography gradients linking rostral ZI with frontopolar/ventral prefrontal cortex, central ZI with dorsal prefrontal cortex, and caudal ZI with sensorimotor cortex.","circuitZh":"人类未定带—新皮层纤维追踪梯度：头侧ZI关联额极/腹侧前额叶，中部ZI关联背侧前额叶，尾侧ZI关联感觉运动皮层","scope":"实际分块读完正式Version of Record的Abstract、Introduction、全部Results、Discussion、Materials and methods/统计以及主图1–8图注；核对各样本关系、群体与个体复现差异、k=6先验选择及证据边界。未重跑纤维追踪、独立复算统计或逐幅审计原始图像；正文阅读不等于全部附件完成。","supplementStatus":"pending","supplementNote":"已确认正式figures页面列出的补充DOCX、MDAR DOCX及相关figure supplements入口；尚未逐份读取文件或逐幅核对全部补图，不升级原有全部补充材料状态。","files":[{"name":"elife-103530-supp1-v1.docx","url":"https://cdn.elifesciences.org/articles/103530/elife-103530-supp1-v1.docx","status":"pending","readScope":"仅确认正式入口及正文所述各簇前5%流线摘要用途，未读取DOCX内容。"},{"name":"elife-103530-mdarchecklist1-v1.docx","url":"https://cdn.elifesciences.org/articles/103530/elife-103530-mdarchecklist1-v1.docx","status":"pending","readScope":"仅确认正式入口，未读取文件。"},{"name":"Associated figure supplements","url":"https://elifesciences.org/articles/103530/figures","status":"pending","readScope":"未逐幅核对全部补图，不以读过正文引用冒充附件完成。"}]},{"pmid":"42911221","url":"https://elifesciences.org/articles/104828","version":"Version of Record, 2026-10-22; DOI 10.7554/eLife.104828.4","bodyStatus":"targeted_reviewed","methodsText":"在线虫微流控场中结合趋化、界面倒退及运动速度测量，使用NeuroPAL识别头部神经元并进行全网络钙成像；通过tax-4/osm-9遗传改变、ASH/AWC定向化学遗传抑制和第二气味背景检验相反价性输入，辅以简化运动仿真与刺激锁定指数分析。趋化通常3–5次独立试验，部分钙活动条件6–21条虫；运动轨迹和界面遭遇次数不等于同等数量独立生物重复。","finding":"同一1-octanol信号同时引发ASH偏向排斥及AWC偏向吸引的反应；降低浓度或改变两路相对活动可改变总体趋化价性。局部倒退倾向和速度共同决定空间分布，简化仿真显示加速可抵消趋向刺激区的倒退偏置。较低浓度及异戊醇背景下，AVA活动的刺激锁定随行为价性变化；AIB减去运动相关信号后可见排斥相关成分，但不能据此认定它是唯一整合位置。","novelty":"将组合编码、相反价性输入和多个运动参数联系起来，提供背景气味可重设反应价性的机制框架。钙成像在固定/麻醉虫中进行，运动行为另测，不能当作同一自由运动动物的同步神经—行为证据；TAX-4/OSM-9并非单一细胞特异，抑制驱动也在少数其他细胞表达。高浓度野生型排斥变异较大，仿真是一维简化，部分倒退统计合并多次遭遇。AIB信号相减及活动相关不证明直接连接或整合因果；所谓风险—奖励解释以气味组合为支持，未直接测量自然环境中的毒性—营养权衡。","circuit":"Opposing ASH-associated repulsive and AWC-associated attractive olfactory inputs converge on reversal-command circuitry including AVA, with AIB and other interneurons as candidate relays/integration sites.","circuitZh":"ASH相关排斥输入与AWC相关吸引输入汇入包括AVA在内的倒退指令环路，AIB等中间神经元为候选中继或整合节点","scope":"实际分块读完正式Version of Record的Abstract、Introduction、全部Results、Discussion、Materials and methods（含资源表、成像/行为、仿真及统计）以及主图1–8图注。核对重复单位、固定成像与自由运动行为分离、活动相关与连接/因果区别；未运行代码、独立复算统计或审计全部原始影像。","supplementStatus":"pending","supplementNote":"已确认正式figures页面的MDAR DOCX与Source code ZIP入口；未完整读取两文件或运行代码，全部补充材料状态不升级。","files":[{"name":"elife-104828-mdarchecklist1-v1.docx","url":"https://cdn.elifesciences.org/articles/104828/elife-104828-mdarchecklist1-v1.docx","status":"pending","readScope":"仅确认正式文件入口，未读取内容。"},{"name":"elife-104828-code1-v1.zip","url":"https://cdn.elifesciences.org/articles/104828/elife-104828-code1-v1.zip","status":"pending","readScope":"仅确认代码入口并阅读正文的仿真/分析说明，未解包逐份核对或运行。"}]},{"pmid":"42939370","url":"https://www.mdpi.com/2076-3425/16/10/1117","version":"Published Brain Sciences article; DOI 10.3390/brainsci16101117","bodyStatus":"targeted_reviewed","methodsText":"构建受小鼠V1解剖与生理约束的四层递归脉冲网络，含1,600个模型神经元（1,280兴奋、320快发放抑制）及96,760条连接；固定同一连接实现，改变背景与输入。向L4提供光栅与等总方差的时空有色噪声，比较5种谱参数、对比度和输入增益；以每次模拟为单位提取群体特征，实施跨对比度/跨独立噪声场解码，并比较断连、去层内连接及简化前馈对照。这是模拟研究，无新动物或人体记录。","finding":"群体活动保留可解码的输入谱参数信息，但跨独立噪声场的L4分类率仅30.5%（机会水平20%），明显低于同场跨对比度的66.3%；大部分同场性能包含噪声场特异信息。连续谱参数跨场解码相关为0.43。L4提供最高解码能力，而部分单变量效应在L2/3较强；断开全部突触仍保留L4解码，提示输入层信息不依赖递归生成，递归连接主要改变层间分布。","novelty":"以可控统计量追踪信号经过细胞与递归网络的变换，并用跨噪声场转移及连接消融界定解码来源。全部模拟仅一种连接实现，不能推广为所有皮层网络；层间细胞密度不同，取样后有效输入幅度仍随谱参数升高，NMDA和可塑性关闭，抑制细胞仅单类。事后可解码不证明生物下游利用、知觉行为或高效编码；群体非周期谱斜率也不等于E/I平衡。正文/图4图注对分类敏感度、置换次数及部分解码样本数表述不一致，保留疑点，未擅自统一或重算。","circuit":"A four-layer V1-inspired recurrent spiking microcircuit with L4 → L2/3 → L5 → L6 feedforward excitation, L6 → L4 feedback and local excitatory–inhibitory interactions.","circuitZh":"V1启发的四层递归脉冲微环路：L4→L2/3→L5→L6前馈兴奋、L6→L4反馈及局部兴奋—抑制相互作用","scope":"实际分块读完正式出版社全部Introduction、Materials and Methods（含正文方程、噪声生成、解码、消融与统计）、Results、Discussion、Conclusions，以及主图1–6图注与数据可用性说明。未运行模拟或代码，未独立推导方程、复算统计或核验所有原始HDF5数据；正文阅读不代表模型复现。","supplementStatus":"pending","supplementNote":"正式页面给出OSF代码/数据入口，并说明原始HDF5需向作者合理申请；本次未逐份读取仓库或原始数据，也未证实附件清单完整，不将未发现单独附件写成全部材料已完成。","files":[{"name":"Author-linked OSF supporting data and code","url":"https://osf.io/qsypg/overview?view_only=595dbc785d7e436f946928da806f41e5","status":"pending","readScope":"仅阅读出版社数据可用性声明并确认链接，未读取/运行仓库文件。"},{"name":"Raw HDF5 simulation outputs","status":"pending","readScope":"出版社说明需向通讯作者合理申请；本次未取得或读取。"}]},{"pmid":"42895564","source":"https://link.springer.com/article/10.1007/s00213-026-07189-3","title":"Dorsomedial striatum calcium permeable AMPA receptors in the development of aversion-resistant alcohol drinking.","officialManifestConfirmed":true,"manifestScope":"正式期刊页面Supplementary Information只列Supplementary Material 1一份PDF；Data availability称数据可向通讯作者合理申请，未据此宣称取得或复算全部原始数据。","supplementStatus":"reviewed","files":[{"name":"Supplementary Material 1","url":"https://static-content.springer.com/esm/art%3A10.1007%2Fs00213-026-07189-3/MediaObjects/213_2026_7189_MOESM1_ESM.pdf","format":"PDF","bytes":521100,"sha256":"248955c39bcd0cf973548e79d8ae176b3b56fdbea0256f29912d73c11ebfe452","pages":7,"status":"reviewed","readScope":"提取全部文字，并将7页逐页渲染、逐页目视核对。第1页为6个Image的DMS/DLS、雌雄和AQ/W/WQ泳道对应表及缩写定义；第2–4页为GluR1和对应beta-actin的Image1–6；第5–7页为GluR2和对应beta-actin的Image1–6。核对所有所示blot、标记物/预测分子量和lane标签，未重做条带定量或图像取证。","pageChecks":[{"page":1,"scope":"读取完整6行泳道分组表和缩写；DMS/DLS成对排列，M/F为性别，AQ为既往酒精+奎宁酒精测试，WQ为既往水+奎宁酒精测试，W为仅水对照。表中说明W组未在论文结果图显示。","status":"reviewed"},{"page":2,"scope":"GluR1 Image1–2及对应beta-actin全幅图；核对98/64/50/36 kDa标记、GluR1预测106 kDa与actin预测45 kDa。","status":"reviewed"},{"page":3,"scope":"GluR1 Image3–4及对应beta-actin全幅图，与第1页泳道表对照。","status":"reviewed"},{"page":4,"scope":"GluR1 Image5–6及对应beta-actin全幅图，与第1页泳道表对照。","status":"reviewed"},{"page":5,"scope":"GluR2 Image1–2及对应beta-actin全幅图；核对GluR2预测100 kDa与actin预测45 kDa，区分图中目标箭头及其他条带。","status":"reviewed"},{"page":6,"scope":"GluR2 Image3–4及对应beta-actin全幅图，与第1页泳道表对照。","status":"reviewed"},{"page":7,"scope":"GluR2 Image5–6及对应beta-actin全幅图，与第1页泳道表对照。","status":"reviewed"}],"notes":"补充文件提供展开的免疫印迹及分组标签，但没有附逐泳道定量表或可追踪的动物独立ID；不能仅按lane数反推独立动物数，也不能从受体亚基条带直接证明功能性钙通透电流。"}],"findingAddendum":"补充材料给出DMS/DLS、雌雄及饮酒/水经历分组的GluR1、GluR2和内参免疫印迹；这些是蛋白组成证据，不能直接当作功能性钙通透AMPA电流测量。","noveltyAddendum":"已逐页读完期刊列出的全部1份补充PDF。附件不含逐泳道定量和可追踪动物ID，无法据此独立重建所有蛋白定量或确认每条lane的独立性；只完成资料阅读，不表示通过图像真实性或统计可复现审计。","remaining":"期刊称原始数据可合理申请；本次未取得这些按申请提供的数据，未复算正文统计。"},{"pmid":"42946699","source":"https://www.nature.com/articles/s41398-026-04312-y","title":"A canonical microcircuit for estimating Excitation/Inhibition (E/I) balance.","officialManifestConfirmed":true,"supplementStatus":"pending","files":[{"name":"Supplementary Table S1","url":"https://static-content.springer.com/esm/art%3A10.1038%2Fs41398-026-04312-y/MediaObjects/41398_2026_4312_MOESM1_ESM.csv","format":"CSV","status":"pending","readScope":"仅确认正式页面清单，未下载/逐行阅读。"},{"name":"Supplementary Table S2","url":"https://static-content.springer.com/esm/art%3A10.1038%2Fs41398-026-04312-y/MediaObjects/41398_2026_4312_MOESM2_ESM.csv","format":"CSV","status":"pending","readScope":"仅确认正式页面清单，未下载/逐行阅读。"},{"name":"Supplementary Table S3","url":"https://static-content.springer.com/esm/art%3A10.1038%2Fs41398-026-04312-y/MediaObjects/41398_2026_4312_MOESM3_ESM.csv","format":"CSV","status":"pending","readScope":"仅确认正式页面清单，未下载/逐行阅读。"},{"name":"Supplementary Table S4","url":"https://static-content.springer.com/esm/art%3A10.1038%2Fs41398-026-04312-y/MediaObjects/41398_2026_4312_MOESM4_ESM.csv","format":"CSV","status":"pending","readScope":"仅确认正式页面清单，未下载/逐行阅读。"},{"name":"Supplementary Table S5","url":"https://static-content.springer.com/esm/art%3A10.1038%2Fs41398-026-04312-y/MediaObjects/41398_2026_4312_MOESM5_ESM.csv","format":"CSV","status":"pending","readScope":"仅确认正式页面清单，未下载/逐行阅读。"},{"name":"Supplementary Table S6","url":"https://static-content.springer.com/esm/art%3A10.1038%2Fs41398-026-04312-y/MediaObjects/41398_2026_4312_MOESM6_ESM.csv","format":"CSV","status":"pending","readScope":"仅确认正式页面清单，未下载/逐行阅读。"},{"name":"Supplementary Material","url":"https://static-content.springer.com/esm/art%3A10.1038%2Fs41398-026-04312-y/MediaObjects/41398_2026_4312_MOESM7_ESM.docx","format":"DOCX","status":"pending","readScope":"仅确认正式页面清单，未下载/逐页阅读。"}],"remaining":"正式清单为6份CSV和1份DOCX，不是单附件。本次优先完成42895564的完整单附件阅读；此条只保存可复用的精确清单，不算附件核验完成，后续逐份读取。"},{"pmid":"42801104","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC13615542/","bodyStatus":"targeted_reviewed","circuit":"Species-inspired core/matrix cortex–thalamic relay–TRN loops, with added local thalamic interneurons in the primate-like configuration.","circuitZh":"物种启发的core/matrix皮层—丘脑中继—TRN回路，灵长类样配置另加入局部丘脑中间神经元","methodsText":"纯计算研究：单室电导模型构建600个单元的啮齿类样及800个单元的灵长类样网络，比较开环、闭环和混合回路，并扫描core/matrix投射、皮层混合及IN→TC抑制强度。主模拟7秒，抑制扫描10秒；以PCA角度、每神经元平均传播时间和滤波后纺锤样事件/功率谱分析动力学。物种启发模型不等于实际使用动物或人体记录。","finding":"在测试参数内，灵长类样配置总体更稳定同步，啮齿类样配置更易出现传播波及参数敏感性；混合回路可提升两配置的同步。IN→TC抑制的效应不单调，极强抑制仅募集少数单元，不能称为网络同步改善。纺锤样频带差异依赖回路与通路，不是全条件统一增强或减弱。","novelty":"通过生物学约束模型检验局部抑制、空间投射与回路闭合方式对群体动力学的影响。未新做实测电生理或睡眠行为；平均模拟活动不是EEG/LFP。受体类型和空间展宽联合改变且未保持总投射权重相等，不能分别归因；PCA/MPT受波形几何及稀疏募集影响。正文T电流激活方程显示为(m−m∞)/τ，与常见松弛方向不同，保留符号疑点；未核对全部补充参数表和实现代码，不能据阅读确认数值可复现或纠正源方程。","scope":"本轮实际读完正式PMC XML中Abstract、全部Introduction、Materials and methods、Results、Discussion，以及主图1–7全部图注；逐条阅读正文Hodgkin–Huxley、T/H电流及离子型/代谢型突触方程、PCA/MPT、参数扫描、纺锤检测及PSD方法。由此前partial补为科学正文targeted_reviewed；未独立推导或重跑模型，所有补充材料与参数表S1–S9未全部读完，附件状态不升级。","supplementCompleted":false},{"pmid":"42904774","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC13686619/","bodyStatus":"targeted_reviewed","species":[],"circuit":"A proposed prefrontal spacetime-attractor circuit: future-time subspaces coupled by environment-structured recurrent connections, with current-state, reward and transition-gating inputs.","circuitZh":"提出的前额叶时空吸引子环路：不同未来时刻子空间经环境结构化递归连接耦合，并接收当前状态、奖励及转移门控输入","methodsText":"纯计算研究：构建手工时空吸引子及受监督训练的递归网络，主分析网络含800个ReLU单元，比较静态目标、移动目标与随时空改变的奖励任务。用5组独立网络、未来位置/转移解码、权重子空间投影、模型状态扰动及改变迷宫结构测试机制；主任务为4×4状态、6步规划，并探索更长/层级规划。没有新的人体或动物实验，物种留空。","finding":"时间分槽的未来表征及环境结构化连接可通过并行迭代推断计划。复杂奖励任务训练出的RNN出现与时空吸引子相容的未来编码、有效连接及扰动恢复；改变环境时，可由输入门控转移表征而无需即时突触重学。简单任务不一定产生同样表征，因而不能概括所有规划网络都会采用该机制。","novelty":"提出可实验检验的前额叶规划微环路理论，而非报告已发现的生物连接。模型已知未来奖励和环境结构，使用监督目标、离散确定性任务与较短规划深度；随机环境、奖励来源和真实生物学习机制尚未充分检验。手工模型的固定点可输入依赖并陷入局部最优；近似推断使用邻接矩阵而非严格概率转移，不能称为一般最优贝叶斯规划。TD/SR比较还受到其时间状态表征差异影响。所有神经扰动均为模型内实验，不能写成已验证PFC行为因果。","scope":"实际读完正式PMC XML（eLife version of record，DOI10.7554/eLife.109757）的Abstract、全部Introduction、Results、Discussion、Methods及正文公式/算法、主图1–7图注；另读完Appendix1全部建模选择/限制与Appendix2全部梯度推导（A1–A36）。阅读了正文内嵌图补图注，但未逐幅审计图像、重跑代码、独立证明全部推导或观看所有解释视频/核对MDAR等全部附件，附件状态不升级。","supplementCompleted":false},{"pmid":"37407648","url":"https://www.nature.com/articles/s41386-023-01637-w","bodyStatus":"pending","scope":"2026-11-03出版社正式网页返回摘要及账号阅读墙，未见完整科学正文；MED列免费PMC10584944，但PMC入口返回浏览器验证页，Europe PMC fullTextXML仅返回不可用说明。未取得可完整阅读的正文，本轮跳过，不升级既有正文或附件状态。","supplementCompleted":false},{"pmid":"42829056","url":"https://doi.org/10.1016/j.biopsych.2026.09.020","bodyStatus":"pending","scope":"2026-11-03最新Europe PMC MED仍无PMCID且标注Subscription required；DOI跳转只返回195字节Site Unavailable页面。期刊正式fulltext及ScienceDirect正文入口均403。搜索索引虽提供正文片段，未据片段声称读完。没有取得公开完整正式正文，继续待核验；不改变已有内容归纳或附件状态。","accessAttempts":[{"url":"https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=EXT_ID:42829056%20AND%20SRC:MED&format=json&resultType=core","result":"No PMCID; inPMC=N; isOpenAccess=N; fullText availability=Subscription required"},{"url":"https://doi.org/10.1016/j.biopsych.2026.09.020","result":"195-byte Site Unavailable placeholder at publisher redirect"},{"url":"https://www.biologicalpsychiatryjournal.com/article/S0006-3223(26)01579-9/fulltext","result":"403 Forbidden"},{"url":"https://www.sciencedirect.com/science/article/pii/S0006322326015799","result":"403 Forbidden"}],"supplementCompleted":false},{"pmid":"39877906","url":"https://www.ebi.ac.uk/europepmc/webservices/rest/PMC11772968/fullTextXML","bodyStatus":"targeted_reviewed","circuit":"Small-intestinal microbial metabolites → receptor-dependent epithelial/enteroendocrine mediators → vagal nodose afferents → NTS activation; the intermediary cellular pathway remains incompletely established.","circuitZh":"小肠微生物相关代谢物→受体依赖的上皮/肠内分泌中介→结状神经节迷走传入→NTS激活，中介细胞通路尚未完全确立","methodsText":"小鼠整体迷走传入神经电记录与结状神经节在体钙成像，比较无菌、常规定植、重新定植和菌群降低条件；结合小肠/盲肠非靶向代谢组、腔内代谢物刺激及受体拮抗、离体结状神经元和肠内分泌细胞系钙读出、脑干cFos。代谢组每条件6只；主要神经节成像每代谢物4–5只、NTS组织学每组3–4只；大部分实验为成年雄性，神经元/ROI数不作为动物数。","finding":"无菌小鼠迷走基线活动较低，成年重新定植可恢复；一周口服菌群降低未显著重现该下降，局部急性处理却降低活动。胆汁酸、短链脂肪酸和3-吲哚硫酸在腔内刺激时激活部分共享/不同的迷走神经元，并增加NTS cFos。离体神经元很少直接响应，而肠内分泌细胞系有响应，支持间接信号假说。混合代谢物补充提高无菌小鼠基线迷走活动；研究未直接检验摄食、情绪或认知行为改变。","novelty":"把菌群相关腔内代谢变化与在体外周神经活动连接起来，并比较不同代谢物的响应时序。药理阻断不能确定受体作用于哪类细胞，肠内分泌中介仍待细胞特异必要性验证；NTS cFos不是直接突触连接或时间分辨的脑活动记录。整体神经记录分辨率低，麻醉、非禁食状态及菌群处理的非等价性限制推广；代谢物多为混合物，不能归因于每个单体。胆汁酸拮抗仅阻断早期响应、全时窗AUC未显著降低，不应概括为全部响应消失。","scope":"实际分4块读完正式PMC全部Introduction、Results、Discussion、Limitations、STAR Methods（含数据处理、统计及排除规则）及主图1–5图注。未重跑代谢组/分类器/成像分析或独立审计原始数据；图S1–S8、完整补充表和代码未逐份读完，全部补充材料状态不升级。"},{"pmid":"37212283","url":"https://www.ebi.ac.uk/europepmc/webservices/rest/PMC10322681/fullTextXML","bodyStatus":"targeted_reviewed","circuit":"Distinct hypothalamic and dorsal-vagal-complex Gipr populations regulate feeding; NTS Gipr neurons project to PVH and LPBN, while area-postrema populations differ in expression and accessibility to circulating GIPR agonists.","circuitZh":"下丘脑及背侧迷走复合体Gipr群体以不同方式调节摄食；NTS Gipr神经元投射至PVH和LPBN，最后区群体的表达谱及对循环GIPR激动剂的可达性不同","methodsText":"小鼠区域性受体功能降低、神经元化学遗传激活、进食/饮水及间接测热、条件性味觉回避，结合纤维与逆行标记、cFos、FISH和单细胞转录组。另用经受体/胰岛验证的荧光GIPR激动剂比较外周给药后的脑内分布。组学初始5,521个标记细胞中筛得79个Gipr神经元，与199个Glp1r神经元比较；行为/代谢分析各图约4–16只，不能将细胞数当作动物数。完整实验方法另列补充材料，本次尚未逐份读完。","finding":"下丘脑与背侧迷走复合体Gipr群体激活均抑制摄食，但前者增加而后者减少活动/能量消耗，后者伴条件性味觉回避。下丘脑或Sst群体受体功能降低后，双激动剂的额外减重效应仍保留，但不能排除降低不完全。NTS标记细胞有至PVH/LPBN的投射，AP与NTS群体转录谱不同；外周荧光激动剂主要到达脑室周围器官，血脑屏障后的广泛可达性未获支持。","novelty":"把受体细胞的解剖位置、输出及药理可达性纳入多中心摄食调控模型。背侧迷走复合体整体激活包含AP与NTS，不能据此独立证明NTS群体或某条投射对回避的必要/充分性；AP抗回避机制部分依据既有研究，本研究不是逐通路直接验证。cFos与投射标记不证明直接突触效力；未做进餐模式分析，不将味觉回避等同主观恶心。荧光修饰和不同药物结构可能改变分布，不能外推至所有临床激动剂；79个筛后神经元与报告系统局限需保留。","scope":"实际分块读完正式PMC全部Introduction、Results、Discussion、Summary、主文Methods/Statistics及主图1–8图注。主文Methods将详细实验方法转至Supplemental Methods，本次未读完该文件，因此仅完成主文定向核对，不声称全部方法/全部材料完成；完整补图、Supplemental Methods及补充数据集未逐份核验，附件状态不升级。未重跑组学/统计或独立审计原始图像。"}],"skips":[{"pmid":"33180308","bodyStatus":"pending","reason":"Europe PMC XML返回500；出版社仅订阅预览；PMC网页返回验证页；公开BioC文本API未返回论文正文。未实际读到完整正文，不升级。"},{"pmid":"34212297","bodyStatus":"pending","reason":"Europe PMC XML返回500；出版社仅订阅预览；PMC网页返回验证页；公开BioC文本API未返回论文正文。未实际读到完整正文，不升级。"},{"pmid":"42521626","bodyStatus":"pending","reason":"DOI跳转正式期刊网页，但仅有摘要而无方法/结果正文；保留待核验。"},{"pmid":"42778371","bodyStatus":"pending","reason":"DOI跳转正式期刊网页，但仅有摘要而无方法/结果正文；保留待核验。"}]};
const papers=[...window.CIRCUIT_PAPERS,...window.CANDIDATE_CONTENT_SUMMARIES];
for(const r of batch.rows){const p=papers.find(x=>x.pmid===r.pmid);if(!p)continue;
 if(r.bodyStatus==='targeted_reviewed'){
 for(const k of ['methodsText','finding','novelty','circuit','circuitZh','species','methods'])if(r[k]!==undefined)p[k]=r[k];
 Object.assign(p,{reviewStatus:'full',reviewLevel:'full',verifiedOn:'2026-11-03',reviewSource:r.url,mainTextVerification:{status:'targeted_reviewed',checkedOn:'2026-11-03',source:r.url,scope:r.scope},reviewNote:r.scope});
 p.reviewSources.push({label:'2026-11-03实际阅读的正式科学正文及图注',url:r.url});
 }else if(r.bodyStatus==='pending'){p.reviewNote=(p.reviewNote||'')+' '+r.scope;}
 if(r.supplementStatus==='reviewed'&&r.officialManifestConfirmed){p.supplementVerification={status:'reviewed',checkedOn:'2026-11-03',source:r.source,note:r.manifestScope+' '+r.remaining,files:r.files};p.finding+=' '+r.findingAddendum;p.novelty+=' '+r.noveltyAddendum;p.reviewSources.push({label:'实际逐页阅读的全部正式补充附件',url:r.files[0].url});}
 else if(r.files){p.supplementVerification.files=r.files;p.supplementVerification.note=r.supplementNote||r.remaining||p.supplementVerification.note;}
}
for(const r of batch.skips){const p=papers.find(x=>x.pmid===r.pmid);if(p)p.reviewNote=(p.reviewNote||'')+' 2026-11-03：'+r.reason;}
window.NOV3_MATERIAL_REVIEW={checkedOn:'2026-11-03',bodyCompleted:batch.rows.filter(x=>x.bodyStatus==='targeted_reviewed').map(x=>x.pmid),supplementCompleted:batch.rows.filter(x=>x.supplementStatus==='reviewed').map(x=>x.pmid)};
})();
/* Actual continuation of the 15-paper priority queue. Access detection is not reading. */
(() => {
const rows=[
  {
    "pmid": "42660657",
    "url": "https://www.jneurosci.org/content/46/39/e0511262026",
    "circuit": "Ascending auditory brainstem population responses from auditory nerve through cochlear nucleus, superior olivary complex and lateral lemniscus in PS19 and ApoE4 backgrounds.",
    "circuitZh": "PS19及ApoE4背景下，从听神经到耳蜗核、上橄榄复合体及外侧丘系的上行听觉脑干群体反应",
    "methodsText": "雌雄小鼠比较WT、PS19、ApoE4及ApoE4/PS19背景，在约3、7、10月龄测量听觉脑干反应、听阈、高架十字迷宫与转棒。部分动物纵向重复测量，ABR分析使用含动物随机效应的混合模型及FDR校正；10月龄因听力损失未继续比较波幅/潜伏期。正文称约80只动物，实际各分析样本数不同，不能合并当作全部独立样本。",
    "finding": "PS19小鼠3月龄已有多波峰振幅减弱及中央波潜伏期延迟，而所测焦虑样/运动指标未见明显改变；7月龄部分波幅与对照趋同，耳蜗核相关波II可高于对照。ApoE4背景出现不同的振幅与潜伏期模式，ApoE4与ApoE4/PS19直接比较多数指标差异有限，不能简单声称两者叠加使听觉功能全面恶化。",
    "novelty": "将听觉通路时间进程与基因背景及行为测量并列。ABR波峰来自重叠的群体发生源，不是特定细胞或单一核团的直接记录；中央波变化可能继承外周输入减弱，补偿性兴奋、脱髓鞘及抑制下降只是机制假说。未在本实验直接测记忆或证明早期听觉异常可预测认知下降。正文与图9图注对波I延迟方向相反，图11对开放臂/转棒的表述亦有矛盾，故保留疑点，不沿用确定方向或把中心停留等同于焦虑升高。",
    "scope": "实际读完正式网页全部Introduction、Materials and Methods、Results、Discussion及主图1–11图注。核对约3/7/10月龄范围、部分纵向设计、听阈与波形分析区分、ApoE4直接比较及正文/图注矛盾。未独立复算主表全部数值或统计，补充图表和全部材料未逐份读完，附件状态不升级。",
    "bodyStatus": "targeted_reviewed"
  },
  {
    "pmid": "36100399",
    "url": "https://www.jneurosci.org/content/42/43/8154",
    "circuit": "Claustral glutamatergic neurons → anterior cingulate glutamatergic neurons, with ACC NMDAR/CaMKII-associated sensitization of colorectal-distension responses.",
    "circuitZh": "屏状核谷氨酸能神经元→前扣带谷氨酸能神经元，以及ACC中与NMDAR/CaMKII相关的结直肠扩张反应敏化",
    "methodsText": "成年雄性小鼠早期母婴分离模型；结合通路解剖定位、脑片与在体电记录、选择性活动干预，以及结直肠扩张诱发腹肌肌电/撤退阈值。以下游ACC活动的反向调节检验CL相关效应，并检测ACC突触后致密区受体/激酶变化和局部药理响应；另以足底炎症疼痛作比较。",
    "finding": "模型小鼠CL和ACC兴奋性及内脏刺激相关反应增强；抑制CL或其ACC终末可减弱腹肌反应，激活则增强刺激诱发反应。调节ACC活动可反向改变CL操控效应，支持这条通路参与内脏高敏。ACC突触后致密区NR2A/NR2B及CaMKII活化升高，局部阻断减弱反应，但未证明这些分子变化仅发生在CL输入突触。",
    "novelty": "将CL→ACC通路干预与内脏反射读出及下游分子证据结合。仅研究雄性和右侧通路；腹肌肌电是刺激诱发反射代理，不等于直接测到主观疼痛体验。对一种炎症痛模型的阴性结果不能推广为所有躯体痛均无作用；解剖标记和整体放电调节不能替代逐对单突触功能确认。分子实验常为每组3只，脑片分析按细胞/切片计数且允许每动物多片，需留意样本层级；统计方法允许剔除超过均值2SD的数据，未独立复核剔除清单。",
    "scope": "实际读完正式网页全部Introduction、Materials and Methods、Results、Discussion及主图1–8图注，并读到网页内嵌Extended Data Figure 1-1图注。未逐份核对该补充原图或全部关联材料，未独立复算数据；不把图注阅读算作全部附件完成，附件状态不升级。",
    "bodyStatus": "targeted_reviewed"
  },
  {
    "pmid": "42674976",
    "url": "https://www.jneurosci.org/content/46/40/e0082252026",
    "circuit": "Crus I/II Purkinje-cell populations encoding visual-cue–hand-choice associations, compared with granule-cell-to-Purkinje-cell-inspired feedforward models.",
    "circuitZh": "Crus I/II浦肯野细胞群体编码视觉线索—手部选择联结，并与颗粒细胞至浦肯野细胞启发的前馈模型比较",
    "methodsText": "重分析两只雄性恒河猴的既有Crus I/II单细胞记录，共80个浦肯野细胞；比较过度训练、新联结及反转任务。分析简单/复杂放电的时序和选择性，以伪同时群体试次训练线性解码器，并用输入阈值模型及颗粒细胞—浦肯野细胞启发的前馈网络解释学习阶段差异。",
    "finding": "学习后，更多细胞区分左/右刺激—反应联结，选择相关活动更早出现；合并新任务与反转任务后，晚期视觉身份信号早于反应信号可被解码。复杂放电在刺激后呈学习相关的时间重排，而非单纯整体下降。模型显示增强的视觉输入可重现部分时序差异，但没有直接测量该输入变化。",
    "novelty": "将小脑联结学习描述为反应性到预测性群体编码的变化。证据来自两只动物的既有记录，无本研究中的环路干预；80个细胞不能替代动物数。伪群体不能评估真实同时活动的噪声相关。模型显式提供任务情境并重置部分权重，与猴任务不同，不能当作已证实的学习机制。正文一般学习分期用80%阈值，部分解码改用40–60%及大于70%，复杂放电细胞数也有26与分条件32等不同口径，解释须保留这些分析差异。",
    "scope": "实际读完正式网页全部Introduction、Materials and Methods（含统计、伪试次、解码及两类模型）、Results、Discussion/Open questions和主图1–9图注。只阅读正文中对补图的说明，尚未逐幅核对全部补图、原始数据或代码，不升级全部补充材料状态；未独立复算统计。",
    "bodyStatus": "targeted_reviewed"
  },
  {
    "pmid": "42834110",
    "url": "https://www.nature.com/articles/s12276-026-01857-2",
    "circuit": "M1 layer-V GAD67-positive inhibitory neuronal populations and Drp1-linked mitochondrial regulation during post-spinal-injury motor and pain recovery; downstream connections not directly mapped.",
    "circuitZh": "脊髓损伤后运动与疼痛恢复过程中，M1第V层GAD67阳性抑制性神经元群及Drp1相关线粒体调节；下游连接未经直接绘制",
    "methodsText": "结合93名患者的回顾性比较（rTMS组40、对照53）与成年雄性小鼠研究；使用运动、步态及感觉阈值测试，M1单核转录组（每组3只，合计约9万个核）、电镜、组织学和代谢读出，再以细胞群定向的Drp1增减及药理条件检验其与刺激效应的关系。主要小鼠功能比较每组6只。",
    "finding": "临床刺激组的运动和疼痛评分改善更明显，但非随机比较不能排除混杂。小鼠M1 GABA能细胞显示Drp1降低及线粒体异常；刺激或Drp1增加可改善相关形态、组织ATP及功能读出，Drp1降低削弱刺激收益。整块组织ROS并未显著变化，细胞标记的氧化应激信号与组织平均量需分开解释。",
    "novelty": "把特定皮层细胞群的代谢调节与神经调控效应联系起来。没有直接记录抑制性传递或绘制M1至下游的通路，恢复E/I平衡与下行镇痛架构仍属解释。人体回顾性、非假刺激对照及仅雄性小鼠限制推广；电镜形态判定不等于分子身份直接确认，ATP5A染色不等于细胞ATP浓度。约9万个核、线粒体数及切片数均不是动物样本数。入组条件写需接受rTMS却又设置未接受组，且部分方法和对照细节依赖附件，需保留说明不一致与未核验边界；不能据动物药理结果直接提出临床合用药结论。",
    "scope": "实际读完正式网页全部Introduction、Materials and methods、Results、Discussion及主图1–8图注。正文引用补图1–10及补表的结果已区分为正文报告，未逐份读取全部附件；附件状态保持原状。未独立重分析转录组、原图或统计，也未认证临床因果效应。",
    "bodyStatus": "targeted_reviewed"
  },
  {
    "pmid": "42868010",
    "url": "https://elifesciences.org/articles/109394",
    "circuit": "Drosophila olfactory receptor neuron–projection neuron pathways, with DL1 projection-neuron dendrites in the antennal lobe and axon branches in the mushroom body and lateral horn.",
    "circuitZh": "果蝇嗅觉受体神经元—投射神经元通路，重点为DL1投射神经元在触角叶的树突及在蘑菇体、侧角的轴突分支",
    "methodsText": "结合既有嗅觉投射神经元/受体神经元单细胞转录组、显性负效筛查、MARCM/QMARCM单细胞及神经母细胞克隆、缺失与回补、共聚焦及超分辨结构成像，比较Rab5/7/11在蛹期至成虫的作用。样本单位主要是触角叶或单细胞克隆，而非每个分支作为独立动物；例如成年Rab11蘑菇体分析为对照9、缺失10、回补4个克隆。",
    "finding": "Rab5影响神经母细胞增殖及树突/轴突靶向，其对分支的作用依轴突终点不同而异：在蘑菇体促进分支，在侧角限制分支与膨大。Rab11参与DL1树突填充、轴突分支形成/稳定和末端成熟，并有细胞类型及区室特异性；Rab7的DL1单细胞缺失未见明显形态表型，较大克隆提示非细胞自主影响，但不能据此断言降解途径完全不重要。",
    "novelty": "在同类乃至同一神经元的不同区室，区分早期内体分选、回收与晚期降解相关途径对环路组装的不同贡献。回补增强基因归因，但部分回补不完全且样本较小；残留RNA/蛋白、显性负效抑制不足及冗余可掩盖Rab7作用。具体货物和受体机制仍待检验，突触前膨体/分支为结构读出，未直接测量每条突触的功能、嗅觉行为或认知改变；不能将形态缺陷直接写成已证实行为机制。",
    "scope": "已分块读完正式期刊Abstract、Introduction、全部Results、Discussion、Materials and methods（含资源表、图像分析和统计）以及主图1–11图注。核对发育阶段、克隆/触角叶样本单位、Rab7残留与回补边界。未逐幅审计原始图像、重算统计或读完全部补图、源数据XLSX及补充文件；补充材料状态不升级。",
    "bodyStatus": "targeted_reviewed"
  },
  {
    "pmid": "42862624",
    "url": "https://elifesciences.org/articles/102684",
    "circuit": "Enteric/gustatory/olfactory and descending-neuron inputs to Drosophila brain neurosecretory cells, with a corazonin neurosecretory-cell → DNg27 descending-neuron output motif.",
    "circuitZh": "果蝇肠神经/味觉/嗅觉及下行神经元至脑神经分泌细胞的输入网络，以及corazonin神经分泌细胞→DNg27下行神经元输出模体",
    "methodsText": "整合FlyWire v783、BANC v888及maleCNS v0.9连接组，依据NCC投射、形态、突触输入和致密芯囊泡特征鉴定神经分泌细胞，并结合组织学、既有单细胞转录组和线性动力学影响指标。另以细胞群沉默测试摄食、饥饿存活及产卵，以活动干预测试自由飞行；存活及产卵每基因型至少120只雌蝇，产卵按每组20只的重复测量分析，并非120个独立逐只产卵序列。",
    "finding": "三套连接组识别71–80个脑神经分泌细胞、分为10类；多数直接输入来自中央脑，感觉输入多经中间神经元。模型预测肠神经对部分内侧神经分泌细胞影响较强，不是直接实测的活动效应。corazonin神经分泌细胞至DNg27的输出在三套数据中保留；分别沉默CRZ群和DNg27均减少产卵，而只有CRZ群沉默影响摄食/饥饿存活。未以通路特异干预证明CRZ经DNg27导致全部产卵效应。",
    "novelty": "将成年神经内分泌连接组、感觉通路与候选旁分泌/外周靶组织联系起来，并为一条输出模体补入行为证据。细胞身份部分依靠形态与输入推定、缺少连接组内直接分子标记；五突触阈值、预测误差、未校对细胞、脑外投射截断和未覆盖电耦合均限制完整性。受体/配体表达乘积仅提示可能通信，不证明释放或受体功能。CRZ驱动并非仅限目标神经分泌亚群，DNg27活动干预表达较弱；自由飞行阴性结果不能证明该细胞无飞行功能，不能把模型影响分数当作实验因果效应。",
    "scope": "已分块读完正式期刊Abstract、Introduction、全部Results、Discussion（含局限与未来方向）、Materials and methods/统计、表1以及主图1–10图注。区分三个个体连接组与群体重复、线性模型预测与实测、细胞群干预与通路特异因果。未独立重跑连接组/表达分析，未逐份核验全部补图、文件、视频或原始数据；补充材料状态不升级。",
    "bodyStatus": "targeted_reviewed"
  },
  {
    "pmid": "42864341",
    "url": "https://www.nature.com/articles/s41467-026-77682-y",
    "circuit": "SCN GABAergic neurons → VMH RUVBL2-expressing neurons → predominantly glutamatergic SuM neurons → hippocampal DG; food-sight-associated activity and feeding/context preference.",
    "circuitZh": "SCN GABA能神经元→VMH RUVBL2表达神经元→以谷氨酸能为主的SuM神经元→海马DG，关联食物视觉线索、进食及情境偏好",
    "methodsText": "雌雄小鼠的进食和代谢测量、食物条件性位置偏好及实时位置偏好；结合光纤群体钙记录、解剖示踪、投射定义的活动干预与组合干预、脑片电记录及组织学。多数环路行为实验采用雄鼠，主要实验每组约3–16只；SF1群体记录与RUVBL2群体干预需分别理解，RUVBL2并不与SF1完全重合。",
    "finding": "能量不足时，食物视觉线索降低VMH群体钙信号；抑制VMH RUVBL2或其SuM投射增强进食及食物情境偏好。抑制SuM→DG可抵消激活VMH→SuM引起的进食减少；VMH相关SCN GABA群体干预方向与上游抑制链一致。VMH→PVH同样影响进食，却未出现同样的情境偏好效应。",
    "novelty": "将视觉食物线索、能量状态与下丘脑—海马通路联系起来。示踪和多节点干预支持串行框架，但未逐对电生理证明全链的直接突触，投射定义的胞体干预也可能影响侧支。CPP反映动机相关情境偏好，不能等同于一般记忆能力增强；尚未独立操纵记忆证明其反过来促进进食。红光、群体记录及未确定的DG细胞身份限制解释，人类视觉广告/肥胖推广仍属推测。",
    "scope": "已实际读完正式网页Abstract、Introduction、全部Results、Discussion、Methods及主图1–8图注，包含动物、行为、记录、统计和组合干预范围。未重算原始数据或逐幅审计图像；补充图、Reporting Summary及Source Data未逐份全部核验，附件状态不升级。",
    "bodyStatus": "targeted_reviewed"
  },
  {
    "pmid": "42875411",
    "url": "https://www.nature.com/articles/s41392-026-02921-z",
    "circuit": "mPFC pyramidal-neuron HMGB1 → astrocytic TLR4/hepcidin → FPN at vCA1→mPFC axon terminals, associated with projection-neuron iron accumulation, intrinsic hyperexcitability and anxiety-like behavior.",
    "circuitZh": "mPFC锥体神经元HMGB1→星形胶质TLR4/铁调素→vCA1→mPFC轴突末梢FPN，关联投射神经元铁积累、内在高兴奋性及焦虑样行为",
    "methodsText": "8–12周龄雄性小鼠的慢性应激、开放场/高架十字迷宫评估；三种铁同位素示踪、质谱/生化测量、细胞类型及投射定义的表达干预、活动标记、神经元—胶质共培养及脑片膜片钳。主要行为每组8–16只、生化常为6只；电生理为每组8只动物的30个神经元，不能将细胞数当独立动物数。另对100只小鼠进行天然行为差异筛选。",
    "finding": "研究报告应激后vHip→mPFC末梢FPN减少、铁转运受损及投射神经元铁积累和内在兴奋性升高。mPFC神经元Hmgb1或星形胶质Hamp/Tlr4干预、以及投射FPN恢复可减轻相关表型，组合干预支持HMGB1—TLR4—铁调素—FPN顺序。给药与应激同时进行的实验主要支持预防效应；天然高焦虑组的改善仍仅为雄鼠模型结果。",
    "novelty": "提出代谢性神经元—胶质逆行调节框架。作者明确承认尚无末梢铁释放/储存的实时直接证据；长轴突正常生理功能、具体离子通道与其他侧支均未解析，不能把组织同位素到达量视为逐突触铁流直接测量。正文分选方法主要描述NeuN阳性/阴性细胞核，未充分对应结果中星形胶质与完整投射神经元铁含量分选流程；电生理统计也未明确处理动物内细胞聚集。保留这些方法说明疑点；未建立人类疗效、临床安全性或普适焦虑机制。",
    "scope": "已实际读完正式网页Abstract、Introduction、全部Results、Discussion、Methods及主图1–9图注，包括样本层级、分选、电生理、统计及作者限制。未独立复算统计或审计全部原始图像；全文阅读不代表验证作者所有机制主张。关联补充图表和完整Source Data尚未逐份核验，附件状态不升级。",
    "bodyStatus": "targeted_reviewed"
  },
  {
    "pmid": "33767348",
    "url": "https://www.nature.com/articles/s41380-021-01053-w",
    "circuit": "ARC AgRP GABAergic inputs → dBNST MC4R neurons, integrating GABAA-α5 and 5-HT3 receptor signaling during diet-linked feeding and affective-like behaviors.",
    "circuitZh": "ARC AgRP抑制性输入→dBNST MC4R神经元，整合GABAA-α5与5-HT3受体信号，参与饮食相关摄食及情绪样行为",
    "methodsText": "成年雌雄小鼠结合高脂/低脂饮食、通路示踪、脑片电记录、在体光纤钙记录与细胞群/受体特异功能干预；用OFT、EPM、FST、TST和埋珠等任务评估行为，另测摄食、体重、食物选择及表达。行为/钙记录与长期代谢实验采用不同脂肪比例饮食，不能视为完全同一条件。主图多数行为组约7–14只，具体实验数不同。",
    "finding": "高脂饮食后AgRP群体钙反应减弱，dBNST MC4R相关活动增强；激活AgRP末梢、抑制MC4R群体，以及增强GABAA-α5或减弱5-HT3信号均支持该通路参与摄食与行为调节。部分长期干预伴随较晚出现的摄食/体重下降及低脂食物选择增加。文中药物联合结果仅为小鼠前临床证据，未验证人体疗效。",
    "novelty": "把明确的下丘脑—BNST细胞群连接与代谢、情绪样任务联系起来。群体钙信号不是单细胞放电率，任务读出不能等同于人类抑郁诊断；并行改善行为与体重也未单独证明情绪变化中介了减重。两性虽纳入但主要合并报告，饮食条件与实验时程不同。方法与图注存在局部脑区、给药途径及面板编号措辞不一致，保留源文疑点，不据此补写操作参数；5-HT传入来源未在本归纳中臆定。",
    "scope": "已实际读完正式网页Abstract、Introduction、全部Results、Discussion、Methods（含行为、记录、分子分析与统计）及主图1–6全部图注。核对饮食条件、任务层级、样本单位及干预/相关边界；未逐幅审计原始图像、重算统计或重跑数据。正文引用的扩展数据、关联附件与全部原始数据尚未逐份读完，附件状态不升级。",
    "bodyStatus": "targeted_reviewed"
  },
  {
    "pmid": "42895564",
    "url": "https://link.springer.com/article/10.1007/s00213-026-07189-3",
    "circuit": "Glutamatergic inputs onto DMS spiny projection neurons and region-level DMS CP-AMPAR signaling across the development of quinine-resistant alcohol consumption; DLS assessed mainly by protein correlations.",
    "circuitZh": "奎宁抵抗性酒精摄入形成过程中的DMS棘状投射神经元兴奋性输入及区域CP-AMPAR信号；DLS主要依据蛋白相关分析",
    "methodsText": "成年雌雄C57BL/6J小鼠，比较三周酒精或饮水经历后的奎宁混合酒精摄入；结合DMS/DLS突触后致密区富集蛋白分析、DMS局部受体拮抗、饮水与运动对照，以及DMS棘状投射神经元脑片全细胞记录、NASPM敏感性与内向整流分析。局部干预主要为每性别6只的饮水经历小鼠；电生理取每性别/经历组4只，多细胞来自同一动物，不等于相同数量的独立动物。",
    "finding": "无酒精经历时，DMS CP-AMPAR拮抗只在早期15分钟增加混合酒精摄入，两小时总量无显著改变。酒精经历后SPN显示更强NASPM敏感性及内向整流，但整流主要关联酒精经历，不显著预测奎宁抵抗程度。雌性酒精经历组DMS和DLS GluA1/A2比值与混合酒精摄入相关；两组平均蛋白量/比值并无普遍显著差异。",
    "novelty": "揭示局部受体行为效应与SPN可塑性之间并不简单同向，不能概括为DMS退出、DLS接管。起始阶段的药理因果证据不能推广为已在形成抵抗后验证必要性；行为效应涉及哪类细胞仍未知，未区分D1/D2 SPN，未直接检验DLS因果作用。GluA1/A2比值是CP-AMPAR线索而非直接受体组成证明；部分相关仅趋势（如水经历DMS GluA1校正后p=0.06）。正文/图注部分统计检验名称与脑区取样措辞不一致，未取得原数据前不自行纠正。",
    "scope": "已实际读完正式网页Abstract、Introduction、全部Methods、Results、Discussion及主图1–4全部图注，核对行为时窗、饮酒经历、细胞/动物层级和药理因果范围。未逐幅审计原始轨迹、重算统计或重跑分析；补充图及全部关联材料未逐份读完，附件状态不升级。",
    "bodyStatus": "targeted_reviewed"
  },
  {
    "pmid": "40890095",
    "url": "https://www.nature.com/articles/s41467-025-62908-2",
    "circuit": "Drosophila dorsal-cluster/LC14 neurons projecting to contralateral medulla and lobula, with Mirana–Pink1-dependent mitochondrial regulation; complementary TZAP studies in rat hippocampal cultures.",
    "circuitZh": "果蝇背侧簇/LC14神经元至对侧视髓及视叶的投射，受Mirana–Pink1相关线粒体调节；大鼠海马培养神经元提供TZAP功能的补充证据",
    "methodsText": "结合果蝇细胞簇激光显微切割转录组与74个候选基因筛查，使用阶段特异的功能降低、遗传恢复、神经元形态和线粒体成像、突触释放读出及跨突触标记，并测量自由行走的物体定向。哺乳动物部分采用COS7细胞及雌雄混合来源的大鼠原代海马培养，测量线粒体形态、钙、ATP和谷氨酸释放。转录组保留6个DCN混合样本、2个区域对照；行为对照125只、实验135只，光学对象数不等于独立动物数。",
    "finding": "短暂发育期Mirana降低可导致长期线粒体延长、部分视髓投射减少、释放读出和下游标记下降，并损害物体定向；成年期降低未重现相同形态表型。恢复Pink1可恢复线粒体大小、下游标记和轴突数量，但Pink1单独降低并未减少视髓轴突。大鼠培养中TZAP降低伴谷氨酸释放、活动相关线粒体钙摄入和ATP补偿减弱，支持发育期细胞代谢调节与后续功能的联系。",
    "novelty": "把发育期转录时序、线粒体稳态和明确视觉投射的成熟联系起来。DCN转录组可能混入邻近细胞，ChIP证据来自整只果蝇或非神经细胞，不能视为已直接证明DCN内逐靶点结合。下游标记会受活动影响，其下降不能单独量化真实突触丢失；释放、行为和恢复实验提供互补支持。多个下游基因效应不同、线粒体自噬未显著改变，不能将全部表型归结为单一清除机制。培养中的功能同源不等于已证明人脑发育或疾病机制。正文中部分图号、ChIP参考基因组及统计方法表述不一致，未核验全部附件前保留疑点。",
    "scope": "实际分块读完正式期刊全部Introduction、Results、Discussion、Methods（含动物/培养模型、转录组与ChIP分析、成像、统计及排除标准）和主图1–8图注。未重跑组学分析、统计或逐一重审原始图像；关联补充图、全部表格、Reporting Summary及Source Data尚未逐份全部核验，附件状态不升级。",
    "bodyStatus": "targeted_reviewed"
  },
  {
    "pmid": "41857244",
    "url": "https://www.nature.com/articles/s42003-026-09866-7",
    "circuit": "Local excitatory/inhibitory synaptic inputs to layer-3 pyramidal neurons in macaque ACC area 24 and LPFC area 46 under cholinergic modulation, paired with CHRM1–4 cell-type expression profiles.",
    "circuitZh": "猕猴ACC第24区及LPFC第46区第3层锥体细胞的局部兴奋/抑制输入及胆碱能调节，结合CHRM1–4细胞类型表达谱",
    "methodsText": "14只成年恒河猴组织用于不同子实验；单核转录组为4只雄性猴的ACC 9,195个核和LPFC 8,147个核，结合4只猴的受体蛋白/原位RNA联合组织学。脑片电记录与棘形态分析来自9只猴，比较第3层锥体细胞胆碱能激动前后及部分洗脱条件：ACC兴奋/抑制电流分别20/16个细胞，LPFC分别14/10个。各技术样本与亚区不完全相同，不能把核数或细胞数当作动物数。",
    "finding": "单核数据以CHRM3表达最广，组织学却显示m1蛋白较强，提示RNA与蛋白及亚细胞定位并不一致；CHRM2偏向深层兴奋性及PVALB抑制细胞。ACC受体阳性群体相对富集可塑性相关转录特征。非选择性胆碱能激动降低ACC兴奋性电流频率并提高抑制性频率，使其估算E:I电荷比低于LPFC；LPFC主要表现为抑制性电流幅度下降。两区均出现棘亚型/尺寸变化，但未直接测量在体学习或认知改善。",
    "novelty": "整合灵长类细胞类型组学、RNA/蛋白定位和局部微环路生理，显示ACC与LPFC的调节差异。激动剂同时作用于多类胆碱能受体，未用亚型选择性实验确定各CHRM的因果贡献，也未测定每个记录细胞的受体组合。核内信号不等于已直接证明成熟RNA滞留；抗体竞争未完全消除信号，适合解释相对模式而非绝对蛋白含量。组学仅4只雄性，生理/形态子组小且洗脱异质；RNA采样与电记录所在亚区不同。棘类型阈值与部分统计术语在正文中存在重叠/不一致，待原始附件和代码核对。",
    "scope": "实际分块读完正式期刊全部Introduction、Results、Discussion、Methods（含对象、核质控、组织学验证、电记录、棘分类、统计及排除标准）及主图1–6图注。未独立复算差异表达或生理统计，未逐一重审原始图像；Supplementary Information、Supplementary Data 1–9及Reporting Summary未逐份全部核验，附件状态不升级。",
    "bodyStatus": "targeted_reviewed"
  },
  {
    "pmid": "42946736",
    "url": "https://www.nature.com/articles/s41467-026-77949-4",
    "circuit": "Glutamatergic Bar-Penk neurons → lumbosacral DGC/IML networks controlling external urethral sphincter relaxation, with inputs from PAG, hypothalamic and other state-related regions.",
    "circuitZh": "谷氨酸能Bar-Penk神经元→腰骶髓DGC/IML网络，参与尿道外括约肌松弛，并接收PAG、下丘脑及其他状态相关脑区输入",
    "methodsText": "小鼠研究重分析18雄/21雌来源的既有单核转录组，最终60,135个核、其中13,076个用于候选谷氨酸能群体细分；结合原位表达、解剖投射/输入定位、清醒群体光学记录与膀胱压力/排尿热成像，以及Bar-Penk胞体和脊髓投射群体的功能操控、括约肌肌电和细胞群去除。生理光学记录、光刺激和输入定位主要在雄性中完成，不能视为每项实验均在两性重复。",
    "finding": "Bar-Penk约占Bar神经元五分之一，与Crh群体重叠较少；其下行终末相对偏向DGC。活动与排尿同步但不先于膀胱压力上升；雄性Bar-Penk胞体光刺激抑制括约肌肌电，通常不升高膀胱压力。持续激活在雄性中使每次正常排尿量减少、漏尿增多，正常角落排尿频率未显著变化；脊髓投射群体激活可重现此表型。去除该群体未破坏基础排尿，却减少优势雄鼠对雌鼠气味的尿液标记并延长启动时间。",
    "novelty": "把转录亚群与中枢—脊髓—外周肌肉功能联系起来，区分出口控制与膀胱收缩。雌性激活组未见同样行为变化，但现有聚类/解剖并未直接证明性别特异细胞类型或通路；跨性别的具体差异来源仍未知。Bar-Penk经DGC抑制性中继控制运动神经元属于结合解剖和既往知识的解释，未逐对确认全部中继及递质作用。光刺激为Bar胞体层级，不能误写成选择性脊髓终末操控；前脑输入定位不等于该输入已被功能验证。关键肌电实验仅3只、光学记录4或6只，事件数非独立动物数；仅预先筛选的优势雄鼠用于标记任务，不能外推所有动物或全部自主排尿。正文末统计概述称均用非参数检验，但图3标注ANOVA，保留报告口径疑点。",
    "scope": "实际读完正式网页全部Introduction、Results、Discussion及完整Methods（包括转录组质控、各功能实验、记录分析、解剖定量和统计说明），以及主图1–8全部图注。区分核/动物/排尿事件样本层级、一般排尿与标记、性别分组、胞体与投射群体操控，以及已证实与假说性中继。未重跑单核聚类或统计、未重新分析原始图像；补充图表、视频、Source Data和Reporting Summary未逐份读完，附件状态不升级。",
    "bodyStatus": "targeted_reviewed"
  },
  {
    "pmid": "32060036",
    "url": "https://www.eneuro.org/content/7/2/ENEURO.0494-19.2020",
    "circuit": "Pirt/5-HT3/TRPV1/Tac1-defined vagal sensory subsets → NTS subnuclei, paratrigeminal complex, area postrema and sparse dorsal motor vagal projections; lung-associated TRPV1/Tac1 afferents preferentially reach caudal medial/dorsal NTS.",
    "circuitZh": "Pirt/5-HT3/TRPV1/Tac1标记的迷走感觉亚群→孤束核亚核、三叉旁复合体、最后区及少量迷走背运动核投射；肺相关TRPV1/Tac1传入偏向尾侧内/背侧孤束核",
    "methodsText": "6–8周龄雌雄小鼠，结合四类遗传报告、成年期亚群与器官相关示踪、组织学和透明化三维成像。细胞直径比较用ANOVA及多重比较；代表性神经节图每品系3只，延髓序列各5–8只。器官相关标记稀疏，阳性样本为TRPV1组5/6只、Tac1组3/3只，不能把标记到的细胞数视为全部传入总数。",
    "finding": "TRPV1相关传入偏向尾侧内/背侧NTS，缺乏TRPV1标记的传入更多分布在同侧较吻侧及腹/外侧NTS；部分Tac1相关迷走输入可到NTS与三叉旁复合体。肺相关TRPV1/Tac1稀疏标记主要位于尾侧NTS，在本实验中未发现三叉旁复合体投射，不能把未检出当作绝对不存在。",
    "novelty": "将亚群、器官来源与延髓投射位置对应。永久遗传报告可保留发育期短暂表达，不能直接当作成年表达；小鼠颈静脉/结状神经节融合，分界含主观判断。示踪效率及稀疏抽样限制阴性结论；胞质标记不能严格区分经过轴突与终末，近邻膨体不等于已证明突触或功能连接。该文主要是解剖研究，未新测反射功能或行为因果。",
    "scope": "实际读完全部Introduction、Materials and Methods、Results、Discussion及主图1–20图注；核对发育表达、成年标记、器官抽样和轴突/终末边界。未逐幅复核全部原图或独立复算统计，全部关联附件未核验完成，附件状态保持不变。",
    "bodyStatus": "targeted_reviewed"
  },
  {
    "pmid": "42946713",
    "url": "https://www.nature.com/articles/s41467-026-77883-5",
    "circuit": "Cone → horizontal-cell feedback → ON/OFF bipolar cells → parasol/midget retinal ganglion cells, producing opposite surround-texture modulation in primate retina.",
    "circuitZh": "视锥→水平细胞反馈→ON/OFF双极细胞→伞状/侏儒型视网膜神经节细胞，在灵长类视网膜产生相反的周边纹理调节",
    "methodsText": "两种猕猴的离体周边视网膜，覆盖Macaca nemestrina及Macaca mulatta、雌雄均有。比较自然图像、亮度匹配周边与平衡光栅下的神经节细胞放电、水平细胞电位和双极/神经节细胞突触输入；结合可逆药理对照及一维感受野模型。各实验按细胞数报告，不将细胞/图像数量当作独立动物数。",
    "finding": "周边纹理通常增强ON伞状/侏儒型细胞反应而抑制OFF细胞，差异已体现在突触输入。水平细胞对平衡光栅产生非线性去极化；减弱其反馈后周边纹理效应降低，而广泛抑制无长突细胞相关信号后ON纹理响应仍存在。模型显示ON样网络更偏纹理区域整合、OFF样网络更偏纹理边界。",
    "novelty": "把经典周边感受野扩展到非线性纹理编码，并以多个层次记录提供收敛证据。HEPES并非水平细胞特异操控；广泛去抑制同时改变增益，不能据此排除所有无长突细胞贡献。仅周边离体视网膜、有限图像且偏高对比；未随机化或盲法，也未预先估算样本量。纹理边界功能主要由简化模型展示，尚未验证下游皮层或视觉行为因果。",
    "scope": "实际读完全部Introduction、Results、Discussion、Methods及主图1–8图注和正文模型说明；核对物种、周边视网膜、药理非特异性及统计设计限制。未重跑模型或审计全部原始轨迹，Reporting Summary与全部关联资料未逐份读完，附件状态不升级。",
    "bodyStatus": "targeted_reviewed"
  }
];
const methodAdditions={
  "33767348": [
    "Optical recording of neural activity",
    "Electrophysiological recording",
    "Neuroanatomical tract-tracing techniques",
    "Histology and structural imaging",
    "Optogenetics",
    "Chemogenetics"
  ],
  "40890095": [
    "Optical recording of neural activity",
    "Physical stimulation",
    "Behavioral assays",
    "Neuroanatomical tract-tracing techniques"
  ],
  "41857244": [
    "Pharmacological perturbation"
  ],
  "42862624": [
    "Histology and structural imaging"
  ],
  "42864341": [
    "Optical recording of neural activity",
    "Chemogenetics",
    "Electrophysiological recording",
    "Histology and structural imaging",
    "Optogenetics"
  ],
  "42875411": [
    "Electrophysiological recording",
    "Histology and structural imaging",
    "Neuroanatomical tract-tracing techniques",
    "Chemogenetics"
  ],
  "42946713": [
    "Pharmacological perturbation"
  ],
  "42946736": [
    "Optical recording of neural activity",
    "Histology and structural imaging"
  ]
};
for(const row of rows){
 const p=window.CIRCUIT_PAPERS.find(x=>x.pmid===row.pmid);if(!p)throw new Error('Missing priority paper '+row.pmid);
 const {url,scope,bodyStatus,...fields}=row;
 Object.assign(p,fields,{reviewStatus:'full',reviewLevel:'full',verifiedOn:'2026-11-01',reviewSource:url,
 mainTextVerification:{status:bodyStatus,checkedOn:'2026-11-01',source:url,scope},
 reviewNote:scope+' 本批完成科学正文及主图图注阅读，不代表独立复现或全部补充材料核验。'});
 p.reviewSources=p.reviewSources||[];p.reviewSources.push({label:'本批实际阅读的正式科学正文及主图图注',url});
 p.methods=Array.from(new Set([...p.methods,...(methodAdditions[p.pmid]||[])]));
 if(p.pmid==='40890095'){
  p.methods=p.methods.filter(x=>x!=='Electrophysiological recording');
  p.species=Array.from(new Set([...p.species,'Rat (Rattus norvegicus)']));
  p.behaviors=Array.from(new Set([...p.behaviors,'Sensory processing','Motor behavior']));
 }
 if(p.pmid==='42862624')p.behaviors=Array.from(new Set([...p.behaviors,'Ingestive behavior']));
}
const formal=window.CIRCUIT_PAPERS;
window.PRIORITY_BODY_CONTINUATION={checkedOn:'2026-11-01',bodyCompleted:rows.map(x=>x.pmid),supplementCompleted:[],remainingPriority:0,formalTotal:formal.length,formalBodyCompleted:formal.filter(x=>x.mainTextVerification?.status==='targeted_reviewed').length,formalBodyIncomplete:formal.filter(x=>x.mainTextVerification?.status!=='targeted_reviewed').length,formalSupplementIncomplete:formal.filter(x=>x.supplementVerification?.status!=='reviewed').length};
window.PRIORITY_BODY_REVIEW.remainingPriority=0;
window.BODY_QUEUE_REVIEW.bodyCompleted.push(...rows.map(x=>x.pmid));
})();
/* Translate existing English prose only. No new reading or verification upgrade. */
(() => {
const patches={
 '42951971':{
  methodsText:'电子显微镜与连接组分析；计算建模与分析；光遗传学；行为测定。',
  finding:'连接组约束的模拟筛选出一个三神经元节律发生器；光遗传激活实验确认，模型预测的DNb08下行通路能够驱动节律性腿部运动。',
  novelty:'在四个连接组的模拟中，该最小环路具有必要性和充分性；所述行为光遗传验证针对的是另一条DNb08通路，完整三细胞中央模式发生器仍是候选环路。'},
 '42952178':{
  methodsText:'神经活动光学记录；化学遗传学；药理干预；遗传与分子方法；行为测定。',
  finding:'光纤记录、投射选择性操控及受体敲低，将丙泊酚诱导的恐惧减弱与再巩固相关的mPFC D2→BLA传递受抑制联系起来。',
  novelty:'摘要支持以明确投射为基础的因果机制，但全身给药及局部受体药理作用可能涉及其他靶点；正式正文与全部补充对照尚未核验。'},
 '42949232':{
  methodsText:'电生理记录。',
  finding:'全细胞、成对及在体记录显示，出生时已存在兴奋性输入；前馈抑制在出生后第一周较弱且延迟出现，至第二周逐渐成熟。',
  novelty:'指出内嗅皮层对快放电中间神经元的驱动较弱，以及中间神经元→锥体细胞连接较少，是发育中的潜在瓶颈；对稀疏编码的影响属于提出的解释，未直接通过行为实验检验。'},
 '42949966':{
  methodsText:'物理刺激；遗传与分子方法；电生理记录；组织学与结构成像；行为测定。',
  finding:'抑制神经发生阻断了深部脑刺激相关的记忆改善；刺激还改善MeCP2缺失新生齿状回颗粒细胞的树突生长、突触形成、可塑性及延迟的GABA作用极性转换。',
  novelty:'在Rett综合征模型中将慢性刺激与依赖神经发生的环路整合联系起来；摘要尚未确定哪些穹隆纤维或下游靶点分别介导这些效应。'},
 '42951206':{
  methodsText:'行为测定；磁共振与功能神经成像；遗传与分子方法；组织学与结构成像。',
  finding:'运动增强了营养物诱导的摄食抑制，改变全脑PET反应，并选择性增强了新识别的FIBCD1脑干细胞群的激活。',
  novelty:'将运动适应与明确的内脏响应细胞群联系起来；人类证据主要涉及解剖及全基因组关联研究的相关性，摘要并未确立其传入通路或FIBCD1神经元的因果必要性。'},
 '42950984':{
  methodsText:'遗传与分子方法；组织学与结构成像；行为测定。',
  finding:'POMC细胞选择性TRPV4缺失加重高脂饮食下的过量摄食和肥胖；细胞实验将TRPV4激活与钙依赖的线粒体自噬及POMC活动受损联系起来。',
  novelty:'在经典稳态环路中提供细胞类型选择性的遗传和分子证据，但未检验明确的POMC输出通路，体外机制仍需在体环路层面的确认。'},
 '42951961':{
  methodsText:'电生理记录；遗传与分子方法；组织学与结构成像。',
  finding:'VAMP7向质膜的递送减少后续递质释放，并在多类兴奋性突触中限制FOS阳性群体的募集。',
  novelty:'揭示感知活动水平的突触前稳态机制；对环路稀疏性的推广依据多类突触及FOS读出，尚非行为定义的投射环路验证。'},
 '42949914':{
  methodsText:'遗传与分子方法；行为测定。',
  finding:'活动标记与多组学分析显示，记忆痕迹细胞特异的甲基化程序可被睡眠剥夺部分逆转；在整个BLA或痕迹细胞中特异敲低Mid1均损害记忆巩固。',
  novelty:'将单一细胞群的表观组学与选择性功能干预联系起来；除经检验的Mid1靶点外，甲基化动态主要仍为关联证据，未测量更广泛的环路连接。'},
 '42945321':{methodsText:'增强子捕获；免疫组织化学；甲虫Brainbow稀疏标记；三维重建；递质标志物共定位。'},
 '42946790':{
  methodsText:'电生理记录；行为测定；计算建模与分析。',
  finding:'行为小鼠的群体记录揭示了相互解耦的时间与情境共活动维度，支持将既有知识迁移到新情境。',
  novelty:'提出表征几何的环路基础；归因于抑制及输入驱动细胞集合的因果贡献，仍需结合完整操控设计和模型细节核对。'},
 '42945237':{
  methodsText:'遗传与分子方法；电生理记录；组织学与结构成像。',
  finding:'通过孔道突变型GluRIIC恢复突触后钙内流，可阻断持续性突触前稳态增强，即使量子大小仍降低、突触结构未改变。',
  novelty:'区分钙内流减少与量子大小降低在触发突触前稳态增强中的作用；从幼虫神经肌肉接头推广至脊椎动物或神经元间环路，尚未经过检验。'},
 '42946148':{
  methodsText:'电生理记录；遗传与分子方法；行为测定。',
  finding:'Kctd12缺失未改变外周听阈，却削弱车轮细胞的GABAB反应，增强下丘自发及声音诱发活动，并产生耳鸣样行为读出。',
  novelty:'将分子增益控制机制定位至明确的抑制性细胞类型；其间的背侧耳蜗核→下丘通路，以及间隙前脉冲抑制作为耳鸣证据的有效性，均需谨慎解释。'},
 '42945962':{
  methodsText:'电生理记录；光遗传学；化学遗传学；神经解剖示踪；遗传与分子方法；行为测定。',
  finding:'Tau/Kcnma1相关的CART神经元兴奋性降低可预测注意功能下降；而与个体特质相关的mPB→EW物质P通路激活，在具有韧性的亚群中维持功能。',
  novelty:'整合细胞易损性与代偿性投射机制；韧性亚组划分，以及从小鼠环路检验到人类预测性观察的转换，仍需全文核验。'},
 '42944551':{
  methodsText:'遗传与分子方法；电生理记录；行为测定。',
  finding:'星形胶质细胞选择性Orai1缺失阻止损伤诱发的脊髓背角突触增强，并减轻雄性而非雌性的机械性痛觉超敏。',
  novelty:'将胶质细胞钙信号和免疫代谢与局部伤害感受环路联系起来，显示性别依赖的行为效应；介导星形胶质细胞至神经元作用的具体分子尚未逐一确立。'},
 '42946276':{
  methodsText:'电生理记录；计算建模与分析。',
  finding:'频谱—空间广义线性模型可恢复模拟中的已知真实关系，并在25名帕金森病患者的术中记录中识别出任务依赖的皮层—丘脑底核耦合。',
  novelty:'相较成对相位—振幅耦合，改善了耦合来源的归因，但主要仍属分析方法验证；观察到的耦合是统计关系，并不证明定向突触传递。'},
 '42927475':{methodsText:'膜靶向跨突触示踪；fMOST全脑成像；双重重组酶TVA标记。'},
 '42925997':{methodsText:'患者来源诱导多能干细胞分化；钙成像；图论分析。'},
 '42925996':{methodsText:'人类知觉评分；单神经元光学记录；表征距离分析。'},
 '42912997':{methodsText:'脑电、肌电及呼吸监测；光纤记录；投射特异光遗传操控；化学遗传学；顺行示踪；脑片膜片钳；CRISPR敲低。'},
 '42912442':{methodsText:'在体弥散磁共振；纤维追踪推导的连接分析；聚类与梯度映射；跨数据集重复验证。'},
 '42925625':{methodsText:'具有生物学结构约束的基底节环路模拟；渐进性多巴胺耗竭分析。'},
 '42914690':{methodsText:'10 Hz重复经颅磁刺激；治疗前后弥散张量纤维追踪；低阶与高阶连接分析；图论及基于网络的统计。'},
 '42904774':{methodsText:'时空吸引子环路；以突触连接嵌入环境结构；任务训练的递归神经网络。'},
 '42904408':{methodsText:'30天纵向钙成像；听觉辨别性恐惧学习；群体相似性分析；广义线性建模。'},
 '42736025':{methodsText:'单核转录组整合；亚型特异投射绘图；化学遗传刺激；潜水反射测定。'},
 '42900288':{methodsText:'计算建模与分析；物理刺激；电生理记录。'},
 '42901441':{methodsText:'磁共振与功能神经成像；计算建模与分析。'},
 '42902516':{methodsText:'禁食小鼠的恐惧条件化；化学遗传学；神经解剖分析；CB1R分子操控。'},
 '42935969':{
  methodsText:'神经活动光学记录；药理干预；行为测定。',
  finding:'光纤记录、分离奖励因素的对照及局部D1受体拮抗结果，将伏隔核内侧壳部多巴胺信号与合作成功联系起来，其作用超出外部奖励递送本身。',
  novelty:'通过对照任务区分合作相关多巴胺瞬变与奖励相关信号；局部受体阻断支持其对任务成功的必要性，但未确定多巴胺输入来自哪条投射。'},
 '42896546':{methodsText:'遗传与分子方法；电子显微镜与连接组分析；行为测定。'},
 '42897155':{methodsText:'电生理记录；物理刺激；药理干预；计算建模与分析。'},
 '42897757':{methodsText:'磁共振与功能神经成像；计算建模与分析。'},
 '42893779':{methodsText:'磁共振与功能神经成像；计算建模与分析。'},
 '42939370':{
  methodsText:'计算建模与分析。',
  finding:'模拟显示，各层仍保留可解码的输入噪声频谱斜率；递归连接控制信号向第4层以外传播，而不包含细胞动力学的前馈模型无法支持解码。',
  novelty:'采用生物启发架构区分输入特征的继承与递归传播；结果全部来自模拟，未研究实验生物，因此物种留空。'},
 '42880257':{methodsText:'光遗传学；电子显微镜与连接组分析；遗传与分子方法；行为测定。'},
 '42791186':{methodsText:'电生理记录；药理干预；遗传与分子方法；计算建模与分析。'},
 '42894878':{methodsText:'神经活动光学记录；组织学与结构成像；计算建模与分析。'},
 '42922813':{methodsText:'静息态功能磁共振；独立成分分析；动态功能网络连接；图论分析。'},
 '42785489':{methodsText:'静息态功能磁共振；种子点功能连接；滑动窗口动态分析；频谱动态因果建模。'},
 '42777715':{methodsText:'跨突触绘图；成对电生理记录；受体亚基消融与救援；味觉驱动行为测定。'}
};
let records=0,fields=0;
for(const p of [...window.CIRCUIT_PAPERS,...(window.CANDIDATE_CONTENT_SUMMARIES||[])]){
 const patch=patches[p.pmid];if(!patch)continue;let changed=false;
 for(const [key,value] of Object.entries(patch)){
  if(p[key]&&!/[\u4e00-\u9fff]/.test(p[key])){p[key]=value;fields++;changed=true;}
 }
 if(changed)records++;
}
window.DETAIL_TRANSLATION_B_REPORT={checkedOn:'2026-11-01',records,fields,verificationChanged:false,candidateOrder:['42951971','42952178','42949232','42949966','42951206','42950984','42951961','42949914','42945321','42946790','42945237','42946148','42945962','42944551','42946276','42927475','42925997','42925996','42912997','42912442','42925625','42914690','42904774','42904408','42736025','42900288','42901441','42902516','42935969','42896546','42897155','42897757','42893779','42939370','42880257','42791186','42894878','42922813','42785489','42777715','42939516','42753729','42749812','42893998','42894002','40369077','40112060','39806576','39877906','37572660','37141366','35831500','35809573','35662413','34793692','34214470','33239786','32682966','32187527']};
})();

/* Faithful translation of existing English detail fields only.
   No new literature verification or verification-state changes. */
(() => {
const translations={
 '42939516':{
  methodsText:'光遗传学；电生理记录；神经解剖示踪技术；行为测定。',
  finding:'衰老保留了常规PV抑制作用，但显现出依赖谷氨酸受体的网络反应，并增强了PV活动对皮质脊髓通路肌电输出的募集。',
  novelty:'揭示随年龄变化的网络重组，而非单纯抑制减弱；具体突触拓扑，以及这种变化属于代偿还是适应不良，仍未明确。'
 },
 '42753729':{methodsText:'神经活动光学记录 · 行为测定 · 组织学与结构成像'},
 '42749812':{
  methodsText:'Emx1-Cre/Esco2介导的皮层缺失；人源皮层类器官异种移植；顺行荧光标记及单步逆行示踪；弥散加权成像（DWI）纤维追踪；移植物整体GCaMP成像；32通道局部场电位（LFP）；单核RNA测序/MERFISH；MoSeq及定向行为测定。',
  finding:'缺乏大脑皮层的小鼠丢失了大多数新皮层/海马谷氨酸能细胞类别。采用4个人源皮层类器官移植后，29只小鼠中有86.2%观察到移植物存活；在7只小鼠的子样本中，移植物约占皮层组织体积的91.9%。3只小鼠的逆行示踪显示，宿主输入主要来自古皮层、丘脑及苍白球；在所检查的3只小鼠中均发现稀疏的人源移植物投射到达颈髓。移植物整体钙活动和LFP呈现发育中网络样的同步爆发，钙活动爆发与口面运动相关。XCX小鼠的Y迷宫表现高于机会水平，但未证明移植物神经元对所测行为具有必要性或充分性。',
  novelty:'在皮层缺失小鼠中建立了具有解剖及生理整合的大规模人源皮层移植物。主要局限包括类器官处于早期/未成熟阶段，层状、区域及抑制性组织不完整，示踪/记录仅涉及3只动物，小鼠与人类发育速率不匹配，以及缺少通路特异的记录或干预。DWI反映组织微结构，不能作为轴突连接的直接证明；逆行与顺行标记显示解剖可达性，但不等于功能性突触效能。缺氧相关步态变化选择性见于XCX小鼠，但不能据此确定具体移植物环路。'
 },
 '42893998':{methodsText:'神经活动光学记录 · 电生理记录 · 行为测定'},
 '42894002':{methodsText:'神经活动光学记录 · 行为测定 · 计算建模与分析'},
 '40369077':{methodsText:'遗传与分子方法 · 行为测定'},
 '40112060':{methodsText:'电镜与连接组学 · 化学遗传学 · 组织学与结构成像 · 计算建模与分析'},
 '39806576':{methodsText:'磁共振与功能神经成像 · 计算建模与分析'},
 '39877906':{methodsText:'电生理记录；药理干预；遗传与分子方法；组织学与结构成像'},
 '37572660':{methodsText:'遗传与分子方法 · 行为测定'},
 '37141366':{methodsText:'遗传与分子方法 · 行为测定 · 组织学与结构成像'},
 '35831500':{methodsText:'神经活动光学记录 · 电镜与连接组学 · 遗传与分子方法 · 行为测定'},
 '35809573':{methodsText:'遗传与分子方法 · 行为测定 · 组织学与结构成像'},
 '35662413':{methodsText:'遗传与分子方法 · 行为测定'},
 '34793692':{methodsText:'光遗传学 · 化学遗传学 · 神经活动光学记录 · 电生理记录 · 行为测定'},
 '34214470':{methodsText:'神经活动光学记录 · 光遗传学 · 行为测定 · 计算建模与分析'},
 '33239786':{methodsText:'遗传与分子方法 · 行为测定'},
 '32682966':{methodsText:'遗传与分子方法；组织学与结构成像；行为测定'},
 '32187527':{methodsText:'遗传与分子方法 · 行为测定'}
};
const all=[...(window.CIRCUIT_PAPERS||[]),...(window.CANDIDATE_CONTENT_SUMMARIES||[])];
for(const [pmid,fields] of Object.entries(translations)){
 for(const p of all.filter(p=>String(p.pmid||p.id)===pmid)){
  for(const [field,zh] of Object.entries(fields)){
   // Do not overwrite an existing Chinese detail, including later source patches.
   if(p[field]&&!/[\u4e00-\u9fff]/.test(p[field]))p[field]=zh;
  }
 }
}
})();


/* Actual completion of formally listed supplements, 2026-11-05. */
(() => {const rows=[{"pmid":"42946699","source":"https://www.nature.com/articles/s41398-026-04312-y","title":"A canonical microcircuit for estimating Excitation/Inhibition (E/I) balance.","officialManifestConfirmed":true,"manifestEvidence":"research/material-2026-11-03-d.json中已从正式发表页确认的6 CSV与1 DOCX清单；本轮逐份取得并阅读同一完整清单。再次直连正文页面未及时返回，不声称本轮重新成功获取清单页。","manifestScope":"Supplementary Tables S1–S6及Supplementary Material，共7份正式附件；外链代码和原始EEG不属于本次已读完的正式附件范围。","supplementStatus":"reviewed","files":[{"name":"Supplementary Table S1","url":"https://static-content.springer.com/esm/art%3A10.1038%2Fs41398-026-04312-y/MediaObjects/41398_2026_4312_MOESM1_ESM.csv","format":"CSV","bytes":10072,"sha256":"3d20af1544e3b15cea26103a5a7868480eb2f945053ecf3fae8a83d466934242","status":"reviewed","rows":357,"readScope":"完整解析357行与全部5列，检查每一数值、固定/自由标记、参数名称及顺序；阅读paired-click范式全部非零/自由参数和固定零项，区分fx与gx及ep_gm/cp_gm。","notes":"ep_gm为总体平均模型的后验参数；cp_gm为每参数标量而非完整参数间协方差矩阵。固定的-32等为模型约束，不可当作直接测得的负突触强度。"},{"name":"Supplementary Table S2","url":"https://static-content.springer.com/esm/art%3A10.1038%2Fs41398-026-04312-y/MediaObjects/41398_2026_4312_MOESM2_ESM.csv","format":"CSV","bytes":10095,"sha256":"d3d94baf37b0e55c44f175996e6add3becb046f3295e75012126a5ab0cb0bd12","status":"reviewed","rows":357,"readScope":"完整解析357行和全部5列；阅读passive oddball范式全部自由/非零参数及固定零项，与S1–S6参数顺序和固定标记交叉检查。","notes":"右A1固定Lpos坐标第二分量为-14；若正文显示+14，需回查正式正文及代码才能解决符号差异，不能自行更正原表。"},{"name":"Supplementary Table S3","url":"https://static-content.springer.com/esm/art%3A10.1038%2Fs41398-026-04312-y/MediaObjects/41398_2026_4312_MOESM3_ESM.csv","format":"CSV","bytes":10102,"sha256":"a1900d1481ca05e6a6de55fb18883a134d5f7e31809dbb6a85e75d82cbd99203","status":"reviewed","rows":357,"readScope":"完整解析357行和全部5列；阅读active oddball范式全部自由/非零参数及固定零项，核对总体平均后验与S6参与者统计为不同层级摘要。","notes":"参数估计依赖模型及范式，不能由单一数值直接推出受体实测量或行为因果效应。"},{"name":"Supplementary Table S4","url":"https://static-content.springer.com/esm/art%3A10.1038%2Fs41398-026-04312-y/MediaObjects/41398_2026_4312_MOESM4_ESM.csv","format":"CSV","bytes":10026,"sha256":"16280e305b8ca4af74b478dbdb201dbc7a2fd9ec7bf8ae2dfabf048589f69b09","status":"reviewed","rows":357,"readScope":"完整解析357行和全部5列；阅读paired-click参与者参数均值m及标准差sd，检查数值有限、sd非负、固定项和S1对应关系。","notes":"参与者均值/标准差不等同于总体平均ERP反演所得的后验均值/方差；不能要求其与S1逐项相等。"},{"name":"Supplementary Table S5","url":"https://static-content.springer.com/esm/art%3A10.1038%2Fs41398-026-04312-y/MediaObjects/41398_2026_4312_MOESM5_ESM.csv","format":"CSV","bytes":10077,"sha256":"77d35df264baf3464146d297558d997c10dd75bbb29b81ad14e7956c73b64bd5","status":"reviewed","rows":357,"readScope":"完整解析357行和全部5列；阅读passive oddball参与者m/sd及所有固定项，检查与S2参数命名、位置、固定标记一致。","notes":"右A1位置同S2为[46,-14,8]，保留原表，不以未执行的代码审计推断修正。"},{"name":"Supplementary Table S6","url":"https://static-content.springer.com/esm/art%3A10.1038%2Fs41398-026-04312-y/MediaObjects/41398_2026_4312_MOESM6_ESM.csv","format":"CSV","bytes":10050,"sha256":"a49e0d9a440b3f8b6e6e0c59a73b344350c4edeb06f8b1b09c9d5d81997cbbfc","status":"reviewed","rows":357,"readScope":"完整解析357行和全部5列；阅读active oddball参与者m/sd及所有固定项，检查有限性、非负sd和S3参数映射。","notes":"六表各313个fx、44个gx，288固定和69自由参数；共2142行均检查，未从汇总表反推参与者原始数据。"},{"name":"Supplementary Material","url":"https://static-content.springer.com/esm/art%3A10.1038%2Fs41398-026-04312-y/MediaObjects/41398_2026_4312_MOESM7_ESM.docx","format":"DOCX","bytes":4533954,"sha256":"acb5d061418e2e98af852dbad5ade8cda7f710068d5f797ce5df53440d476dcb","status":"reviewed","pages":10,"readScope":"全部22611字符已读；渲染10页逐页目视核对，包含补充方法、预处理与源定位、积分器、经验先验、参数交互、模型恢复及比较、S1–S4全部面板与图注、完整参考文献。","pageChecks":[{"pages":"1–4","scope":"标题与来源、三范式预处理、源定位的合理性检查用途、积分器、比较和恢复分析的方法说明。","status":"reviewed"},{"page":5,"scope":"经验先验及S1六面板，区分自抑制和细胞兴奋性方向。","status":"reviewed"},{"page":6,"scope":"S2全部六面板及参数交互文字，主动oddball的P3b变化受其他后验参数影响。","status":"reviewed"},{"page":7,"scope":"S3全部六面板，低中高I参数的三名示例参与者；模型恢复和比较结果段。","status":"reviewed"},{"page":8,"scope":"S4全部九面板：保护超越概率、预期频率、恢复混淆矩阵；active范式CMC恢复有0.03误分。","status":"reviewed"},{"pages":"9–10","scope":"全部参考文献与DOI来源。","status":"reviewed"}],"notes":"S4所示E/I模型对选定CMC比较模型的预期频率依次约0.79/0.93/0.98；模型可区分不等于所有参数都可高精度恢复，更不等于疾病诊断特异性或真实微环路被直接证实。"}],"findingAddendum":"补充模拟显示，兴奋性和抑制性参数对听觉诱发反应的影响与其他连接参数相互作用，不能将某一波形成分简单归因于单一细胞群兴奋性。三范式中模型比较支持该E/I模型优于所选经典微环路比较模型，但这是受限模型空间内的相对支持。","methodsAddendum":"已读完六份参数表及十页补充文件。六表共2142行，区分总体平均反演后验与参与者参数均值/标准差；补充文件完整说明预处理、源定位合理性检查、模型比较及模拟恢复。源位置预先固定，低密度通道的源重建不构成独立精确定位证据。","noveltyAddendum":"创新在于为三种听觉范式提供可比较的生物学约束E/I参数框架，并展示参数交互与模型可辨识性。局限是模拟恢复依赖所设模型、噪声与先验；模型恢复和参数恢复必须分别解读，不能据优良的模型区分表现消除个别参数恢复较弱的问题。","remaining":"正式附件阅读已完成；外链代码、逐参与者原始EEG及完整参数间协方差未作独立复算。源坐标潜在符号差异需结合正文原文/实现另核，保留疑点而不修改原表。"}];for(const r of rows){const p=window.CIRCUIT_PAPERS.find(x=>x.pmid===r.pmid);if(!p)continue;p.supplementVerification={status:r.supplementStatus,checkedOn:'2026-11-05',source:r.source,note:r.manifestEvidence+' '+r.manifestScope+' '+r.remaining,files:r.files};p.methodsText+=' '+r.methodsAddendum;p.finding+=' '+r.findingAddendum;p.novelty+=' '+r.noveltyAddendum;p.reviewSources.push({label:'2026-11-05实际读完全部7份正式附件',url:r.source});}window.NOV5_SUPPLEMENT_REVIEW={completed:rows.map(x=>x.pmid)};})();

/* Follow-up of the November 5 queue; actual readings only. */
(() => {
 const rows=[{"index":40,"pmid":"42813829","url":"https://www.ebi.ac.uk/europepmc/webservices/rest/PMC13625808/fullTextXML","version":"期刊发表版，PMC13625808","bodyStatus":"targeted_reviewed","methodsText":"纵向追踪青少年及其母亲，按母亲抑郁病史招募高、低风险家庭；初始87人，85名青少年有可用的疫情前静息态fMRI，疫情初期随访回应者63名（其中1名由父亲回应，后不纳入母亲数据分析）。计算PCC–ACC与PCC–mPFC两对区域的BOLD功能连接，结合双方自报症状，以结构方程模型区分统计中介与调节。","finding":"较强的疫情前PCC–ACC功能连接调节母亲抑郁病史与青少年疫情初期症状之间的关联；PCC–mPFC未表现出同样的调节，两条连接均未显示中介作用。母亲当期症状在模型中同时呈统计中介与调节，但母亲和青少年的当期症状同期测量。附件中加入头动协变量或剔除头动最大的一例后，整体结论相近。","novelty":"将疫情前默认网络连接、既往家庭风险和疫情初期症状分时采样，可区分统计调节与中介假说。样本量和随访流失限制外推，强PCC–ACC分层的斜率证据接近显著性边界。BOLD相关不证明结构投射或方向，观察设计及同期症状无法推断家庭风险的因果传播；未直接测量养育过程。","circuit":"Pre-pandemic human posterior cingulate–anterior cingulate and posterior cingulate–medial prefrontal resting-state functional connectivity.","circuitZh":"疫情前人类后扣带皮层与前扣带皮层、内侧前额叶皮层的静息态功能连接","scope":"读完期刊发表版的科学正文、图1–2图注、表1–2及局限性，并阅读期刊所列唯一独立补充文件。","supplementStatus":"reviewed","supplementNote":"仅一份期刊附件，已读全文及其中两项敏感性分析；未复算统计。","files":[{"name":"DEV-68-e70209-s001.docx","url":"https://www.ebi.ac.uk/europepmc/webservices/rest/PMC13625808/supplementaryFiles","status":"reviewed","readScope":"全文1页：头动协变量及剔除一名高头动青少年的两组模型，含PCC–ACC、PCC–mPFC和母亲症状效应。"}]},{"index":44,"pmid":"42689766","url":"https://www.ebi.ac.uk/europepmc/webservices/rest/PMC13539657/fullTextXML","version":"期刊发表版，PMC13539657","bodyStatus":"targeted_reviewed","methodsText":"在人类约1月龄婴儿自然睡眠时记录静息态fMRI；142名尝试扫描，94名有可用影像，78名进入完整个案分析。提取伏隔核与腹侧被盖区的BOLD相关，以稳健回归检验其与6月龄照护者报告的高、低强度愉悦的联系，并补充观察者评分分析；模型考虑年龄、性别、头动与可用扫描长度。","finding":"1月龄伏隔核–腹侧被盖区连接越强，照护者报告的6月龄高强度愉悦越低（标准化β=−0.32，95% CI −0.54至−0.10）；低强度愉悦未见显著关联。补充表显示，完整个案和不缩尾分析方向相同，负性情感及观察者评定的整体正性情绪分析不显著。","novelty":"以出生早期的静息态连接纵向关联稍后的婴儿气质，并区分刺激强度。研究未测多巴胺、解剖投射或奖赏强化行为，不能推断连接方向或因果。照护者报告、低强度愉悦量表的较低信度、影像筛除及样本社会经济构成限制结论；观察者编码并非对同一高强度愉悦指标的直接重复。","circuit":"Human infant nucleus accumbens–ventral tegmental area resting-state functional connectivity.","circuitZh":"人类婴儿伏隔核–腹侧被盖区静息态功能连接","scope":"读完期刊发表版的科学正文、图1–2图注、表1–3及期刊所列唯一独立补充文件。","supplementStatus":"reviewed","supplementNote":"期刊附件4页均已核对；未复算统计。","files":[{"name":"DESC-29-e70277-s001.docx","url":"https://www.ebi.ac.uk/europepmc/webservices/rest/PMC13539657/supplementaryFiles","status":"reviewed","readScope":"表S1–S4及表注：完整个案、不缩尾、负性情感、观察者评定正性情绪。"}]},{"index":52,"pmid":"42965149","url":"https://www.ebi.ac.uk/europepmc/webservices/rest/PMC13722008/fullTextXML","version":"期刊发表版，PMC13722008","bodyStatus":"targeted_reviewed","methodsText":"纳入18名颈部肌张力障碍患者，在双侧内侧苍白球深部脑刺激手术前及术后早期（刺激开启）配对测量皮肤静息期，另比较18名匹配健康对照。通过手指感觉输入诱发、拇指肌电记录，估计与Aδ传入相关的脊髓抑制反射的起止潜伏期及持续时间。","finding":"术后皮肤静息期终止潜伏期延长（137.8至145.1毫秒，P=0.009），持续时间亦延长（74.0至83.7毫秒，探索性P=0.0084），起始潜伏期未明显变化。术前、术后指标均未与健康对照显著不同；15名配对病例中，反射指标改变与临床改善无显著相关，不支持称为反射正常化或临床疗效中介。","novelty":"将内侧苍白球刺激与脊髓抑制反射的早期时程变化联系起来。未做停刺激或假刺激对照，围手术期、植入及用药可能混杂；评分者知晓测量时点，随访天数不一，且为小样本单中心研究。提出的苍白球–脑干–网状脊髓调节通路未被直接测量，亦不支持特定递质机制的因果结论。","circuit":"Human globus pallidus internus stimulation and a spinal cutaneous inhibitory reflex; descending pallidal–brainstem–spinal coupling is proposed, not measured.","circuitZh":"人类内侧苍白球刺激与脊髓皮肤抑制反射；苍白球–脑干–脊髓下行联系为推测","scope":"读完期刊发表版科学正文、图1图注及表1a、1b、2、3。","supplementStatus":"pending","supplementNote":"正式文章页面与PMC均未见独立期刊附件（Europe PMC hasSuppl=N）；本轮不计为阅读全部附件。","files":[]},{"index":54,"pmid":"42964836","url":"https://www.ebi.ac.uk/europepmc/webservices/rest/PMC13720825/fullTextXML","version":"期刊发表版，PMC13720825","bodyStatus":"targeted_reviewed","methodsText":"在鸽的视觉丘脑外通路中，将顺逆行解剖示踪、神经元与棘形态重建、在体单细胞视觉感受野记录结合；另用既有鸡单细胞转录组推断配体–受体关系。研究共用40只鸽，关键示踪每组3只，棘形态重建来自3只鸽的14个细胞；感受野比较为E区16个、MVL区24个细胞，不等同于独立动物数。","finding":"内巢皮层（E）到腹外侧中皮层（MVL）的示踪较强，反向较稀疏，部分MVL细胞显示重叠标签，支持双向解剖联系。两区感受野面积未见显著差异，MVL样本的感受野更狭长，轴向在本组更集中；组内方向检验不能独立证明两组离散度不同。转录组提示两方向信号模式不对称，仍属预测。","novelty":"将解剖、细胞形态、视觉生理及独立转录组放在同一双向通路框架内。双向示踪不证明生理反馈或功能突触；跨物种转录组及同源映射不等同于鸽细胞直接测量，SATB1/2共同抗体不能单独证实SATB2特异性。感受野取样动物少、细胞嵌套；图文角度统计和动物数口径存在出入，未擅自统一或复算。","circuit":"Pigeon entopallium ↔ ventrolateral mesopallium tectofugal visual pathway, with stronger forward anatomical labeling and sparse return labeling.","circuitZh":"鸽视觉丘脑外通路的内巢皮层↔腹外侧中皮层；正向示踪较强，回返较稀疏","scope":"读完期刊发表版科学正文、STAR Methods、关键资源表及图1–5图注；未读取独立补充PDF。","supplementStatus":"pending","supplementNote":"期刊列出mmc1.pdf，尚未逐页阅读。","files":[{"name":"mmc1.pdf","url":"https://www.ebi.ac.uk/europepmc/webservices/rest/PMC13720825/supplementaryFiles","status":"pending","readScope":"确认附件入口，未逐页阅读。"}]},{"pmid":"42957619","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC13720093/","source":"https://pmc.ncbi.nlm.nih.gov/articles/PMC13720093/","bodyStatus":"targeted_reviewed","supplementStatus":"reviewed","officialManifestConfirmed":true,"circuit":"Proposed PVN–pituitary POMC/α-MSH–bone marrow myeloid axis under chronic stress, with peripheral CXCL13 and MC5R intervention evidence.","circuitZh":"慢性应激下提出的PVN—垂体POMC/α-MSH—骨髓髓系轴；外周CXCL13及MC5R干预提供部分机制证据","methodsText":"结合UK Biobank人群资料、口腔白斑及鳞癌临床样本，以及雌性小鼠多种肿瘤模型。用PVN活性标记、垂体POMC及血清α-MSH读出神经内分泌变化，并结合流式、组织分析、肿瘤转录组及外周CXCL13中和和MC5R阻断评估免疫改变。","finding":"应激模型中PVN活性标记、垂体POMC与α-MSH升高，同时伴骨髓PMN-MDSC增多、肿瘤免疫微环境变化及肿瘤增长。CXCL13中和部分逆转免疫重塑，MC5R阻断联合PD-1治疗在小鼠模型中表现较强。人群PHQ-4评分与患病及预后相关，不能判定应激先于肿瘤。","novelty":"将压力相关神经内分泌指标与骨髓/肿瘤免疫变化及干预相联系。未直接示踪或选择性操控PVN到垂体的神经连接，也未以垂体特异性POMC干预验证必要性；不宜把整条拟议轴当作已逐段证明的神经通路。UK Biobank单时点PHQ-4是症状代理；组织芯片健康对照数在方法与图5不一致（6对15），应保留疑点。","scope":"实际读取正式PMC全文Introduction、Results、Discussion、Materials and methods及图1–7图注；核对正式期刊唯一SI Appendix，阅读全部18页（S1–S8图及S1–S5表），目视核对图像及回归表，未重跑统计或复核原始图像。","supplementScope":"唯一正式SI Appendix的S1–S8图和S1–S5表全部已读；未复算统计。","files":[{"name":"SI Appendix","url":"https://static-content.springer.com/esm/art%3A10.1038%2Fs41368-026-00468-x/MediaObjects/41368_2026_468_MOESM1_ESM.pdf","format":"PDF","status":"reviewed","bytes":4565204,"pages":18,"sha256":"5a0ec152936f98f94227cd286245addcb9f06f742101757ed59466f920b23202","readScope":"18页全部图表；S1分组显示PHQ-4短期症状阈值，回归表总体分数OR 1.06，CI 1.00–1.12；S2–S5队列记录有缺项，不补值。"}]}];
 const scope={"checkedOn":"2026-11-05","counts":{"included":1,"excluded":3,"pending_scope_review":2},"decisions":[{"pmid":"42960294","decision":"excluded","source":"https://europepmc.org/articles/PMC13718840?pdf=render","reason":"已阅读正式版 Rapid Communication。全外显子测序、细胞系表达验证、斑马鱼整体敲除、视觉运动行为及幼体转录组支持候选基因；作者指出视觉运动反应同时依赖视顶盖与运动系统，不能定位为视网膜异常。文章未记录或干预明确神经元群，也无新神经连线证据。"},{"pmid":"42815997","decision":"pending_scope_review","source":"https://doi.org/10.1016/j.biopsych.2026.08.011","reason":"PubMed XML 仅列 Journal Article，无摘要；期刊全文返回访问验证，DOI、ScienceDirect 和 Elsevier XML 入口仅返回不可用页面。题名可能为评论但不能据此确认，保留待判。"},{"pmid":"42962957","decision":"pending_scope_review","source":"https://doi.org/10.1016/j.biopsych.2026.10.023","reason":"PubMed XML 标为 Letter 且无摘要；期刊全文返回访问验证，DOI、ScienceDirect 和 Elsevier XML 入口仅返回不可用页面。无法区分纯讨论与含原始分析的来信，保留待判。"},{"pmid":"42806524","decision":"excluded","source":"https://europepmc.org/articles/PMC13620200?pdf=render","reason":"核对正式版章节、核心场景构建理论、图注和数据声明。虽然期刊版面标 Research Article，数据声明明确未生成数据；图8有效连接来自已发表的HCP分析，回忆模型模拟结果同样援引2024年论文。本篇为理论综合，未报告新实验或新模拟结果。"},{"pmid":"42967900","decision":"excluded","source":"https://europepmc.org/articles/PMC13724565?pdf=render","reason":"核对正式版方法、图1–7及讨论。海马苔藓细胞的BDNF/雌激素受体表达、分子层信号和发情周期比较为组织学及原位杂交；图7仅为静态c-Fos免疫标记，未见周期差异；细胞轴突来源据既有投射证据解释。没有新示踪、直接活动记录或选择性功能干预，不按环路原始证据纳入。"},{"pmid":"42977916","decision":"included","source":"https://link.springer.com/article/10.1186/s10194-026-02473-1","reason":"正式版方法确认选择性激活第5层 Thy1-ChR2 皮层神经元并光学记录传播性抑制，结合局部场电位验证、药理干预和外周行为测量；仅归类皮层群体及功能效应，不能标作已证明的中枢—外周解剖通路。"}],"included":[{"id":"42977916","pmid":"42977916","title":"PN6047 demonstrates preclinical efficacy in headache models as a novel delta-opioid receptor agonist.","titleZh":"新型δ阿片受体激动剂PN6047在头痛模型中显示临床前疗效","journal":"The Journal of Headache and Pain","date":"2026-08-06","dateLabel":"FIRST PUBLICATION","doi":"10.1186/s10194-026-02473-1","url":"https://pubmed.ncbi.nlm.nih.gov/42977916/","source":"curated","species":["Mouse (Mus musculus)"],"regions":["Other cerebral cortex"],"subregions":[],"behaviors":["Sensory processing"],"methods":["Optogenetics","Electrophysiological recording","Pharmacological perturbation","Behavioral assays"],"category":"Sensory and motor systems","circuit":"Optogenetic recruitment of Thy1-ChR2 layer 5 cortical neurons triggers cortical spreading depression, followed by transient peripheral mechanical hypersensitivity.","circuitZh":"选择性激活Thy1-ChR2皮层第5层神经元引发皮层扩散性抑制，随后出现短暂的外周机械痛敏","methodsText":"在清醒小鼠中选择性光激活表达ChR2的皮层第5层神经元，以内源性光学信号确认皮层扩散性抑制；另在麻醉模型中通过反射成像和局部场电位核对事件，并比较δ阿片受体激动剂对事件与机械痛敏的影响。","finding":"PN6047减少化学诱发的扩散性抑制事件，并提高光诱发事件的阈值；唯一正式附件的补图显示单次事件后双侧后足痛敏于2小时出现、24小时恢复。给药减弱后足痛敏。","novelty":"把皮层细胞群选择性激活与传播事件及行为读出相联。样本较小、创伤后头痛模型仅纳入雄鼠，且药物全身给药；未定位具体受体细胞或证明皮层至外周的神经解剖通路。","reviewStatus":"full","reviewLevel":"full","verifiedOn":"2026-11-05","reviewSource":"https://link.springer.com/article/10.1186/s10194-026-02473-1","reviewSources":[{"label":"正式发表正文","url":"https://link.springer.com/article/10.1186/s10194-026-02473-1"},{"label":"唯一正式补充材料（已读）","url":"https://static-content.springer.com/esm/art%3A10.1186%2Fs10194-026-02473-1/MediaObjects/10194_2026_2473_MOESM1_ESM.pdf"}],"reviewNote":"已阅读正式出版版引言、方法、结果、讨论和图注；已核对唯一正式补充PDF全部6页（补图1及补表1），未作独立统计复现。","mainTextVerification":{"status":"targeted_reviewed","checkedOn":"2026-11-05","source":"https://link.springer.com/article/10.1186/s10194-026-02473-1","scope":"正式出版版研究正文及图注，非独立统计复现"},"supplementVerification":{"status":"reviewed","checkedOn":"2026-11-05","note":"发表页只列一份附件，逐页阅读6页正文及统计表，另目视核查补图1。","files":[{"name":"Supplementary Material 1","url":"https://static-content.springer.com/esm/art%3A10.1186%2Fs10194-026-02473-1/MediaObjects/10194_2026_2473_MOESM1_ESM.pdf","status":"reviewed","format":"PDF","pages":6}]}}]};
 window.NOV5_SCOPE_REVIEW=scope.decisions;
 rows.push({"pmid":"42963541","checkedOn":"2026-11-07","url":"https://link.springer.com/article/10.1186/s13041-026-01346-7","bodyStatus":"targeted_reviewed","supplementStatus":"pending","scope":"已读期刊正式版引言、方法、结果、讨论与图1–6图注；不包含附件、原始数据复算或图像审计。","supplementNote":"期刊列出唯一补充表（XLSX）；本次附件链接未返回可读取表格，仍待核验。","files":[{"name":"Supplementary Material 1 (XLSX)","status":"pending"}],"circuit":"Local excitatory and inhibitory inputs onto dentate granule cells and CA1 pyramidal neurons, with separate regional stimulation assays.","circuitZh":"齿状回颗粒细胞与CA1锥体细胞的局部兴奋性、抑制性输入；两亚区分别进行刺激实验。","methodsText":"在雄性ICR小鼠两个明暗周期时点比较药理诱发与海马亚区选择性刺激诱发的发作；用视频脑电及行为分级评估发作，用脑片全细胞记录测量主细胞放电和自发突触电流，并对DG、CA1组织进行RNA测序。","finding":"夜间CA1诱发发作所需刺激增多，DG相反方向仅见未达显著的趋势。夜间DG颗粒细胞电流诱发放电增加，CA1锥体细胞则降低；DG抑制性突触事件频率升高、兴奋性事件频率降低，CA1抑制性事件也增强。","novelty":"在同一实验框架下比较两个亚区的发作易感性、细胞兴奋性和突触输入。只比较两个明暗周期时点，不能单独证明内源昼夜节律；急性诱发结果不能外推到慢性自发发作。DG基强度的结果段与图6B图注不一致，CA1兴奋/抑制比的解释也不宜从单项自发电流直接推出。未验证DG到CA1的定向连接。"});
 window.NOV5_FOLLOWUP=rows;
 for(const r of rows){
   const p=window.CIRCUIT_PAPERS.find(p=>p.pmid===r.pmid);
   if(!p) throw new Error('Missing reviewed PMID '+r.pmid);
   const url=r.source||r.url;
   for(const k of ['circuit','circuitZh','methodsText','finding','novelty']) p[k]=r[k];
   const checkedOn=r.checkedOn||'2026-11-05';
   Object.assign(p,{reviewStatus:'full',reviewLevel:'full',verifiedOn:checkedOn,reviewSource:url,reviewNote:r.scope,mainTextVerification:{status:r.bodyStatus,source:url,scope:r.scope,checkedOn:checkedOn},supplementVerification:{status:r.supplementStatus,note:r.supplementNote||r.supplementScope,files:r.files||[],checkedOn:checkedOn}});
   p.reviewSources=[...(p.reviewSources||[]),{label:'已核对的正式正文',url}];
 }
 window.CIRCUIT_PAPERS.push(...scope.included);
 const added=[{"pmid":"42994994","id":"42994994","title":"Cell-type- and subregion-specific basolateral amygdala inputs to ventral CA1-subiculum.","titleZh":"基底外侧杏仁核对腹侧CA1与下托的细胞类型和亚区特异性输入","regions":["Amygdala","Hippocampal formation"],"subregions":[],"behaviors":[],"methods":["Neuroanatomical tract-tracing techniques","Electrophysiological recording","Optogenetics"],"category":"Structure and computation","circuit":"BLA → distal vCA1/ventral subiculum pyramidal cells and PV interneurons","circuitZh":"BLA投向远端腹侧CA1／腹侧下托锥体细胞与PV中间神经元","methodsText":"小鼠解剖示踪结合光辅助脑片电生理，比较不同亚区和细胞类型的杏仁核输入。","finding":"BLA偏向兴奋远端锥体细胞与PV中间神经元，伴随对锥体细胞的双突触抑制；部分受输入的锥体细胞回投BLA。","novelty":"把投射的亚区与细胞选择性联系起来；摘要未报告行为检验，不能据此认定该连接控制焦虑或社交。","journal":"The Journal of neuroscience : the official journal of the Society for Neuroscience","date":"2026-11-06","doi":"10.1523/JNEUROSCI.1041-26.2026","url":"https://pubmed.ncbi.nlm.nih.gov/42994994/","source":"curated","dateLabel":"FIRST PUBLICATION","species":["Mouse (Mus musculus)"],"reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-09","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/42994994/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/42994994/"}],"reviewNote":"已读原始摘要；正文和补充材料尚未核验。","mainTextVerification":{"status":"pending","source":"https://doi.org/10.1523/JNEUROSCI.1041-26.2026","scope":"本轮未完成正式正文阅读。"},"supplementVerification":{"status":"pending","note":"附件清单和内容尚未核验。","files":[]}},{"pmid":"42994749","id":"42994749","title":"Hippocampal CA2 modulates trace fear conditioning through circuit-specific tuning of CA1 activity.","titleZh":"海马CA2通过环路特异性调节CA1活动影响痕迹恐惧条件化","regions":["Hippocampal formation"],"subregions":[],"behaviors":["Learning and memory","Affective and defensive behavior"],"methods":["Optical recording of neural activity","Behavioral assays","Histology and structural imaging"],"category":"Memory and sleep","circuit":"dCA2 → dCA1 compared with dCA2 → dorsal subiculum","circuitZh":"背侧CA2至背侧CA1，与背侧CA2至背侧下托比较","methodsText":"小鼠痕迹和延迟恐惧条件化，比较长期阻断CA2输出与急性抑制不同投射，结合光纤钙记录和c-Fos。","finding":"长期阻断降低线索冻结；急性抑制CA2→CA1反而增加线索测试冻结，抑制CA2→下托未检出同样效应。","novelty":"长期全输出与急性单投射干预不可互换；冻结指标也不能单独区分记忆变化与恐惧表达。","journal":"Progress in neurobiology","date":"2026-11-06","doi":"10.1016/j.pneurobio.2026.102970","url":"https://pubmed.ncbi.nlm.nih.gov/42994749/","source":"curated","dateLabel":"FIRST PUBLICATION","species":["Mouse (Mus musculus)"],"reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-09","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/42994749/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/42994749/"}],"reviewNote":"已读原始摘要；正文和补充材料尚未核验。","mainTextVerification":{"status":"pending","source":"https://doi.org/10.1016/j.pneurobio.2026.102970","scope":"本轮未完成正式正文阅读。"},"supplementVerification":{"status":"pending","note":"附件清单和内容尚未核验。","files":[]}},{"pmid":"42993824","id":"42993824","title":"Brainstem enkephalinergic neural circuit underlying cold-induced pain relief in mice.","titleZh":"介导小鼠冷诱导镇痛的脑干脑啡肽环路","regions":["Pons / hindbrain","Midbrain","Spinal cord"],"subregions":[],"behaviors":["Sensory processing"],"methods":["Genetic and molecular methods","Behavioral assays"],"category":"Sensory and motor systems","circuit":"Cold-responsive lPBN Penk neurons → vlPAG → descending pain modulation","circuitZh":"冷敏感外侧臂旁核Penk神经元至腹外侧导水管周围灰质，再关联下行疼痛调节","methodsText":"小鼠冷刺激相关细胞群的激活和消融、投射干预及伤害反应测量。","finding":"激活相关细胞或其vlPAG投射提高伤害反应阈值；摘要提出脑啡肽介导的去抑制，并观察到脊髓伤害反应减弱。","novelty":"将温度输入与下行镇痛联系起来；动物伤害反应不能等同人类主观疼痛。","journal":"Science advances","date":"2026-11-06","doi":"10.1126/sciadv.aea3106","url":"https://pubmed.ncbi.nlm.nih.gov/42993824/","source":"curated","dateLabel":"FIRST PUBLICATION","species":["Mouse (Mus musculus)"],"reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-09","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/42993824/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/42993824/"},{"label":"PMC 正文入口（未核验）","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC13742151/"}],"reviewNote":"已读原始摘要；正文和补充材料尚未核验。","mainTextVerification":{"status":"pending","source":"https://pmc.ncbi.nlm.nih.gov/articles/PMC13742151/","scope":"本轮未完成正式正文阅读。"},"supplementVerification":{"status":"pending","note":"附件清单和内容尚未核验。","files":[]}},{"pmid":"42993622","id":"42993622","title":"A shared multi-feature population code for sensory reliability across mouse visual cortex.","titleZh":"小鼠视觉皮层共享的感觉可靠性多特征群体编码","regions":["Other cerebral cortex"],"subregions":[],"behaviors":["Sensory processing"],"methods":["Optical recording of neural activity","Computational modeling and analysis"],"category":"Sensory and motor systems","circuit":"Visual cortical populations during coherent motion stimulation","circuitZh":"相干运动刺激下的视觉皮层神经元群体","methodsText":"使用双光子钙成像比较运动相干度不同时多个视觉区的群体反应，并与归一化模型比较。","finding":"反应幅度、选择性和信噪比协同变化；多个视觉区呈现相似的可靠性编码。","novelty":"跨区共享群体编码是记录结果，不能据此确认跨区连接或行为因果。","journal":"Cell reports","date":"2026-11-05","doi":"10.1016/j.celrep.2026.118236","url":"https://pubmed.ncbi.nlm.nih.gov/42993622/","source":"curated","dateLabel":"FIRST PUBLICATION","species":["Mouse (Mus musculus)"],"reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-09","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/42993622/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/42993622/"}],"reviewNote":"已读原始摘要；正文和补充材料尚未核验。","mainTextVerification":{"status":"pending","source":"https://doi.org/10.1016/j.celrep.2026.118236","scope":"本轮未完成正式正文阅读。"},"supplementVerification":{"status":"pending","note":"附件清单和内容尚未核验。","files":[]}},{"pmid":"42989084","id":"42989084","title":"A glutamatergic circuit from the piriform cortex to the mediodorsal thalamus regulates trigeminal neuropathic pain and comorbid cognitive impairment in mice.","titleZh":"梨状皮层至背内侧丘脑的谷氨酸能通路调节小鼠三叉神经病理性疼痛及共病认知损害","regions":["Olfactory system","Thalamus"],"subregions":[],"behaviors":["Sensory processing","Learning and memory"],"methods":["Neuroanatomical tract-tracing techniques","Electrophysiological recording","Optical recording of neural activity","Optogenetics","Chemogenetics","Behavioral assays"],"category":"Sensory and motor systems","circuit":"Piriform glutamatergic neurons → mediodorsal thalamus","circuitZh":"梨状皮层谷氨酸能神经元至背内侧丘脑","methodsText":"小鼠三叉神经病理性疼痛模型，结合解剖示踪、钙记录、脑片电生理及细胞和投射干预。","finding":"摘要报告梨状皮层至背内侧丘脑的单突触兴奋输入；干预该投射减轻模型中疼痛相关表型与认知任务损害。","novelty":"多突触面部来源图谱与已验证的单突触皮层至丘脑连接是不同层级；不能把前者解读为直达连接。","journal":"The journal of headache and pain","date":"2026-08-06","doi":"10.1186/s10194-026-02486-w","url":"https://pubmed.ncbi.nlm.nih.gov/42989084/","source":"curated","dateLabel":"FIRST PUBLICATION","species":["Mouse (Mus musculus)"],"reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-09","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/42989084/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/42989084/"},{"label":"PMC 正文入口（未核验）","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC13741639/"}],"reviewNote":"已读原始摘要；正文和补充材料尚未核验。","mainTextVerification":{"status":"pending","source":"https://pmc.ncbi.nlm.nih.gov/articles/PMC13741639/","scope":"本轮未完成正式正文阅读。"},"supplementVerification":{"status":"pending","note":"附件清单和内容尚未核验。","files":[]}},{"pmid":"42986870","id":"42986870","title":"Two parallel lateral hypothalamic GABAergic projections differentially modulate pain and anxiety in mice.","titleZh":"外侧下丘脑两条平行GABA能投射分别调节小鼠疼痛和焦虑样行为","regions":["Hypothalamus","Thalamus","Pons / hindbrain"],"subregions":[],"behaviors":["Sensory processing","Affective and defensive behavior"],"methods":["Optical recording of neural activity","Optogenetics","Behavioral assays"],"category":"Sensory and motor systems","circuit":"LH GABA neurons → PVT or lateral parabrachial nucleus","circuitZh":"外侧下丘脑GABA能神经元至丘脑室旁核或外侧臂旁核","methodsText":"雌雄小鼠平行投射末梢钙记录和光遗传双向干预，比较正常与神经病理性疼痛条件。","finding":"PVT投射干预主要改变焦虑样读出，部分效应依赖疼痛状态；臂旁核投射双向改变对侧伤害阈值。","novelty":"在同一上游群体区分两个投射的效应；并非证明两条通路只参与一种行为。","journal":"PLoS biology","date":"2026-11-05","doi":"10.1371/journal.pbio.3004096","url":"https://pubmed.ncbi.nlm.nih.gov/42986870/","source":"curated","dateLabel":"FIRST PUBLICATION","species":["Mouse (Mus musculus)"],"reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-09","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/42986870/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/42986870/"},{"label":"PMC 正文入口（未核验）","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC13739175/"}],"reviewNote":"已读原始摘要；正文和补充材料尚未核验。","mainTextVerification":{"status":"pending","source":"https://pmc.ncbi.nlm.nih.gov/articles/PMC13739175/","scope":"Europe PMC 正文 XML 请求超时；出版社版仍待核对。"},"supplementVerification":{"status":"pending","note":"附件清单和内容尚未核验。","files":[]}},{"pmid":"41844648","id":"41844648","title":"An intralayer microcircuit in the temporal association cortex underlies sensory-induced escape in mice.","titleZh":"小鼠颞联合皮层层内微环路介导感觉诱发的逃逸","regions":["Other cerebral cortex","Midbrain"],"subregions":[],"behaviors":["Sensory processing","Affective and defensive behavior","Motor behavior"],"methods":["Electrophysiological recording","Optogenetics","Chemogenetics","Behavioral assays"],"category":"Sensory and motor systems","circuit":"TeA L5 intratelencephalic neurons → pyramidal-tract neurons projecting to dPAG","circuitZh":"颞联合皮层第5层端脑内投射神经元至同层投向背侧导水管周围灰质的锥体束神经元","methodsText":"小鼠多感觉刺激诱发逃逸，结合在体电生理、光遗传与化学遗传区分颞联合皮层第5层细胞群。","finding":"摘要区分感觉反应、感觉运动决策和运动指令相关细胞群，并报告层内IT–PT微环路。","novelty":"连接层内计算与下游逃逸输出；任务定义的决策角色不外推至其他环境。","journal":"Nature Communications","date":"2026-03-17","doi":"10.1038/s41467-026-70754-z","url":"https://pubmed.ncbi.nlm.nih.gov/41844648/","source":"curated","dateLabel":"FIRST PUBLICATION","species":["Mouse (Mus musculus)"],"reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-09","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/41844648/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/41844648/"},{"label":"PMC 正文入口（未核验）","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC13144386/"}],"reviewNote":"已读原始摘要；正文和补充材料尚未核验。","mainTextVerification":{"status":"pending","source":"https://pmc.ncbi.nlm.nih.gov/articles/PMC13144386/","scope":"PMC返回浏览器验证，出版社入口跳转受限。"},"supplementVerification":{"status":"pending","note":"附件清单和内容尚未核验。","files":[]}}];
 const followUp=[{"pmid":"42998254","titleZh":"海马突触前稳态可塑性的细胞类型特异性与纳米尺度控制","regions":["Hippocampal formation"],"species":[],"behaviors":[],"methods":["Genetic and molecular methods"],"category":"Structure and computation","circuit":"Hippocampal synapses onto PV+ versus SST+ interneurons","circuitZh":"海马神经元至PV阳性或SST阳性中间神经元的突触","methodsText":"比较靶向两类中间神经元的突触前稳态可塑性、同一轴突末梢内的相邻突触及缺失Sema3A信号条件；摘要未说明具体测量技术与物种。","finding":"PV靶突触呈稳态可塑性，SST靶突触未显示同类效应；同一末梢的相邻突触仍可不同，失去Sema3A信号后这种局部差异消失。","novelty":"提示稳态调节可精细到单个末梢内不同突触，尚不能推断整网或行为效应。","id":"42998254","date":"2026-11-06","dateLabel":"FIRST PUBLICATION","doi":"10.1016/j.celrep.2026.118272","title":"Cell-type specific and nanoscale control of hippocampal presynaptic homeostatic plasticity.","journal":"Cell reports","subregions":[],"url":"https://pubmed.ncbi.nlm.nih.gov/42998254/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-09","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/42998254/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/42998254/"}],"reviewNote":"已逐篇阅读原始摘要；正文及补充材料未完成核验。","mainTextVerification":{"status":"pending","scope":"本轮未核对正式正文；出版社全文尚待查阅。","source":"https://doi.org/10.1016/j.celrep.2026.118272"},"supplementVerification":{"status":"pending","note":"尚未核对附件清单及内容。","files":[]}},{"pmid":"42997620","titleZh":"NTSR1偏向性信号抑制小鼠动机性进食并调节扩展杏仁核神经降压素信号","regions":["Amygdala","Other / distributed networks"],"species":["Mouse (Mus musculus)"],"behaviors":["Ingestive behavior"],"methods":["Pharmacological perturbation","Behavioral assays","Genetic and molecular methods"],"category":"Homeostasis and motivation","circuit":"GABAergic transmission in central amygdala and bed nucleus of the stria terminalis","circuitZh":"中央杏仁核与终纹床核内GABA能传递","methodsText":"用神经降压素和NTSR1偏向性调节剂比较中央杏仁核与终纹床核的抑制性传递，同时评估可口食物摄入和c-Fos。","finding":"两种处理对抑制性传递的作用因亚区而异；调节剂降低摄食，禁食条件下更明显，活动标记依性别与摄食状态变化。","novelty":"连接受体偏向信号、扩展杏仁核传递和进食；摘要不能证明特定CeA→BNST投射对摄食的因果效应。","id":"42997620","date":"2026-09-25","dateLabel":"FIRST PUBLICATION","doi":"10.1016/j.addicn.2026.100285","title":"Biased signaling at NTSR1 suppresses motivated feeding and modulates NTS signaling in the extended amygdala in mice.","journal":"Addiction neuroscience","subregions":[],"url":"https://pubmed.ncbi.nlm.nih.gov/42997620/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-09","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/42997620/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/42997620/"},{"label":"PMC 正文入口（未核验）","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC13742159/"}],"reviewNote":"已逐篇阅读原始摘要；正文及补充材料未完成核验。","mainTextVerification":{"status":"pending","scope":"PubMed已确认PMC入口（PMC13742159）；本轮尚未逐段核对正式正文。","source":"https://doi.org/10.1016/j.addicn.2026.100285"},"supplementVerification":{"status":"pending","note":"尚未核对附件清单及内容。","files":[]}},{"pmid":"42996676","titleZh":"短时突触可塑性调节神经退行性疾病模型中的网络表现","regions":["Other / distributed networks"],"species":[],"behaviors":[],"methods":["Computational modeling and analysis"],"category":"Structure and computation","circuit":"Simulated excitatory and inhibitory spiking network with embedded memory engrams","circuitZh":"包含记忆印迹的模拟兴奋性／抑制性脉冲网络","methodsText":"构建具有印迹组装的兴奋／抑制网络，用细胞丢失与异常兴奋模拟病理，扫描短时易化和抑郁恢复参数。","finding":"在一定权重范围内，增加易化时间常数改善模型印迹选择性，并部分或完全恢复特定频段模拟功率；延长抑郁恢复时间有不同后果。","novelty":"用机制模型界定可能的动态补偿窗口；不证明患者、真实组织或生物治疗效果。","id":"42996676","date":"2026-10-23","dateLabel":"FIRST PUBLICATION","doi":"10.3389/fncom.2026.1923602","title":"Short-term synaptic plasticity modulates the outcome of neurodegenerative diseases.","journal":"Frontiers in computational neuroscience","subregions":[],"url":"https://pubmed.ncbi.nlm.nih.gov/42996676/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-09","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/42996676/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/42996676/"},{"label":"PMC 正文入口（未核验）","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC13739712/"}],"reviewNote":"已逐篇阅读原始摘要；正文及补充材料未完成核验。","mainTextVerification":{"status":"pending","scope":"PubMed已确认PMC入口（PMC13739712）；本轮尚未逐段核对正式正文。","source":"https://doi.org/10.3389/fncom.2026.1923602"},"supplementVerification":{"status":"pending","note":"尚未核对附件清单及内容。","files":[]}},{"pmid":"42995498","titleZh":"化学遗传沉默NaV1.8阳性膀胱感觉神经元缓解小鼠间质性膀胱炎相关慢性盆腔痛","regions":["Peripheral nervous system"],"species":["Mouse (Mus musculus)"],"behaviors":["Sensory processing","Homeostatic and autonomic regulation"],"methods":["Chemogenetics","Electrophysiological recording","Behavioral assays","Genetic and molecular methods"],"category":"Sensory and motor systems","circuit":"Bladder-projecting NaV1.8+ nociceptive afferents","circuitZh":"支配膀胱的NaV1.8阳性伤害感受传入神经元","methodsText":"选择性化学遗传抑制膀胱传入神经元，在两种小鼠模型中比较离体兴奋性、疼痛样行为与膀胱功能。","finding":"抑制降低感觉神经元兴奋性，减轻疼痛样反应和膀胱过度活动，未观察到排尿压力改变。","novelty":"检验器官特异传入群在疼痛与排尿表型中的作用；未据此定位脊髓突触或证明人体疗效。","id":"42995498","date":"2026-11-06","dateLabel":"FIRST PUBLICATION","doi":"10.1016/j.ymthe.2026.11.008","title":"Chemogenetically silencing NaV1.8+ sensory neurons with PSAM4-GlyR relieves chronic pelvic pain associated with interstitial cystitis in mice.","journal":"Molecular therapy : the journal of the American Society of Gene Therapy","subregions":[],"url":"https://pubmed.ncbi.nlm.nih.gov/42995498/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-09","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/42995498/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/42995498/"}],"reviewNote":"已逐篇阅读原始摘要；正文及补充材料未完成核验。","mainTextVerification":{"status":"pending","scope":"本轮未核对正式正文；出版社全文尚待查阅。","source":"https://doi.org/10.1016/j.ymthe.2026.11.008"},"supplementVerification":{"status":"pending","note":"尚未核对附件清单及内容。","files":[]}},{"pmid":"42994993","titleZh":"AgRP神经元作为连接生长激素轴与生殖轴的整合节点","regions":["Hypothalamus"],"species":["Mouse (Mus musculus)"],"behaviors":["Social and reproductive behavior","Homeostatic and autonomic regulation"],"methods":["Genetic and molecular methods","Electrophysiological recording"],"category":"Homeostasis and motivation","circuit":"Growth hormone receptor signaling in hypothalamic AgRP neurons and female reproductive function","circuitZh":"下丘脑AgRP神经元生长激素受体信号与雌性生殖功能","methodsText":"比较慢性生长激素过量或不足的小鼠，在AgRP神经元选择性删除生长激素受体，并检测生殖指标、转录变化及kisspeptin细胞电生理。","finding":"生长激素过量损害雌性周期和生育力；AgRP特异受体删除改善生育。摘要报告kisspeptin内在性质及Kiss1表达相对保留。","novelty":"分离AgRP细胞特异内分泌应答与经典生殖轴读出；未定位AgRP下游突触，保留指标也不等同完全排除所有kisspeptin机制。","id":"42994993","date":"2026-11-06","dateLabel":"FIRST PUBLICATION","doi":"10.1523/JNEUROSCI.1013-26.2026","title":"AgRP neurons as an integrative node linking the somatotropic and reproductive axes.","journal":"The Journal of neuroscience : the official journal of the Society for Neuroscience","subregions":[],"url":"https://pubmed.ncbi.nlm.nih.gov/42994993/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-09","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/42994993/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/42994993/"}],"reviewNote":"已逐篇阅读原始摘要；正文及补充材料未完成核验。","mainTextVerification":{"status":"pending","scope":"本轮未核对正式正文；出版社全文尚待查阅。","source":"https://doi.org/10.1523/JNEUROSCI.1013-26.2026"},"supplementVerification":{"status":"pending","note":"尚未核对附件清单及内容。","files":[]}},{"pmid":"42994558","titleZh":"感染后半球间结构连接变化及连接组层级梯度重组","regions":["Other cerebral cortex","Other / distributed networks"],"species":["Human (Homo sapiens)"],"behaviors":[],"methods":["MRI and functional neuroimaging","Computational modeling and analysis"],"category":"Structure and computation","circuit":"Interhemispheric structural connectivity between control/salience and sensory/association regions","circuitZh":"控制与显著性脑区至对侧感觉和联合区的半球间结构连接","methodsText":"扩散MRI及结构网络统计比较不同感染严重程度和对照组，并估计两半球连接组梯度。","finding":"组间差异涉及以半球间连接为主的子网；感觉运动和背侧注意系统的梯度变化在住院组较明显。","novelty":"结合子网与层级组织两种尺度；扩散MRI为间接推断，横断面结果不能证明感染导致纤维丢失或特定认知影响。","id":"42994558","date":"2026-11-06","dateLabel":"FIRST PUBLICATION","doi":"10.1016/j.neuroscience.2026.11.007","title":"Interhemispheric structural connectivity alterations and hierarchical connectome gradient reorganization following SARS-CoV-2 infection.","journal":"Neuroscience","subregions":[],"url":"https://pubmed.ncbi.nlm.nih.gov/42994558/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-09","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/42994558/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/42994558/"}],"reviewNote":"已逐篇阅读原始摘要；正文及补充材料未完成核验。","mainTextVerification":{"status":"pending","scope":"本轮未核对正式正文；出版社全文尚待查阅。","source":"https://doi.org/10.1016/j.neuroscience.2026.11.007"},"supplementVerification":{"status":"pending","note":"尚未核对附件清单及内容。","files":[]}},{"pmid":"42994426","titleZh":"神经接口引导移植人脑类器官重建符合皮层第4层特征的环路并改善视觉引导行为","regions":["Other cerebral cortex"],"species":["Human (Homo sapiens)","Mouse (Mus musculus)"],"behaviors":["Sensory processing"],"methods":["Physical stimulation","Electrophysiological recording","Behavioral assays","Genetic and molecular methods"],"category":"Sensory and motor systems","circuit":"Bidirectional visual-cortex coupling between grafted human brain organoids and injured mouse host","circuitZh":"移植人脑类器官与受损小鼠视觉皮层间的双向耦合","methodsText":"在成年小鼠损伤视觉皮层移植人类脑类器官，用内源窄带γ节律指导靶向刺激，评估分子、功能整合、放电与视觉行为。","finding":"受刺激移植物呈第4层样特征，与宿主双向连接，部分细胞具方向选择性；宿主视敏度和对比敏感度改善。","novelty":"主动引导移植物嵌入宿主局部视觉环路，而非仅替代细胞；异种小鼠移植结果不能直接外推临床。","id":"42994426","date":"2026-11-06","dateLabel":"FIRST PUBLICATION","doi":"10.1016/j.stem.2026.10.011","title":"Neural interface instructs layer 4-appropriate circuit reconstruction with engrafted human brain organoids and improves visually guided behavior.","journal":"Cell stem cell","subregions":[],"url":"https://pubmed.ncbi.nlm.nih.gov/42994426/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-09","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/42994426/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/42994426/"}],"reviewNote":"已逐篇阅读原始摘要；正文及补充材料未完成核验。","mainTextVerification":{"status":"pending","scope":"本轮未核对正式正文；出版社全文尚待查阅。","source":"https://doi.org/10.1016/j.stem.2026.10.011"},"supplementVerification":{"status":"pending","note":"尚未核对附件清单及内容。","files":[]}},{"pmid":"42993790","titleZh":"静脉咪达唑仑对不同年龄成人短间隔配对脉冲经颅磁刺激反应的影响","regions":["Other cerebral cortex"],"species":["Human (Homo sapiens)"],"behaviors":[],"methods":["Physical stimulation","Pharmacological perturbation","Electrophysiological recording"],"category":"Sensory and motor systems","circuit":"Primary motor cortex paired-pulse and corticospinal responses","circuitZh":"初级运动皮层短间隔配对脉冲及皮质脊髓反应","methodsText":"比较年轻及较年长成人静脉用药前后单脉冲和配对脉冲运动皮层刺激诱发的运动电位。","finding":"两组用药后单脉冲诱发电位降低；较年轻组的基线短间隔抑制用药后不再检出，较年长组始终未检出抑制。","novelty":"显示年龄与药理挑战相关的运动皮层反应差异；配对脉冲结果依赖刺激参数，不能直接归因特定抑制突触。","id":"42993790","date":"2026-11-06","dateLabel":"FIRST PUBLICATION","doi":"10.1371/journal.pone.0353088","title":"Intravenous midazolam alters short-interval paired-pulse TMS responses differently in younger and older adults.","journal":"PloS one","subregions":[],"url":"https://pubmed.ncbi.nlm.nih.gov/42993790/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-09","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/42993790/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/42993790/"},{"label":"PMC 正文入口（未核验）","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC13743024/"}],"reviewNote":"已逐篇阅读原始摘要；正文及补充材料未完成核验。","mainTextVerification":{"status":"pending","scope":"PubMed已确认PMC入口（PMC13743024）；本轮尚未逐段核对正式正文。","source":"https://doi.org/10.1371/journal.pone.0353088"},"supplementVerification":{"status":"pending","note":"尚未核对附件清单及内容。","files":[]}},{"pmid":"42993056","titleZh":"UNC-51/UNC-76介导的囊泡运输清除发育期电突触","species":["Nematode (Caenorhabditis elegans)"],"regions":["Other / distributed networks"],"behaviors":[],"methods":["Optical recording of neural activity","Optogenetics","Genetic and molecular methods"],"category":"Structure and computation","circuit":"Transient gap junctions of developing PLM mechanosensory neurons","circuitZh":"发育期PLM机械感觉神经元的暂时性缝隙连接","methodsText":"在线虫PLM神经元结合钙活动记录、光遗传干预、钙活动救援和正向遗传筛选。","finding":"暂时性电突触驱动高频钙振荡，促进化学突触形成；UNC-51/UNC-76与RAB-10依赖的逆行移除可清除连接位点的innexin。","novelty":"揭示先利用后清除的电连接；结论针对线虫所测细胞与发育阶段，不能直接外推其他物种。","id":"42993056","date":"2026-11-06","dateLabel":"FIRST PUBLICATION","doi":"10.1083/jcb.202602115","title":"Developmental elimination of electrical synapses by UNC-51/UNC-76-mediated vesicular transport.","journal":"The Journal of cell biology","subregions":[],"url":"https://pubmed.ncbi.nlm.nih.gov/42993056/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-09","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/42993056/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/42993056/"},{"label":"PMC 正文入口（未核验）","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC13741927/"}],"reviewNote":"已逐篇阅读原始摘要；正文及补充材料未完成核验。","mainTextVerification":{"status":"pending","scope":"PubMed已确认PMC入口（PMC13741927）；本轮尚未逐段核对正式正文。","source":"https://doi.org/10.1083/jcb.202602115"},"supplementVerification":{"status":"pending","note":"尚未核对附件清单及内容。","files":[]}},{"pmid":"42992993","titleZh":"低氧应答经生物胺和神经肽环路延长寿命","species":["Nematode (Caenorhabditis elegans)"],"regions":["Other / distributed networks"],"behaviors":[],"methods":["Genetic and molecular methods"],"category":"Homeostasis and motivation","circuit":"HIF-1 signaling in ADF serotonergic neurons, SER-7 in RIS interneurons, and downstream gas-sensing neurons","circuitZh":"ADF血清素神经元HIF-1信号、RIS中间神经元SER-7与下游气体感知神经元","methodsText":"用细胞特异遗传干预在线虫中检验低氧应答下游信号与寿命。","finding":"ADF细胞HIF-1信号对延寿必要且充分，RIS细胞SER-7信号必要；气体感知神经元及其他递质或神经肽参与。","novelty":"遗传依赖关系不等同于逐段直接突触证据，也不能外推哺乳动物。","id":"42992993","date":"2026-11-06","dateLabel":"FIRST PUBLICATION","doi":"10.7554/eLife.107651","title":"The hypoxic response extends lifespan through a bioaminergic and peptidergic neural circuit.","journal":"eLife","subregions":[],"url":"https://pubmed.ncbi.nlm.nih.gov/42992993/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-09","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/42992993/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/42992993/"},{"label":"PMC 正文入口（未核验）","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC13743077/"}],"reviewNote":"已逐篇阅读原始摘要；正文及补充材料未完成核验。","mainTextVerification":{"status":"pending","scope":"PubMed已确认PMC入口（PMC13743077）；本轮尚未逐段核对正式正文。","source":"https://doi.org/10.7554/eLife.107651"},"supplementVerification":{"status":"pending","note":"尚未核对附件清单及内容。","files":[]}},{"pmid":"42992152","titleZh":"星形胶质细胞通过调节神经元感觉加工改善触觉分类","species":["Mouse (Mus musculus)"],"regions":["Other cerebral cortex"],"behaviors":["Sensory processing"],"methods":["Chemogenetics","Optical recording of neural activity","Behavioral assays"],"category":"Sensory and motor systems","circuit":"S2 astrocytes ↔ local sensory-evoked neuronal ensembles","circuitZh":"第二躯体感觉皮层星形胶质细胞与局部感觉诱发神经元群","methodsText":"小鼠振动触觉分类，结合S2星形胶质细胞化学遗传操控和钙成像。","finding":"操控可改善分类表现，双向改变特定神经元群感觉反应的增益，并改变适应、易化及信噪比。","novelty":"把胶质操控、群体编码和行为联系起来；摘要未确定具体递质或逐对突触连接。","id":"42992152","date":"2026-10-29","dateLabel":"FIRST PUBLICATION","doi":"10.1016/j.isci.2026.117972","title":"Astrocytes improve tactile categorization by modulating sensory processing in neurons.","journal":"iScience","subregions":[],"url":"https://pubmed.ncbi.nlm.nih.gov/42992152/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-09","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/42992152/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/42992152/"},{"label":"PMC 正文入口（未核验）","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC13738171/"}],"reviewNote":"已逐篇阅读原始摘要；正文及补充材料未完成核验。","mainTextVerification":{"status":"pending","scope":"PubMed已确认PMC入口（PMC13738171）；本轮尚未逐段核对正式正文。","source":"https://doi.org/10.1016/j.isci.2026.117972"},"supplementVerification":{"status":"pending","note":"尚未核对附件清单及内容。","files":[]}},{"pmid":"42991864","titleZh":"变分自编码模型估计可改变因素通过功能连接影响阿尔茨海默病风险","species":["Human (Homo sapiens)"],"regions":["Other cerebral cortex","Other / distributed networks"],"behaviors":[],"methods":["MRI and functional neuroimaging","Computational modeling and analysis"],"category":"Structure and computation","circuit":"Human visual and somatomotor functional networks in modeled Alzheimer's risk pathways","circuitZh":"阿尔茨海默病风险模型中的人类视觉与躯体运动功能网络","methodsText":"整合HCP、UK Biobank和ADNI数据，以变分自编码模拟干预下功能连接变化，并预测阿尔茨海默病风险。","finding":"模型提出吸烟、睡眠、活动和BMI等因素及血压非线性关联，视觉和躯体运动功能网络在模型中贡献较突出。","novelty":"数据约束模型提供可检验假设；虚拟干预并非临床干预，也不证明连接改变是因果中介。","id":"42991864","date":"2026-10-22","dateLabel":"FIRST PUBLICATION","doi":"10.1162/IMAG.a.1408","title":"Intervention on modifiable lifestyle and physiological factors via variational autoencoder reveals changes in functional connectivity-mediated risk for Alzheimer's disease.","journal":"Imaging neuroscience (Cambridge, Mass.)","subregions":[],"url":"https://pubmed.ncbi.nlm.nih.gov/42991864/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-09","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/42991864/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/42991864/"},{"label":"PMC 正文入口（未核验）","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC13736802/"}],"reviewNote":"已逐篇阅读原始摘要；正文及补充材料未完成核验。","mainTextVerification":{"status":"pending","scope":"PubMed已确认PMC入口（PMC13736802）；本轮尚未逐段核对正式正文。","source":"https://doi.org/10.1162/IMAG.a.1408"},"supplementVerification":{"status":"pending","note":"尚未核对附件清单及内容。","files":[]}},{"pmid":"42991277","titleZh":"靶向角膜投射三叉神经节神经元的基因递送与解剖示踪","species":["Mouse (Mus musculus)"],"regions":["Peripheral nervous system","Pons / hindbrain","Spinal cord"],"behaviors":[],"methods":["Neuroanatomical tract-tracing techniques","Histology and structural imaging","Genetic and molecular methods"],"category":"Structure and computation","circuit":"Corneal afferents → ophthalmic trigeminal ganglion → brainstem trigeminal subnuclei/upper cervical cord","circuitZh":"角膜传入经三叉神经节眼支投向脑干三叉亚核与上颈髓","methodsText":"小鼠角膜投射标记与组织荧光成像，和传统逆行示踪对照，识别外周及中枢投射。","finding":"角膜相关细胞集中于三叉神经节眼支背内侧，轴突见于多个脑干三叉亚核并延至上颈髓。","novelty":"虽以工具验证为主，仍报告具体中央投射结果；标记不证明直接突触或行为作用。","id":"42991277","date":"2026-10-22","dateLabel":"FIRST PUBLICATION","doi":"10.3389/fncel.2026.1925806","title":"Adeno-associated virus gene delivery targeting corneal-projecting trigeminal ganglion neurons.","journal":"Frontiers in cellular neuroscience","subregions":[],"url":"https://pubmed.ncbi.nlm.nih.gov/42991277/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-09","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/42991277/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/42991277/"},{"label":"PMC 正文入口（未核验）","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC13735549/"}],"reviewNote":"已逐篇阅读原始摘要；正文及补充材料未完成核验。","mainTextVerification":{"status":"pending","scope":"PubMed已确认PMC入口（PMC13735549）；本轮尚未逐段核对正式正文。","source":"https://doi.org/10.3389/fncel.2026.1925806"},"supplementVerification":{"status":"pending","note":"尚未核对附件清单及内容。","files":[]}},{"pmid":"42990874","titleZh":"脊髓环路的低维循环动力学重建自主状态转换","species":["Species not specified"],"regions":["Spinal cord"],"behaviors":["Homeostatic and autonomic regulation"],"methods":["Electrophysiological recording","Physical stimulation","Computational modeling and analysis"],"category":"Homeostasis and motivation","circuit":"Spinal intermediolateral neuronal populations during blood-pressure transitions","circuitZh":"血压转换时的脊髓中间外侧核神经元群","methodsText":"脊髓短暂刺激、IML神经元放电与血压测量，结合低维流形和循环网络模型。","finding":"单神经元单调反应不足以解释非线性血压轨迹；群体循环流形及其模型可重建部分试次变异。","novelty":"模型约束来自群体数据，不是实际闭环治疗或已验证的突触连接。物种需正文核对。","id":"42990874","date":"2026-10-26","dateLabel":"FIRST PUBLICATION","doi":"10.1016/j.isci.2026.117971","title":"Recurrent latent dynamics in spinal circuits enable a digital twin of autonomic state transitions.","journal":"iScience","subregions":[],"url":"https://pubmed.ncbi.nlm.nih.gov/42990874/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-09","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/42990874/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/42990874/"},{"label":"PMC 正文入口（未核验）","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC13734804/"}],"reviewNote":"已逐篇阅读原始摘要；正文及补充材料未完成核验。","mainTextVerification":{"status":"pending","scope":"PubMed已确认PMC入口（PMC13734804）；本轮尚未逐段核对正式正文。","source":"https://doi.org/10.1016/j.isci.2026.117971"},"supplementVerification":{"status":"pending","note":"尚未核对附件清单及内容。","files":[]}},{"pmid":"42990727","titleZh":"视前区PV神经元介导的前馈抑制参与食欲素诱导的麻醉主动觉醒","species":["Mouse (Mus musculus)"],"regions":["Hypothalamus"],"behaviors":["Sleep and arousal"],"methods":["Optical recording of neural activity","Optogenetics","Pharmacological perturbation","Electrophysiological recording","Genetic and molecular methods"],"category":"Memory and sleep","circuit":"Orexin inputs → POA PV/GABA neurons → feedforward inhibition","circuitZh":"食欲素输入至视前区PV/GABA神经元及前馈抑制","methodsText":"小鼠异氟烷麻醉下结合光纤记录、光遗传、局部药理及在体和离体电生理。","finding":"视前区食欲素输入先于行为觉醒恢复，增强输入可加速觉醒，局部OX1受体阻断削弱该效应；部分PV细胞兴奋早于其他GABA细胞抑制。","novelty":"时序和干预结果支持前馈抑制解释，但不能直接外推自然睡眠或人类全麻。","id":"42990727","date":"2026-11-05","dateLabel":"FIRST PUBLICATION","doi":"10.34133/research.1474","title":"Feedforward Inhibition Mediated by Preoptic Area Parvalbumin Neurons Contributes to Orexin-Induced Active Arousal from Anesthesia.","journal":"Research (Washington, D.C.)","subregions":[],"url":"https://pubmed.ncbi.nlm.nih.gov/42990727/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-09","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/42990727/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/42990727/"},{"label":"PMC 正文入口（未核验）","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC13735207/"}],"reviewNote":"已逐篇阅读原始摘要；正文及补充材料未完成核验。","mainTextVerification":{"status":"pending","scope":"PubMed已确认PMC入口（PMC13735207）；本轮尚未逐段核对正式正文。","source":"https://doi.org/10.34133/research.1474"},"supplementVerification":{"status":"pending","note":"尚未核对附件清单及内容。","files":[]}},{"pmid":"42989836","titleZh":"卒中后抑郁症状的网络损伤：贝叶斯多队列研究","species":["Human (Homo sapiens)"],"regions":["Prefrontal cortex (PFC)","Other cerebral cortex","Basal ganglia / striatum","Amygdala","Hippocampal formation","Thalamus"],"behaviors":[],"methods":["MRI and functional neuroimaging","Computational modeling and analysis"],"category":"Emotion and social behavior","circuit":"Right-dominant frontal cortico-subcortical disconnection in post-stroke depressive symptoms","circuitZh":"卒中后抑郁症状相关的右侧占优额叶皮层—皮层下断连","methodsText":"重分析四个卒中队列，以贝叶斯病灶定位及规范连接组估计结构断连和功能病灶网络。","finding":"症状与右额叶病变及额叶皮层—皮层下断连关系最强，涉及胼胝体、前丘脑辐射；部分后扣带/楔前叶功能网络相关。","novelty":"规范连接组推定不等于每位患者的实测连接，关联不能指定单一因果路径。","id":"42989836","date":"2026-11-06","dateLabel":"FIRST PUBLICATION","doi":"10.1093/brain/awag387","title":"Network disruption in post-stroke depressive symptoms: a Bayesian multicohort study.","journal":"Brain : a journal of neurology","subregions":[],"url":"https://pubmed.ncbi.nlm.nih.gov/42989836/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-09","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/42989836/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/42989836/"}],"reviewNote":"已逐篇阅读原始摘要；正文及补充材料未完成核验。","mainTextVerification":{"status":"pending","scope":"本轮未核对正式正文；出版社全文尚待查阅。","source":"https://doi.org/10.1093/brain/awag387"},"supplementVerification":{"status":"pending","note":"尚未核对附件清单及内容。","files":[]}},{"pmid":"42989827","titleZh":"结构与脑电运动网络区分卒中后运动障碍程度","species":["Human (Homo sapiens)"],"regions":["Other cerebral cortex","Pons / hindbrain"],"behaviors":["Motor behavior"],"methods":["MRI and functional neuroimaging","Electrophysiological recording","Computational modeling and analysis"],"category":"Sensory and motor systems","circuit":"Brainstem–M1/PMd/SMA structural and EEG-derived motor networks","circuitZh":"脑干与M1、背侧前运动皮层和辅助运动区的结构及脑电功能网络","methodsText":"比较不同上肢运动功能患者的MRI病灶模型和源定位脑电连接，估算网络中心性及效率。","finding":"脑干至M1及PMd结构断连与较差运动状态关联突出；脑电连接提供随频带和侧别变化的补充信息。","novelty":"结构断连为推定，功能连接不等同直接突触；组间关联不证明代偿路径因果作用。","date":"2026-11-05","id":"42989827","dateLabel":"FIRST PUBLICATION","doi":"10.1111/ejn.70747","title":"Structural and EEG Motor Networks Distinguish Level of Motor Impairment After Stroke.","journal":"The European journal of neuroscience","subregions":[],"url":"https://pubmed.ncbi.nlm.nih.gov/42989827/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-09","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/42989827/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/42989827/"}],"reviewNote":"已逐篇阅读原始摘要；正文及补充材料未完成核验。","mainTextVerification":{"status":"pending","scope":"本轮未核对正式正文；出版社全文尚待查阅。","source":"https://doi.org/10.1111/ejn.70747"},"supplementVerification":{"status":"pending","note":"尚未核对附件清单及内容。","files":[]}},{"pmid":"42989593","titleZh":"左小脑连续θ爆发刺激后持续听幻觉的临床与功能连接变化","species":["Human (Homo sapiens)"],"regions":["Cerebellum","Prefrontal cortex (PFC)","Other cerebral cortex","Other / distributed networks"],"behaviors":[],"methods":["Physical stimulation","MRI and functional neuroimaging","Computational modeling and analysis"],"category":"Sensory and motor systems","circuit":"Left cerebellar–prefrontal, temporal and subcortical functional connectivity","circuitZh":"左小脑与额叶、颞叶和皮层下区的功能连接","methodsText":"30例持续听幻觉患者接受左小脑连续θ爆发刺激，比较治疗前后功能连接与临床评分。","finding":"幻觉评分降低；小脑相关网络连接改变与幻觉缓解幅度存在预测关联。","novelty":"单组开放研究，不能排除安慰剂、自然波动等解释，也不能确认网络改变为治疗因果中介。","id":"42989593","date":"2026-11-06","dateLabel":"FIRST PUBLICATION","doi":"10.1017/S0033291726106497","title":"Clinical and functional connectivity changes following left cerebellar continuous theta burst stimulation in schizophrenia with persistent auditory verbal hallucinations: An exploratory open-label study.","journal":"Psychological medicine","subregions":[],"url":"https://pubmed.ncbi.nlm.nih.gov/42989593/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-09","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/42989593/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/42989593/"}],"reviewNote":"已逐篇阅读原始摘要；正文及补充材料未完成核验。","mainTextVerification":{"status":"pending","scope":"本轮未核对正式正文；出版社全文尚待查阅。","source":"https://doi.org/10.1017/S0033291726106497"},"supplementVerification":{"status":"pending","note":"尚未核对附件清单及内容。","files":[]}},{"pmid":"42988306","titleZh":"脑外伤后癫痫形成与神经功能障碍的性别差异","species":["Mouse (Mus musculus)"],"regions":["Hippocampal formation","Other cerebral cortex"],"behaviors":["Motor behavior","Learning and memory"],"methods":["Electrophysiological recording","Behavioral assays","Histology and structural imaging"],"category":"Structure and computation","circuit":"Hippocampal principal cells, PV interneurons and dentate mossy-fiber remodeling after TBI","circuitZh":"脑外伤后海马主细胞、PV中间神经元及齿状回苔藓纤维重塑","methodsText":"成年雌雄小鼠皮层撞击后长期视频脑电、行为测验和终点组织学。","finding":"雌鼠癫痫发生率较低；两性均见海马主细胞和PV中间神经元丢失、齿状回新生减少及苔藓纤维重塑。","novelty":"区分易感性和确诊后的严重度；组织学重塑及网络脑电不能证明特定连接致痫。","id":"42988306","date":"2026-11-05","dateLabel":"FIRST PUBLICATION","doi":"10.1016/j.expneurol.2026.116121","title":"Sex differences in post-traumatic epileptogenesis and neurological dysfunction following traumatic brain injury.","journal":"Experimental neurology","subregions":[],"url":"https://pubmed.ncbi.nlm.nih.gov/42988306/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-09","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/42988306/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/42988306/"}],"reviewNote":"已逐篇阅读原始摘要；正文及补充材料未完成核验。","mainTextVerification":{"status":"pending","scope":"本轮未核对正式正文；出版社全文尚待查阅。","source":"https://doi.org/10.1016/j.expneurol.2026.116121"},"supplementVerification":{"status":"pending","note":"尚未核对附件清单及内容。","files":[]}},{"pmid":"42988255","titleZh":"度偏置扩散构建网络几何：对网络神经科学的启示","species":["Human (Homo sapiens)"],"regions":["Other / distributed networks"],"behaviors":[],"methods":["Computational modeling and analysis","Electron microscopy and connectomics"],"category":"Structure and computation","circuit":"Degree-biased dynamics on a 76-region human structural connectome","circuitZh":"在人脑76区结构连接组上的度偏置扩散动力学","methodsText":"推导度偏置扩散和动态平均场线性化关系，并在人脑结构连接组比较扩散几何。","finding":"固定连接组上改变扩散规则可改变区域接近度、模型最优路线及中心节点的信息贡献。","novelty":"模型几何路径不是实测信号轨迹；未据此验证体内传播或认知机制。","id":"42988255","date":"2026-11-05","dateLabel":"FIRST PUBLICATION","doi":"10.1016/j.mbs.2026.109847","title":"Degree-biased diffusion geometry of networks. Implications for network neurosciences.","journal":"Mathematical biosciences","subregions":[],"url":"https://pubmed.ncbi.nlm.nih.gov/42988255/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-09","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/42988255/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/42988255/"}],"reviewNote":"已逐篇阅读原始摘要；正文及补充材料未完成核验。","mainTextVerification":{"status":"pending","scope":"本轮未核对正式正文；出版社全文尚待查阅。","source":"https://doi.org/10.1016/j.mbs.2026.109847"},"supplementVerification":{"status":"pending","note":"尚未核对附件清单及内容。","files":[]}},{"pmid":"42988201","titleZh":"多模态MRI显示帕金森病剂末现象相关脑结构与功能连接异常","species":["Human (Homo sapiens)"],"regions":["Cerebellum","Basal ganglia / striatum","Other cerebral cortex","Hippocampal formation","Entorhinal & parahippocampal regions"],"behaviors":[],"methods":["MRI and functional neuroimaging","Computational modeling and analysis"],"category":"Sensory and motor systems","circuit":"Cerebellar–basal ganglia–sensorimotor and hippocampal–postcentral functional networks","circuitZh":"小脑—基底节—感觉运动及海马—中央后回功能网络","methodsText":"在有无剂末现象的帕金森病患者中比较脑体素形态和功能连接。","finding":"剂末组小脑—基底节—感觉运动及海马—中央后回连接较弱，部分小脑内及小脑—枕叶连接较强。","novelty":"单中心横断面关联不能确认剂末现象的环路因果机制。","id":"42988201","date":"2026-11-05","dateLabel":"FIRST PUBLICATION","doi":"10.1016/j.neuroscience.2026.11.009","title":"Multimodal MRI reveals brain structural and functional abnormalities associated with wearing-off phenomenon in Parkinson's disease.","journal":"Neuroscience","subregions":[],"url":"https://pubmed.ncbi.nlm.nih.gov/42988201/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-09","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/42988201/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/42988201/"}],"reviewNote":"已逐篇阅读原始摘要；正文及补充材料未完成核验。","mainTextVerification":{"status":"pending","scope":"本轮未核对正式正文；出版社全文尚待查阅。","source":"https://doi.org/10.1016/j.neuroscience.2026.11.009"},"supplementVerification":{"status":"pending","note":"尚未核对附件清单及内容。","files":[]}},{"pmid":"42988151","titleZh":"脑血清素环路逆转年龄相关活动下降","species":["Mouse (Mus musculus)","Human (Homo sapiens)"],"regions":["Midbrain","Pons / hindbrain"],"behaviors":["Motor behavior"],"methods":["Electrophysiological recording","Chemogenetics","Genetic and molecular methods","Behavioral assays"],"category":"Sensory and motor systems","circuit":"Dorsal raphe serotonergic activity and VTA 5-HT2C signaling","circuitZh":"背缝核血清素神经元活动及腹侧被盖区5-HT2C信号","methodsText":"以人群年龄相关活动差异为背景，在小鼠测量背缝核血清素放电，并进行化学遗传及受体位点特异干预。","finding":"在年轻小鼠模拟老年样背缝核放电可重现活动下降；限制VTA 5-HT2C信号恢复老龄小鼠部分活动和肌力指标。","novelty":"操控证据来自小鼠；人类年龄比较不是同等机制验证，摘要未确证直接突触连线。","id":"42988151","date":"2026-11-05","dateLabel":"FIRST PUBLICATION","doi":"10.1016/j.metabol.2026.156823","title":"Brain serotonin circuit reverses decline in physical activity with age.","journal":"Metabolism: clinical and experimental","subregions":[],"url":"https://pubmed.ncbi.nlm.nih.gov/42988151/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-09","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/42988151/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/42988151/"}],"reviewNote":"已逐篇阅读原始摘要；正文及补充材料未完成核验。","mainTextVerification":{"status":"pending","scope":"本轮未核对正式正文；出版社全文尚待查阅。","source":"https://doi.org/10.1016/j.metabol.2026.156823"},"supplementVerification":{"status":"pending","note":"尚未核对附件清单及内容。","files":[]}},{"pmid":"42988068","titleZh":"从结构连接模拟个体与双脑神经动力学的可复现流程","regions":["Other / distributed networks"],"species":["Human (Homo sapiens)"],"behaviors":[],"methods":["MRI and functional neuroimaging","Electrophysiological recording","Computational modeling and analysis"],"category":"Structure and computation","circuit":"Individual dMRI connectome → EEG-like network dynamics; modeled interbrain coupling","circuitZh":"个体扩散MRI结构连接约束的类脑电网络动力学；模型中的脑间耦合","methodsText":"扩散MRI概率纤维追踪约束动力系统模型，以经验静息脑电校准模拟同步，并用嵌套交叉验证比较结构与动力学特征。","finding":"在自闭症与对照各16人的样本中，模拟脑内同步为分类提供超出结构连接的增量信息；双脑模型提出可检验特征。","novelty":"个体结构与脑电约束使模型具可检验性；小样本分类与模拟双脑耦合不等于临床验证或实测脑间连接。","id":"42988068","date":"2026-11-05","dateLabel":"FIRST PUBLICATION","doi":"10.1016/j.jneumeth.2026.110943","title":"A reproducible pipeline for simulating individual and inter-brain neural dynamics from structural connectivity.","journal":"Journal of neuroscience methods","subregions":[],"url":"https://pubmed.ncbi.nlm.nih.gov/42988068/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-09","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/42988068/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/42988068/"}],"reviewNote":"已逐篇阅读原始摘要；正文及补充材料未完成核验。","mainTextVerification":{"status":"pending","scope":"本轮未核对正式正文；出版社全文尚待查阅。","source":"https://doi.org/10.1016/j.jneumeth.2026.110943"},"supplementVerification":{"status":"pending","note":"尚未核对附件清单及内容。","files":[]}},{"pmid":"42986678","titleZh":"连接威胁加工与心率调节及运动反应的多巴胺能神经元","regions":["Other / distributed networks","Peripheral nervous system"],"species":["Fruit fly (Drosophila melanogaster)"],"behaviors":["Affective and defensive behavior","Motor behavior","Homeostatic and autonomic regulation"],"methods":["Optical recording of neural activity","Optogenetics","Behavioral assays","Genetic and molecular methods"],"category":"Emotion and social behavior","circuit":"Mechanosensory threat-responsive descending DA-WED neurons → cardiac slowing and locomotor response","circuitZh":"响应机械威胁的下行DA-WED神经元参与心率减慢及运动反应","methodsText":"同步测量系留果蝇心跳与运动，结合双光子钙成像、DA-WED神经元双向干预和心肌细胞的独立光遗传操控。","finding":"机械威胁诱发心率减慢；DA-WED沉默削弱、激活可复现该反应。调节神经元活性双向改变威胁诱发运动，独立诱发心率减慢也伴随运动增强。","novelty":"在同一动物中将自主反应与运动分开操控；系留范式及操控结果未证明全部中间连接或普适行为机制。","date":"2026-11-05","id":"42986678","dateLabel":"FIRST PUBLICATION","doi":"10.7554/eLife.111256","title":"Dopaminergic neurons linking threat processing to cardiac modulation and locomotor responses.","journal":"eLife","subregions":[],"url":"https://pubmed.ncbi.nlm.nih.gov/42986678/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-09","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/42986678/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/42986678/"},{"label":"PMC 正文入口（未核验）","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC13739268/"}],"reviewNote":"已逐篇阅读原始摘要；正文及补充材料未完成核验。","mainTextVerification":{"status":"pending","scope":"PubMed已确认PMC入口（PMC13739268）；本轮尚未逐段核对正式正文。","source":"https://doi.org/10.7554/eLife.111256"},"supplementVerification":{"status":"pending","note":"尚未核对附件清单及内容。","files":[]}},{"pmid":"42986463","titleZh":"海洛因自我给药戒断后大鼠前边缘皮层至室旁丘脑投射神经元的棘头直径与蘑菇状棘比例增加","regions":["Prefrontal cortex (PFC)","Thalamus"],"species":["Rat (Rattus norvegicus)"],"behaviors":["Decision-making and reward"],"methods":["Neuroanatomical tract-tracing techniques","Histology and structural imaging","Behavioral assays"],"category":"Decision-making and reward","circuit":"Prelimbic cortex → paraventricular thalamus (PVT)","circuitZh":"前边缘皮层至室旁丘脑","methodsText":"以交叉标记选择大鼠前边缘皮层至PVT投射细胞；自我给药戒断后重建顶端树突棘并进行无监督形态聚类。","finding":"总体棘密度不变，但棘头增大、细棘样密度降低、蘑菇状棘样密度增加。","novelty":"将形态重塑定位到特定投射群；棘形不能单独确定突触输入来源、功能强度或复吸因果。","id":"42986463","date":"2026-11-05","dateLabel":"FIRST PUBLICATION","doi":"10.1007/s00429-026-03217-2","title":"Abstinence from heroin self-administration increases dendritic spine head diameter and the proportion of mushroom spines in rat prelimbic cortical neurons projecting to the paraventricular thalamus.","journal":"Brain structure & function","subregions":[],"url":"https://pubmed.ncbi.nlm.nih.gov/42986463/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-09","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/42986463/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/42986463/"},{"label":"PMC 正文入口（未核验）","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC13740099/"}],"reviewNote":"已逐篇阅读原始摘要；正文及补充材料未完成核验。","mainTextVerification":{"status":"pending","scope":"PubMed已确认PMC入口（PMC13740099）；本轮尚未逐段核对正式正文。","source":"https://doi.org/10.1007/s00429-026-03217-2"},"supplementVerification":{"status":"pending","note":"尚未核对附件清单及内容。","files":[]}},{"pmid":"42986415","titleZh":"伏隔核多巴胺释放的GABA调控存在性别差异并受可卡因暴露改变","regions":["Basal ganglia / striatum"],"species":["Mouse (Mus musculus)"],"behaviors":[],"methods":["Electrophysiological recording","Pharmacological perturbation","Genetic and molecular methods","Computational modeling and analysis"],"category":"Structure and computation","circuit":"Local GABA receptors and cholinergic interneurons → dopamine release in NAc core","circuitZh":"伏隔核核心局部GABA受体及胆碱能中间神经元调节多巴胺释放","methodsText":"离体快速扫描循环伏安法结合受体药理和单核转录组数据分析；比较雌雄小鼠及重复可卡因暴露条件。","finding":"GABA-B拮抗提升雄鼠释放，GABA-A拮抗增强效应偏雌鼠；重复暴露选择性减弱雌鼠GABA-A依赖的调控。","novelty":"药理支持GABA-B效应经胆碱能中间神经元间接实现，GABA-A可能更直接，但不能据此确证末梢受体定位或成瘾行为。","id":"42986415","date":"2026-11-05","dateLabel":"FIRST PUBLICATION","doi":"10.1007/s00213-026-07200-x","title":"GABA regulation of dopamine release in the nucleus accumbens is sexually dimorphic and changed by cocaine exposure.","journal":"Psychopharmacology","subregions":[],"url":"https://pubmed.ncbi.nlm.nih.gov/42986415/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-09","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/42986415/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/42986415/"}],"reviewNote":"已逐篇阅读原始摘要；正文及补充材料未完成核验。","mainTextVerification":{"status":"pending","scope":"本轮未核对正式正文；出版社全文尚待查阅。","source":"https://doi.org/10.1007/s00213-026-07200-x"},"supplementVerification":{"status":"pending","note":"尚未核对附件清单及内容。","files":[]}},{"pmid":"42985974","titleZh":"蜜蜂味觉附肢传入在食道下区及脑中的体部拓扑组织","regions":["Other / distributed networks","Peripheral nervous system"],"species":["Honey bee (Apis mellifera)"],"behaviors":["Sensory processing"],"methods":["Neuroanatomical tract-tracing techniques","Histology and structural imaging"],"category":"Sensory and motor systems","circuit":"Antennal, mouthpart and foreleg sensory afferents → subesophageal zone → subesophageal–calycal tract","circuitZh":"触角、口器及前足感觉传入至食道下区，再涉及食道下区至蘑菇体萼部通路","methodsText":"对主要味觉附肢进行荧光顺行群体示踪，并逆向标记食道下区至萼部通路。","finding":"不同附肢占据相对独立的传入区域；该通路树突与小颚（maxillae）感觉传入区重叠。","novelty":"提供外周味觉传入与中央输出的结构对应；区域重叠不等于已测得突触或行为因果。","id":"42985974","date":"2026-11-05","dateLabel":"ONLINE PUBLICATION","doi":"10.1002/cne.70221","title":"Somatotopic Organization of Sensory Inputs From Taste Appendages in the Subesophageal Zone and Brain of the Honey Bee Apis mellifera.","journal":"The Journal of comparative neurology","subregions":[],"url":"https://pubmed.ncbi.nlm.nih.gov/42985974/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-09","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/42985974/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/42985974/"},{"label":"PMC 正文入口（未核验）","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC13737438/"}],"reviewNote":"已逐篇阅读原始摘要；正文及补充材料未完成核验。","mainTextVerification":{"status":"pending","scope":"PubMed已确认PMC入口（PMC13737438）；本轮尚未逐段核对正式正文。","source":"https://doi.org/10.1002/cne.70221"},"supplementVerification":{"status":"pending","note":"尚未核对附件清单及内容。","files":[]}},{"pmid":"42985837","titleZh":"小鼠上丘远程抑制性与兴奋性投射的差异","regions":["Midbrain","Thalamus","Epithalamus","Pons / hindbrain","Other / distributed networks"],"species":["Mouse (Mus musculus)"],"behaviors":[],"methods":["Neuroanatomical tract-tracing techniques","Histology and structural imaging"],"category":"Structure and computation","circuit":"vGAT+ versus vGlut2+ superior colliculus → distinct diencephalic, midbrain and hindbrain targets","circuitZh":"上丘vGAT阳性与vGlut2阳性神经元至间脑、中脑和后脑的不同靶点","methodsText":"按上丘投射神经元的递质标志分组，对远距离靶区进行解剖分布比较。","finding":"两类投射在丘脑、中脑、后脑的靶区覆盖不同；共同靶区也常呈现不同亚区或左右侧分布。","novelty":"将递质身份纳入上丘输出图谱；结构分布不能推断各分支在行为中的功能。","id":"42985837","date":"2026-11-05","dateLabel":"ONLINE PUBLICATION","doi":"10.1002/cne.70216","title":"Distinct Long-Range Inhibitory and Excitatory Projections From the Mouse Superior Colliculus.","journal":"The Journal of comparative neurology","subregions":[],"url":"https://pubmed.ncbi.nlm.nih.gov/42985837/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-09","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/42985837/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/42985837/"},{"label":"PMC 正文入口（未核验）","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC13736815/"}],"reviewNote":"已逐篇阅读原始摘要；正文及补充材料未完成核验。","mainTextVerification":{"status":"pending","scope":"PubMed已确认PMC入口（PMC13736815）；本轮尚未逐段核对正式正文。","source":"https://doi.org/10.1002/cne.70216"},"supplementVerification":{"status":"pending","note":"尚未核对附件清单及内容。","files":[]}},{"pmid":"42985523","titleZh":"PP2A依赖的GABA-B受体下调调控生长抑素中间神经元的功能及可塑性","regions":["Hippocampal formation"],"species":[],"behaviors":[],"methods":["Electron microscopy and connectomics","Electrophysiological recording","Pharmacological perturbation"],"category":"Structure and computation","circuit":"Hippocampal SST interneuron feedback inhibition and long-range inputs to CA1","circuitZh":"海马SST中间神经元反馈抑制及长程输入至CA1","methodsText":"定量冷冻断裂复制免疫电镜、离体电生理与药理干预联合评估膜受体与突触可塑性。","finding":"GABA-B受体激活通过PP2A依赖过程减少表面GABA-B受体、mGluR1α和Cav1.2；SST细胞GABA-B受体减少使CA1长程输入可塑性增强。","novelty":"把SST细胞膜分子调控与输入可塑性联系起来；未由摘要证明对学习行为或在体环路的作用。","id":"42985523","date":"2026-10-27","dateLabel":"FIRST PUBLICATION","doi":"10.1016/j.isci.2026.117878","title":"PP2A-dependent downregulation of GABAB receptors modulates somatostatin interneurons function and plasticity.","journal":"iScience","subregions":[],"url":"https://pubmed.ncbi.nlm.nih.gov/42985523/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-09","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/42985523/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/42985523/"},{"label":"PMC 正文入口（未核验）","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC13733333/"}],"reviewNote":"已逐篇阅读原始摘要；正文及补充材料未完成核验。","mainTextVerification":{"status":"pending","scope":"PubMed已确认PMC入口（PMC13733333）；本轮尚未逐段核对正式正文。","source":"https://doi.org/10.1016/j.isci.2026.117878"},"supplementVerification":{"status":"pending","note":"尚未核对附件清单及内容。","files":[]}},{"pmid":"42984932","titleZh":"未用药广泛性焦虑障碍患者的背外侧前额叶功能连接与有效连接","regions":["Prefrontal cortex (PFC)","Other cerebral cortex","Basal ganglia / striatum","Thalamus"],"species":["Human (Homo sapiens)"],"behaviors":["Affective and defensive behavior"],"methods":["MRI and functional neuroimaging","Computational modeling and analysis","Behavioral assays"],"category":"Emotion and social behavior","circuit":"DLPFC functional and Granger-directional associations with frontoparietal cortex, striatum and thalamus","circuitZh":"背外侧前额叶与额顶皮层、纹状体及丘脑的功能相关及格兰杰方向关联","methodsText":"比较40例未用药广泛性焦虑患者与40名对照的静息态种子连接和格兰杰有效连接，并结合点探测与情绪Stroop任务。","finding":"患者的部分额顶功能连接增强，DLPFC至尾状核、丘脑等的方向性估计降低；部分指标与症状或注意偏向关联。","novelty":"连接方向是统计推断而非神经投射或因果，横断面相关无法确定疾病机制。","id":"42984932","date":"2026-09-03","dateLabel":"FIRST PUBLICATION","doi":"10.31083/AP51187","title":"Functional and Effective Connectivity Characteristics of the Dorsolateral Prefrontal Cortex in Drug-Naïve Patients with Generalized Anxiety Disorder.","journal":"Alpha psychiatry","subregions":[],"url":"https://pubmed.ncbi.nlm.nih.gov/42984932/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-09","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/42984932/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/42984932/"},{"label":"PMC 正文入口（未核验）","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC13731998/"}],"reviewNote":"已逐篇阅读原始摘要；正文及补充材料未完成核验。","mainTextVerification":{"status":"pending","scope":"PubMed已确认PMC入口（PMC13731998）；本轮尚未逐段核对正式正文。","source":"https://doi.org/10.31083/AP51187"},"supplementVerification":{"status":"pending","note":"尚未核对附件清单及内容。","files":[]}},{"pmid":"42983093","titleZh":"亲历与观察攻击引发共享的行为和神经改变","regions":["Hypothalamus","Other / distributed networks"],"species":[],"behaviors":["Social and reproductive behavior","Affective and defensive behavior","Learning and memory"],"methods":["Behavioral assays","Computational modeling and analysis"],"category":"Emotion and social behavior","circuit":"Distributed subcortical aggression network engaged by experience and observation","circuitZh":"亲历与观察共同招募的分布式皮层下攻击网络","methodsText":"纵向记录皮层下社会行为网络中特定细胞类型的神经活动，比较亲历和观察攻击后在新情境中的行为，并进行多区域建模。","finding":"两种训练共享主动适应的行为策略及持久神经变化；模型提示核心攻击网络的抑制降低，作者报告其对适应改变必要。","novelty":"比较亲历与观察的共享机制；摘要未明确完整节点和突触连线，也不应把模型推断等同逐突触测量。","id":"42983093","date":"2026-11-04","dateLabel":"FIRST PUBLICATION","doi":"10.1038/s41586-026-11217-9","title":"Aggression experience and observation drive shared behavioural and neural changes.","journal":"Nature","subregions":[],"url":"https://pubmed.ncbi.nlm.nih.gov/42983093/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-09","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/42983093/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/42983093/"}],"reviewNote":"已逐篇阅读原始摘要；正文及补充材料未完成核验。","mainTextVerification":{"status":"pending","scope":"本轮未核对正式正文；出版社全文尚待查阅。","source":"https://doi.org/10.1038/s41586-026-11217-9"},"supplementVerification":{"status":"pending","note":"尚未核对附件清单及内容。","files":[]}},{"pmid":"42983091","titleZh":"生态与社会线索协调果蝇群体求偶","regions":["Olfactory system","Other / distributed networks"],"species":["Fruit fly (Drosophila erecta)","Fruit fly (Drosophila melanogaster)"],"behaviors":["Sensory processing","Social and reproductive behavior"],"methods":["Behavioral assays"],"category":"Emotion and social behavior","circuit":"Food odour modulates conserved courtship drive nodes; group-generated visual motion feeds back to arousal","circuitZh":"食物气味调节保守求偶驱动节点，群体产生的视觉运动再反馈放大唤醒","methodsText":"比较不同果蝇物种在食物与群体环境下的求偶；结合视觉运动和嗅觉线索及跨物种环路分析。","finding":"食物气味在D. erecta中构成求偶唤醒门控；群体追逐产生的视觉运动进一步放大唤醒。在D. melanogaster中，食物气味有促进作用但非必需。","novelty":"说明保守求偶系统可在不同物种呈现不同感官阈值；群体感觉反馈并非单一已确认的直接突触。","id":"42983091","date":"2026-11-04","dateLabel":"FIRST PUBLICATION","doi":"10.1038/s41586-026-11209-9","title":"Ecological and social cues orchestrate concerted courtship in Drosophila.","journal":"Nature","subregions":[],"url":"https://pubmed.ncbi.nlm.nih.gov/42983091/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-09","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/42983091/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/42983091/"}],"reviewNote":"已逐篇阅读原始摘要；正文及补充材料未完成核验。","mainTextVerification":{"status":"pending","scope":"本轮未核对正式正文；出版社全文尚待查阅。","source":"https://doi.org/10.1038/s41586-026-11209-9"},"supplementVerification":{"status":"pending","note":"尚未核对附件清单及内容。","files":[]}}];
 for(const p of followUp)for(const species of p.species)if(!window.ATLAS_TAXONOMY.species.includes(species))window.ATLAS_TAXONOMY.species.push(species);
 added.push(...followUp);
 const pmids=new Set(window.CIRCUIT_PAPERS.map(p=>p.pmid));
 const dois=new Set(window.CIRCUIT_PAPERS.map(p=>p.doi?.toLowerCase()).filter(Boolean));
 window.NOV9_ADDITIONS=added.filter(p=>!pmids.has(p.pmid)&&!dois.has(p.doi.toLowerCase()));
 window.CIRCUIT_PAPERS.push(...window.NOV9_ADDITIONS);
 const fresh=[{"pmid":"43003688","id":"43003688","title":"The nucleus of the lateral olfactory tract is required for learning odor-guided food avoidance.","titleZh":"外侧嗅束核是学习气味引导的食物回避所必需的","species":["Mouse (Mus musculus)"],"regions":["Olfactory system","Amygdala"],"subregions":[],"behaviors":["Learning and memory","Affective and defensive behavior","Ingestive behavior","Sensory processing"],"methods":["Chemogenetics","Behavioral assays"],"circuit":"Nucleus of the lateral olfactory tract within olfactory–amygdala networks","circuitZh":"嗅觉—杏仁核网络中的外侧嗅束核","methodsText":"在雌雄小鼠中定向干预外侧嗅束核，对照气味检测、辨别和非嗅觉线索的恐惧条件化。","finding":"干预削弱气味与不适联结的获得和表达；摘要所述对照任务未出现相同效应。","novelty":"显示该核在气味回避学习中的选择性作用；核团干预不能单独确定哪一条输入或输出投射必需。","category":"Structure and computation","journal":"The Journal of neuroscience : the official journal of the Society for Neuroscience","date":"2026-11-09","dateLabel":"FIRST PUBLICATION","doi":"10.1523/JNEUROSCI.1156-26.2026","url":"https://pubmed.ncbi.nlm.nih.gov/43003688/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-10","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/43003688/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/43003688/"}],"reviewNote":"基于 PubMed 原始摘要。尚未完成正式正文及附件核验。 DOI入口未返回可读正式正文，待查出版商版本。","mainTextVerification":{"status":"pending","source":"https://doi.org/10.1523/JNEUROSCI.1156-26.2026","scope":"DOI入口未返回可读正式正文，待查出版商版本。"},"supplementVerification":{"status":"pending","note":"附件清单及内容待核验。","files":[]}},{"pmid":"43003687","id":"43003687","title":"Subliminal beauty engages the brain's valuation circuits.","titleZh":"未进入意识的面孔吸引力与脑价值评估网络活动相关","species":["Human (Homo sapiens)"],"regions":["Prefrontal cortex (PFC)","Basal ganglia / striatum","Other cerebral cortex"],"subregions":[],"behaviors":["Decision-making and reward","Sensory processing"],"methods":["MRI and functional neuroimaging","Behavioral assays"],"circuit":"Fusiform face area, anterior ventral striatum and ventromedial prefrontal cortex during face valuation","circuitZh":"面孔价值评估中的梭状回面孔区、前腹侧纹状体和腹内侧前额叶","methodsText":"以连续闪烁抑制呈现不同吸引力的面孔，结合逐试次知觉报告、功能MRI及扫描后评分。","finding":"腹内侧前额叶的信号在可见和报告不可见条件下均与吸引力评分相关；不可见时梭状回反应与价值区信号相关。","novelty":"区分可见性条件下的价值相关信号；跨区相关不等于定向连接或因果作用，也不直接证明选择改变。","category":"Structure and computation","journal":"The Journal of neuroscience : the official journal of the Society for Neuroscience","date":"2026-11-09","dateLabel":"FIRST PUBLICATION","doi":"10.1523/JNEUROSCI.2265-25.2026","url":"https://pubmed.ncbi.nlm.nih.gov/43003687/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-10","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/43003687/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/43003687/"}],"reviewNote":"基于 PubMed 原始摘要。尚未完成正式正文及附件核验。 DOI入口未返回可读正式正文，待查出版商版本。","mainTextVerification":{"status":"pending","source":"https://doi.org/10.1523/JNEUROSCI.2265-25.2026","scope":"DOI入口未返回可读正式正文，待查出版商版本。"},"supplementVerification":{"status":"pending","note":"附件清单及内容待核验。","files":[]}},{"pmid":"43001849","id":"43001849","title":"Dual-feature selectivity enables bidirectional coding in visual cortical neurons.","titleZh":"双特征选择性使视觉皮层神经元实现双向编码","species":["Macaque (Macaca spp.)","Mouse (Mus musculus)"],"regions":["Other cerebral cortex"],"subregions":[],"behaviors":["Sensory processing"],"methods":["Electrophysiological recording","Computational modeling and analysis"],"circuit":"Visual cortical populations with paired enhancing and suppressing stimulus features","circuitZh":"由促发放和抑制发放的成对刺激特征刻画的视觉皮层群体","methodsText":"结合猕猴视觉皮层神经记录与预测模型识别双向调谐特征，并在小鼠视觉皮层数据中检验其普遍性。","finding":"许多神经元对两类不同特征分别表现增强和抑制反应，可形成近似低维的反应轴；该模式也见于小鼠数据。","novelty":"超越单向特征检测描述；抑制性连线解释与既有解剖证据一致，但此处的响应调谐本身并非突触因果证据。","category":"Structure and computation","journal":"eLife","date":"2026-11-09","dateLabel":"FIRST PUBLICATION","doi":"10.7554/eLife.109861","url":"https://pubmed.ncbi.nlm.nih.gov/43001849/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-10","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/43001849/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/43001849/"},{"label":"eLife 正式版本元数据","url":"https://api.elifesciences.org/articles/109861"}],"reviewNote":"基于 PubMed 原始摘要。尚未完成正式正文及附件核验。 已确认正式版本（10.7554/eLife.109861.3），只核对了部分引言和结果，方法与结果尚未读完。","mainTextVerification":{"status":"pending","source":"https://doi.org/10.7554/eLife.109861","scope":"已确认正式版本（10.7554/eLife.109861.3），只核对了部分引言和结果，方法与结果尚未读完。"},"supplementVerification":{"status":"pending","note":"附件清单及内容待核验。","files":[]}},{"pmid":"43001211","id":"43001211","title":"White matter damage across frontal-subcortical circuits in carbon monoxide intoxication: Insights from fixel-based analysis.","titleZh":"一氧化碳中毒后额叶—皮层下环路的白质损伤：基于纤维束成分的分析","species":["Human (Homo sapiens)"],"regions":["Prefrontal cortex (PFC)","Basal ganglia / striatum","Thalamus","Other cerebral cortex"],"subregions":[],"behaviors":["Learning and memory"],"methods":["MRI and functional neuroimaging","Behavioral assays"],"circuit":"Frontal–subcortical white-matter pathways after carbon monoxide intoxication","circuitZh":"一氧化碳中毒后的额叶—皮层下白质通路","methodsText":"比较慢性期不同认知损害程度患者与对照的结构MRI和扩散指标，分析其与认知评分关系。","finding":"认知正常的患者也可见扣带束损伤；痴呆组多条白质通路异常，额叶和脑室周围指标与执行功能相关。","novelty":"用纤维束成分指标细化损伤分布；横断面相关不能证明损伤导致某项认知障碍，扩散指标也不直接测量突触。","category":"Structure and computation","journal":"European journal of radiology open","date":"2026-11-01","dateLabel":"FIRST PUBLICATION","doi":"10.1016/j.ejro.2026.100823","url":"https://pubmed.ncbi.nlm.nih.gov/43001211/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-10","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/43001211/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/43001211/"}],"reviewNote":"基于 PubMed 原始摘要。尚未完成正式正文及附件核验。 PMC页面不可用，Europe PMC正文XML请求超时。","mainTextVerification":{"status":"pending","source":"https://doi.org/10.1016/j.ejro.2026.100823","scope":"PMC页面不可用，Europe PMC正文XML请求超时。"},"supplementVerification":{"status":"pending","note":"附件清单及内容待核验。","files":[]}},{"pmid":"43001052","id":"43001052","title":"Can qualia be geometric? A geometro-diffusion framework for the relational structure of color experience.","titleZh":"感质可以具有几何结构吗？颜色体验关系的几何扩散模型","species":["Human (Homo sapiens)"],"regions":["Other / distributed networks"],"subregions":[],"behaviors":["Sensory processing"],"methods":["Computational modeling and analysis","Electron microscopy and connectomics"],"circuit":"Modeled propagation of color representations on a human structural connectome","circuitZh":"在人类结构连接组上模拟颜色表征传播","methodsText":"在既有人类结构连接组上构建扩散和非线性放电模型，以有限颜色集拟合表征，在新颜色集上比较感知色差参照。","finding":"模型传播后的表征保留了大部分色差关系，未超过直接使用CIELAB距离的基准。","novelty":"提供可检验的计算模型；未采集新的受试者数据，表征相似性不能证明主观体验由该机制产生。","category":"Structure and computation","journal":"Cognitive neurodynamics","date":"2026-11-07","dateLabel":"FIRST PUBLICATION","doi":"10.1007/s11571-026-10577-2","url":"https://pubmed.ncbi.nlm.nih.gov/43001052/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-10","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/43001052/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/43001052/"}],"reviewNote":"基于 PubMed 原始摘要。尚未完成正式正文及附件核验。 Springer正式页面可读，正文及所列附件尚未读完。","mainTextVerification":{"status":"pending","source":"https://doi.org/10.1007/s11571-026-10577-2","scope":"Springer正式页面可读，正文及所列附件尚未读完。"},"supplementVerification":{"status":"pending","note":"出版社确认有补充材料，尚未阅读。","files":[]}},{"pmid":"43000497","id":"43000497","title":"Somatosensory cortex shapes perceptual decision bias via the superior colliculus.","titleZh":"体感皮层经上丘调节知觉决策偏向","species":["Mouse (Mus musculus)"],"regions":["Other cerebral cortex","Midbrain"],"subregions":[],"behaviors":["Sensory processing","Decision-making and reward"],"methods":["Electrophysiological recording","Behavioral assays","Computational modeling and analysis"],"circuit":"Primary somatosensory cortex–superior colliculus pathway in whisker detection","circuitZh":"触须检测中的初级体感皮层—上丘通路","methodsText":"在小鼠触须刺激检测任务中比较单侧与双侧体感皮层、上丘干预，并结合上丘群体活动记录及选择解码。","finding":"单侧干预改变选择偏向；上丘损伤后额外抑制体感皮层未进一步降低表现，体感皮层抑制亦削弱上丘感觉诱发活动。","novelty":"将偏向变化与感觉敏感度区分；实验支持上丘依赖性，但单凭摘要不能把作用归于直接单突触投射。","category":"Structure and computation","journal":"Nature communications","date":"2026-10-10","dateLabel":"FIRST PUBLICATION","doi":"10.1038/s41467-026-78331-0","url":"https://pubmed.ncbi.nlm.nih.gov/43000497/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-10","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/43000497/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/43000497/"}],"reviewNote":"基于 PubMed 原始摘要。尚未完成正式正文及附件核验。 出版社入口跳转至验证页面，未取得可核对的正式正文。","mainTextVerification":{"status":"pending","source":"https://doi.org/10.1038/s41467-026-78331-0","scope":"出版社入口跳转至验证页面，未取得可核对的正式正文。"},"supplementVerification":{"status":"pending","note":"附件清单及内容待核验。","files":[]}}];
 const currentIds=new Set(window.CIRCUIT_PAPERS.map(p=>p.pmid));
 const currentDois=new Set(window.CIRCUIT_PAPERS.map(p=>p.doi?.toLowerCase()).filter(Boolean));
 window.NOV10_ADDITIONS=fresh.filter(p=>!currentIds.has(p.pmid)&&!currentDois.has(p.doi.toLowerCase()));
 window.CIRCUIT_PAPERS.push(...window.NOV10_ADDITIONS);
 window.ATLAS_TAXONOMY.species.push('American bullfrog (Aquarana catesbeiana)');
 const nextBatch=[{"pmid":"43009077","id":"43009077","title":"Hibernation improves neural performance during oxygen and glucose deprivation in the spinal cord, brainstem, and forebrain of the American bullfrog.","titleZh":"冬眠提高美国牛蛙脊髓、脑干和前脑在缺氧缺糖下的神经活动耐受性","species":["American bullfrog (Aquarana catesbeiana)"],"regions":["Spinal cord","Pons / hindbrain","Other / distributed networks"],"subregions":[],"behaviors":["Homeostatic and autonomic regulation"],"methods":["Electrophysiological recording"],"circuit":"Brainstem respiratory network and separately recorded spinal and forebrain preparations","circuitZh":"脑干呼吸网络及分别记录的脊髓和前脑制备","methodsText":"离体记录并比较冬眠与对照牛蛙在缺氧缺糖时的神经活动。","finding":"冬眠组的活动耐受性在三个制备中均有提升。","novelty":"支持耐受变化不局限于呼吸网络；独立制备不能证明三个区域间的连线。","category":"Homeostasis and motivation","journal":"Respiratory physiology & neurobiology","date":"2026-11-10","dateLabel":"FIRST PUBLICATION","doi":"10.1016/j.resp.2026.104675","url":"https://pubmed.ncbi.nlm.nih.gov/43009077/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-12","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/43009077/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/43009077/"}],"reviewNote":"已读原始摘要；正式正文及补充材料未完成阅读。","mainTextVerification":{"status":"pending","source":"https://doi.org/10.1016/j.resp.2026.104675","scope":"正式正文尚未完成阅读。"},"supplementVerification":{"status":"pending","note":"尚未核对出版社附件清单及内容。","files":[]}},{"pmid":"43008734","id":"43008734","title":"Brainstem orexigenic neurons drive long-term energy balance via distributed hypothalamic circuits.","titleZh":"脑干促摄食神经元通过分布式下丘脑环路调节长期能量平衡","species":[],"regions":["Pons / hindbrain","Hypothalamus"],"subregions":[],"behaviors":["Ingestive behavior","Homeostatic and autonomic regulation"],"methods":["Neuroanatomical tract-tracing techniques","Optogenetics","Chemogenetics","Behavioral assays"],"circuit":"NTS NPY neurons → parallel hypothalamic targets","circuitZh":"孤束核 NPY 神经元→并行下丘脑靶区","methodsText":"结合解剖示踪、选择性激活和消融，观察摄食与体重。","finding":"并行投射分别促进摄食；长期激活增加摄食和体重，但消融未扰乱基础能量稳态。","novelty":"区分诱发摄食与维持基础稳态；摘要未明示实验物种，待正文确认。","category":"Homeostasis and motivation","journal":"Current biology : CB","date":"2026-11-10","dateLabel":"FIRST PUBLICATION","doi":"10.1016/j.cub.2026.10.048","url":"https://pubmed.ncbi.nlm.nih.gov/43008734/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-12","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/43008734/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/43008734/"}],"reviewNote":"已读原始摘要；正式正文及补充材料未完成阅读。","mainTextVerification":{"status":"pending","source":"https://doi.org/10.1016/j.cub.2026.10.048","scope":"正式正文尚未完成阅读。"},"supplementVerification":{"status":"pending","note":"尚未核对出版社附件清单及内容。","files":[]}},{"pmid":"43007027","id":"43007027","title":"Chemogenetic activation of parvalbumin interneurons in the piriform cortex alleviates hippocampal focal seizures.","titleZh":"化学遗传激活梨状皮层小清蛋白中间神经元可减轻海马局灶性癫痫发作","species":["Mouse (Mus musculus)"],"regions":["Olfactory system","Hippocampal formation"],"subregions":[],"behaviors":[],"methods":["Chemogenetics","Electrophysiological recording","Computational modeling and analysis"],"circuit":"Anterior piriform PV interneurons and hippocampal seizure network","circuitZh":"前梨状皮层 PV 中间神经元与海马发作网络","methodsText":"在小鼠颞叶癫痫模型中选择性激活前梨状皮层 PV 细胞，并纵向记录多区局部场电位。","finding":"自发发作频率与持续时间下降，发作间期频谱及功能连接改变。","novelty":"支持梨状皮层细胞群对发作网络的调节；不等于确认直接投射。","category":"Structure and computation","journal":"Epilepsia","date":"2026-11-10","dateLabel":"FIRST PUBLICATION","doi":"10.1002/epi.70578","url":"https://pubmed.ncbi.nlm.nih.gov/43007027/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-12","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/43007027/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/43007027/"}],"reviewNote":"已读原始摘要；正式正文及补充材料未完成阅读。","mainTextVerification":{"status":"pending","source":"https://doi.org/10.1002/epi.70578","scope":"正式正文尚未完成阅读。"},"supplementVerification":{"status":"pending","note":"尚未核对出版社附件清单及内容。","files":[]}},{"pmid":"43004566","id":"43004566","title":"Functional brain connectivity in patients with anorexia nervosa before and after short-term weight restoration.","titleZh":"神经性厌食患者短期体重恢复前后的脑功能连接","species":["Human (Homo sapiens)"],"regions":["Other cerebral cortex","Cerebellum","Other / distributed networks"],"subregions":[],"behaviors":["Homeostatic and autonomic regulation"],"methods":["MRI and functional neuroimaging","Computational modeling and analysis"],"circuit":"Cingulo–occipito–cerebellar functional network","circuitZh":"扣带—枕叶—小脑功能网络","methodsText":"比较117名患者和117名对照的静息态功能连接；73名患者在短期体重恢复后复测。","finding":"低体重患者的该网络连接较强，恢复后下降；连接变化与血浆瘦素变化有关。","novelty":"提供纵向功能连接证据；观察性关系不能证明瘦素的因果作用。","category":"Homeostasis and motivation","journal":"Journal of child psychology and psychiatry, and allied disciplines","date":"2026-11-09","dateLabel":"FIRST PUBLICATION","doi":"10.1111/jcpp.70262","url":"https://pubmed.ncbi.nlm.nih.gov/43004566/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-12","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/43004566/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/43004566/"}],"reviewNote":"已读原始摘要；正式正文及补充材料未完成阅读。","mainTextVerification":{"status":"pending","source":"https://doi.org/10.1111/jcpp.70262","scope":"正式正文尚未完成阅读。"},"supplementVerification":{"status":"pending","note":"尚未核对出版社附件清单及内容。","files":[]}}];
 const seenIds=new Set(window.CIRCUIT_PAPERS.map(p=>p.pmid)), seenDois=new Set(window.CIRCUIT_PAPERS.map(p=>p.doi?.toLowerCase()).filter(Boolean));
 window.NOV12_ADDITIONS=nextBatch.filter(p=>!seenIds.has(p.pmid)&&!seenDois.has(p.doi.toLowerCase()));
 window.CIRCUIT_PAPERS.push(...window.NOV12_ADDITIONS);
 const late=[{"pmid":"43016200","id":"43016200","title":"A Correlative Light and Electron Microscopy Workflow for Nanoscale Three-Dimensional Reconstruction of Synaptic Projections From the Thalamic Reticular Nucleus.","titleZh":"丘脑网状核突触投射的纳米尺度三维重建","species":["Mouse (Mus musculus)"],"regions":["Thalamus"],"subregions":[],"behaviors":[],"methods":["Histology and structural imaging","Electron microscopy and connectomics"],"circuit":"Thalamic reticular nucleus → thalamic neuropil","circuitZh":"丘脑网状核→丘脑神经毡","methodsText":"相关光电显微成像与连续切片重建。","finding":"代表性轴突有多个沿途膨体，并与多个突触后树突截面接触。","novelty":"有具体投射的超微结构结果；单个代表性片段不代表全通路，也未检验功能。","category":"Structure and computation","journal":"Microscopy research and technique","date":"2026-11-11","dateLabel":"FIRST PUBLICATION","doi":"10.1002/jemt.70196","url":"https://pubmed.ncbi.nlm.nih.gov/43016200/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-12","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/43016200/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/43016200/"}],"reviewNote":"已读原始摘要；正式正文及补充材料未完成核验。","mainTextVerification":{"status":"pending","source":"https://doi.org/10.1002/jemt.70196","scope":"未完成正式正文阅读。"},"supplementVerification":{"status":"pending","note":"尚未核对正式附件清单及内容。","files":[]}},{"pmid":"43015849","id":"43015849","title":"Altered functional connectivity in neural circuits of bipolar disorder and problematic gaming: a resting-state fMRI study.","titleZh":"双相障碍与问题性游戏的脑环路功能连接改变","species":["Human (Homo sapiens)"],"regions":["Thalamus","Amygdala"],"subregions":[],"behaviors":["Decision-making and reward"],"methods":["MRI and functional neuroimaging","Computational modeling and analysis"],"circuit":"Left thalamus–right amygdala functional connectivity","circuitZh":"左丘脑—右杏仁核功能连接","methodsText":"对73名参与者开展静息态 fMRI 与种子连接分析。","finding":"该连接在合并问题性游戏组更强，且与游戏严重度相关。","novelty":"区分合并与未合并问题性游戏；横断面连接不能证明因果或直接投射。","category":"Structure and computation","journal":"Annals of general psychiatry","date":"2026-08-16","dateLabel":"FIRST PUBLICATION","doi":"10.1186/s12991-026-00693-y","url":"https://pubmed.ncbi.nlm.nih.gov/43015849/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-12","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/43015849/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/43015849/"}],"reviewNote":"已读原始摘要；正式正文及补充材料未完成核验。","mainTextVerification":{"status":"pending","source":"https://doi.org/10.1186/s12991-026-00693-y","scope":"未完成正式正文阅读。"},"supplementVerification":{"status":"pending","note":"尚未核对正式附件清单及内容。","files":[]}},{"pmid":"43015311","id":"43015311","title":"Experience modifies the synaptome architecture in the developing and adult mouse brain.","titleZh":"经历改变发育期和成年小鼠脑的突触组结构","species":["Mouse (Mus musculus)"],"regions":["Other / distributed networks"],"subregions":[],"behaviors":["Sensory processing"],"methods":["Histology and structural imaging","Computational modeling and analysis"],"circuit":"Brain-wide excitatory synapse populations","circuitZh":"全脑兴奋性突触群","methodsText":"比较环境丰富化与单眼视觉剥夺后逾百脑区的突触亚型分布。","finding":"两类经历改变不同突触亚型；发育期与成年期存在相似的重组特征。","novelty":"突触群分布与连接组对应，不等于直接确认逐突触伙伴或功能。","category":"Structure and computation","journal":"Nature communications","date":"2026-11-11","dateLabel":"FIRST PUBLICATION","doi":"10.1038/s41467-026-78702-7","url":"https://pubmed.ncbi.nlm.nih.gov/43015311/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-12","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/43015311/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/43015311/"}],"reviewNote":"已读原始摘要；正式正文及补充材料未完成核验。","mainTextVerification":{"status":"pending","source":"https://doi.org/10.1038/s41467-026-78702-7","scope":"未完成正式正文阅读。"},"supplementVerification":{"status":"pending","note":"尚未核对正式附件清单及内容。","files":[]}},{"pmid":"43015305","id":"43015305","title":"The claustrum contributes to working memory maintenance in mice.","titleZh":"屏状核参与小鼠工作记忆维持","species":["Mouse (Mus musculus)"],"regions":["Other / distributed networks"],"subregions":[],"behaviors":["Learning and memory"],"methods":["Optical recording of neural activity","Chemogenetics","Optogenetics","Behavioral assays"],"circuit":"Claustral neuronal populations during working memory","circuitZh":"工作记忆任务中的屏状核神经元群","methodsText":"在感觉引导任务中结合微型内窥钙成像和选择性干预。","finding":"屏状核群体活动在延迟期保留线索信息；降低兴奋性损害任务表现。","novelty":"将延迟期群体表征与干预结果结合；摘要未解析具体的长程投射。","category":"Memory and sleep","journal":"Nature communications","date":"2026-10-14","dateLabel":"FIRST PUBLICATION","doi":"10.1038/s41467-026-78363-6","url":"https://pubmed.ncbi.nlm.nih.gov/43015305/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-12","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/43015305/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/43015305/"}],"reviewNote":"已读原始摘要；正式正文及补充材料未完成核验。","mainTextVerification":{"status":"pending","source":"https://doi.org/10.1038/s41467-026-78363-6","scope":"未完成正式正文阅读。"},"supplementVerification":{"status":"pending","note":"尚未核对正式附件清单及内容。","files":[]}},{"pmid":"43015284","id":"43015284","title":"Delayed brain network energy development in preterm youth impairs cognitive function: evidence from the longitudinal ABCD study.","titleZh":"早产青少年脑网络能量发育延迟与认知功能的关系","species":["Human (Homo sapiens)"],"regions":["Other cerebral cortex","Other / distributed networks"],"subregions":[],"behaviors":[],"methods":["MRI and functional neuroimaging","Computational modeling and analysis"],"circuit":"Sensorimotor and higher-cognitive temporoparietal functional networks","circuitZh":"感觉运动及高级认知颞顶功能网络","methodsText":"分析 ABCD 纵向静息态 fMRI，并用 HCP 系列资料考察年龄模式。","finding":"早产组两类网络的估算能量较低；颞顶网络指标与晶体认知相关。","novelty":"提供纵向关联；网络能量是模型指标，不是脑代谢实测，也不支持因果结论。","category":"Structure and computation","journal":"Translational psychiatry","date":"2026-08-15","dateLabel":"FIRST PUBLICATION","doi":"10.1038/s41398-026-04326-6","url":"https://pubmed.ncbi.nlm.nih.gov/43015284/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-12","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/43015284/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/43015284/"}],"reviewNote":"已读原始摘要；正式正文及补充材料未完成核验。","mainTextVerification":{"status":"pending","source":"https://doi.org/10.1038/s41398-026-04326-6","scope":"未完成正式正文阅读。"},"supplementVerification":{"status":"pending","note":"尚未核对正式附件清单及内容。","files":[]}},{"pmid":"43013539","id":"43013539","title":"PPP1R1B differentially modulates alcohol intake and emotional comorbidity through distinct prefrontal circuits.","titleZh":"PPP1R1B 经不同前额叶通路调节饮酒和情绪共病","species":["Mouse (Mus musculus)"],"regions":["Prefrontal cortex (PFC)","Basal ganglia / striatum","Amygdala"],"subregions":[],"behaviors":["Ingestive behavior","Affective and defensive behavior"],"methods":["Chemogenetics","Neuroanatomical tract-tracing techniques","Electrophysiological recording","Genetic and molecular methods","Behavioral assays"],"circuit":"Prelimbic cortex → NAc core; infralimbic cortex → BLA","circuitZh":"前边缘皮层→伏隔核核心；下边缘皮层→基底外侧杏仁核","methodsText":"结合逆行示踪、电生理、化学遗传、空间蛋白组和选择性基因操作。","finding":"两条通路的操控均影响饮酒和焦虑样行为；只有前边缘—伏隔核核心通路的激活影响摘要报告的抑郁样行为。","novelty":"区分投射与分子效应；小鼠行为读出不能直接等同于人类共病。","category":"Emotion and social behavior","journal":"Proceedings of the National Academy of Sciences of the United States of America","date":"2026-11-11","dateLabel":"FIRST PUBLICATION","doi":"10.1073/pnas.2611266123","url":"https://pubmed.ncbi.nlm.nih.gov/43013539/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-12","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/43013539/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/43013539/"}],"reviewNote":"已读原始摘要；正式正文及补充材料未完成核验。","mainTextVerification":{"status":"pending","source":"https://doi.org/10.1073/pnas.2611266123","scope":"未完成正式正文阅读。"},"supplementVerification":{"status":"pending","note":"尚未核对正式附件清单及内容。","files":[]}}];
 const priorIds=new Set(window.CIRCUIT_PAPERS.map(p=>p.pmid)), priorDois=new Set(window.CIRCUIT_PAPERS.map(p=>p.doi?.toLowerCase()).filter(Boolean));
 window.NOV12_LATE_ADDITIONS=late.filter(p=>!priorIds.has(p.pmid)&&!priorDois.has(p.doi.toLowerCase()));
 window.CIRCUIT_PAPERS.push(...window.NOV12_LATE_ADDITIONS);
 const nov13=[{"pmid":"43021434","id":"43021434","title":"Evaluation of the role of P2 neurons on female post-mating changes in sleep and feeding in Drosophila melanogaster.","titleZh":"果蝇 P2 神经元是否介导雌蝇交配后的睡眠和摄食变化","species":["Fruit fly (Drosophila melanogaster)"],"regions":["Other / distributed networks"],"subregions":[],"behaviors":["Sleep and arousal","Ingestive behavior"],"methods":["Genetic and molecular methods","Behavioral assays"],"circuit":"P2 neurons and dorsal fan-shaped body","circuitZh":"P2 神经元与背侧扇形体","methodsText":"在已交配和未交配雌蝇中激活或沉默 P2 细胞，并测量睡眠和摄食。","finding":"P2 操控未阻断交配后日间睡眠缩短和摄食增加。","novelty":"提供针对候选细胞群的阴性证据，不排除其参与其他情境。","category":"Structure and computation","journal":"G3 (Bethesda, Md.)","date":"2026-11-12","dateLabel":"FIRST PUBLICATION","doi":"10.1093/g3journal/jkag319","url":"https://pubmed.ncbi.nlm.nih.gov/43021434/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-13","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/43021434/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/43021434/"}],"reviewNote":"已读原始摘要；正文及附件尚未完成核验。","mainTextVerification":{"status":"pending","source":"https://doi.org/10.1093/g3journal/jkag319","scope":"尚未完成正式正文阅读。"},"supplementVerification":{"status":"pending","note":"正式附件清单和内容尚待逐项核验。","files":[]}},{"pmid":"43020991","id":"43020991","title":"Neuronal Firing Frequency-based State Classification of the Lateral Habenula and Ventral Tegmental Area Microcircuit under Deep Brain Stimulation.","titleZh":"基于放电频率的外侧缰核—腹侧被盖区微环路深部刺激状态分类","species":[],"regions":["Epithalamus","Midbrain"],"subregions":[],"behaviors":[],"methods":["Computational modeling and analysis"],"circuit":"Lateral habenula ↔ VTA GABA microcircuit","circuitZh":"外侧缰核↔腹侧被盖区 GABA 微环路","methodsText":"建立受离子通道和突触约束的模型，并用放电特征聚类比较模拟刺激条件。","finding":"部分参数下模拟放电更接近模型定义的正常态。","novelty":"仅为计算结果，不是动物实验或临床疗效证据。","category":"Structure and computation","journal":"Bulletin of mathematical biology","date":"2026-11-12","dateLabel":"FIRST PUBLICATION","doi":"10.1007/s11538-026-01792-3","url":"https://pubmed.ncbi.nlm.nih.gov/43020991/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-13","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/43020991/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/43020991/"}],"reviewNote":"已读原始摘要；正文及附件尚未完成核验。","mainTextVerification":{"status":"pending","source":"https://doi.org/10.1007/s11538-026-01792-3","scope":"尚未完成正式正文阅读。"},"supplementVerification":{"status":"pending","note":"正式附件清单和内容尚待逐项核验。","files":[]}},{"pmid":"43020859","id":"43020859","title":"Persistent impairment of spatial hearing and neural binaural interaction after \"temporary\" noise-induced hearing loss.","titleZh":"暂时性噪声性听力损失后空间听觉和双耳神经交互长期受损","species":["Macaque (Macaca spp.)"],"regions":["Peripheral nervous system","Pons / hindbrain"],"subregions":[],"behaviors":["Sensory processing"],"methods":["Electrophysiological recording","Histology and structural imaging","Behavioral assays"],"circuit":"Cochlear ribbon synapses and binaural auditory brainstem processing","circuitZh":"耳蜗带状突触及脑干双耳听觉处理","methodsText":"对雌雄猕猴进行噪声暴露后随访听阈、空间听觉、脑干反应及突触形态。","finding":"听阈恢复后，空间听觉和脑干双耳交互指标仍受损；突触形态改变但未发现突触丢失。","novelty":"提示阈上缺陷可与突触形态变化共存；不能据此确定唯一病因。","category":"Structure and computation","journal":"Communications biology","date":"2026-10-12","dateLabel":"FIRST PUBLICATION","doi":"10.1038/s42003-026-11108-9","url":"https://pubmed.ncbi.nlm.nih.gov/43020859/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-13","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/43020859/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/43020859/"}],"reviewNote":"已读原始摘要；正文及附件尚未完成核验。","mainTextVerification":{"status":"pending","source":"https://doi.org/10.1038/s42003-026-11108-9","scope":"尚未完成正式正文阅读。"},"supplementVerification":{"status":"pending","note":"正式附件清单和内容尚待逐项核验。","files":[]}},{"pmid":"43020440","id":"43020440","title":"Arid1b haploinsufficiency weakens excitatory synaptic input to inhibitory interneurons beginning during early development.","titleZh":"Arid1b 单倍剂量不足自早期发育起减弱抑制性中间神经元的兴奋输入","species":["Mouse (Mus musculus)"],"regions":["Other cerebral cortex","Hippocampal formation"],"subregions":[],"behaviors":[],"methods":["Genetic and molecular methods","Electrophysiological recording"],"circuit":"Pyramidal cells → PV/SST interneurons in neocortex and CA1","circuitZh":"新皮层及 CA1 锥体细胞→PV/SST 中间神经元","methodsText":"在小鼠中间神经元祖细胞敲除一个 Arid1b 拷贝，分发育阶段测量脑片突触生理。","finding":"锥体细胞至中间神经元的兴奋输入减弱，反向抑制突触未见相同改变，早期自发网络事件受损。","novelty":"区分兴奋输入和抑制输出；不直接证明感觉或空间行为改变。","category":"Structure and computation","journal":"Neurobiology of disease","date":"2026-11-12","dateLabel":"FIRST PUBLICATION","doi":"10.1016/j.nbd.2026.107682","url":"https://pubmed.ncbi.nlm.nih.gov/43020440/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-13","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/43020440/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/43020440/"}],"reviewNote":"已读原始摘要；正文及附件尚未完成核验。","mainTextVerification":{"status":"pending","source":"https://doi.org/10.1016/j.nbd.2026.107682","scope":"尚未完成正式正文阅读。"},"supplementVerification":{"status":"pending","note":"正式附件清单和内容尚待逐项核验。","files":[]}},{"pmid":"43020052","id":"43020052","title":"Sub-second dopamine reinforcement shapes juvenile social play.","titleZh":"亚秒级多巴胺强化塑造幼年大鼠的社交玩耍","species":["Rat (Rattus norvegicus)"],"regions":["Midbrain","Basal ganglia / striatum"],"subregions":[],"behaviors":["Social and reproductive behavior"],"methods":["Optical recording of neural activity","Optogenetics","Behavioral assays","Computational modeling and analysis"],"circuit":"VTA dopamine projections → nucleus accumbens","circuitZh":"腹侧被盖区多巴胺投射→伏隔核","methodsText":"结合姿态分段、伏隔核多巴胺信号、强化学习模型和闭环光遗传干预。","finding":"多巴胺信号与玩耍动作快速耦合；在主动玩耍时刺激投射恢复 Shank3 缺失大鼠的互惠玩耍。","novelty":"区分亚秒行为与投射干预，不直接外推至人类。","category":"Structure and computation","journal":"Cell","date":"2026-11-11","dateLabel":"FIRST PUBLICATION","doi":"10.1016/j.cell.2026.10.040","url":"https://pubmed.ncbi.nlm.nih.gov/43020052/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-13","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/43020052/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/43020052/"}],"reviewNote":"已读原始摘要；正文及附件尚未完成核验。","mainTextVerification":{"status":"pending","source":"https://doi.org/10.1016/j.cell.2026.10.040","scope":"尚未完成正式正文阅读。"},"supplementVerification":{"status":"pending","note":"正式附件清单和内容尚待逐项核验。","files":[]}},{"pmid":"43016833","id":"43016833","title":"Differentiating language-specific from language-related network dynamics using dynamic functional connectivity analysis.","titleZh":"以动态功能连接区分语言特异与语言相关网络","species":["Human (Homo sapiens)"],"regions":["Other / distributed networks","Other cerebral cortex"],"subregions":[],"behaviors":[],"methods":["MRI and functional neuroimaging","Computational modeling and analysis"],"circuit":"Bilateral cortical language-related functional networks","circuitZh":"双侧皮层语言相关功能网络","methodsText":"复用 172 名 HCP 参与者的静息及语言任务 fMRI，对比动态连接变异和随时间变化趋势。","finding":"连接变异随状态改变；部分网络有任务敏感趋势，另一些接近静息模式。","novelty":"回顾性分析缺少行为指标；功能连接不证明直接投射或因果分工。","category":"Structure and computation","journal":"Cognitive neurodynamics","date":"2026-11-10","dateLabel":"FIRST PUBLICATION","doi":"10.1007/s11571-026-10579-0","url":"https://pubmed.ncbi.nlm.nih.gov/43016833/","source":"curated","reviewStatus":"full","reviewLevel":"full","verifiedOn":"2026-11-13","reviewSource":"https://europepmc.org/articles/PMC13751807","reviewSources":[{"label":"正式正文","url":"https://europepmc.org/articles/PMC13751807"}],"reviewNote":"已定向核对正式版方法、结果与局限性；未复算。","mainTextVerification":{"status":"targeted_reviewed","source":"https://europepmc.org/articles/PMC13751807","scope":"正式版研究设计、结果与局限性定向核对。"},"supplementVerification":{"status":"partial_reviewed","note":"已查唯一 DOCX 的图注及 ROI 表文本；嵌入图尚未逐幅核对。","files":[{"name":"Supplementary Material 1","url":"https://static-content.springer.com/esm/art%3A10.1007%2Fs11571-026-10579-0/MediaObjects/11571_2026_10579_MOESM1_ESM.docx","status":"partial_reviewed"}]}},{"pmid":"43020021","id":"43020021","title":"Mesoscale molecular architecture of the striatum across cell types and adult aging.","titleZh":"人和小鼠纹状体的介观分子结构及成年衰老变化","species":["Human (Homo sapiens)","Mouse (Mus musculus)"],"regions":["Basal ganglia / striatum"],"subregions":[],"behaviors":[],"methods":["Genetic and molecular methods","Computational modeling and analysis"],"circuit":"Striatal projection-neuron zones and brain-wide afferent territories","circuitZh":"纹状体投射神经元分区与全脑传入投射区域","methodsText":"比较人类尸检纹状体的空间单核转录组与小鼠图谱，并分析成人年龄差异。","finding":"人类分为六区；小鼠四个同源分区与传入投射区域对齐。","novelty":"将分子分区与结构连接联系起来；空间对应不直接证明单细胞功能。","category":"Structure and computation","journal":"Cell","date":"2026-11-12","dateLabel":"ISSUE DATE","doi":"10.1016/j.cell.2026.10.029","url":"https://pubmed.ncbi.nlm.nih.gov/43020021/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-13","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/43020021/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/43020021/"}],"reviewNote":"已读原始摘要；正文及附件尚未完成核验。","mainTextVerification":{"status":"pending","source":"https://doi.org/10.1016/j.cell.2026.10.029","scope":"尚未完成正式正文阅读。"},"supplementVerification":{"status":"pending","note":"正式附件清单和内容尚待逐项核验。","files":[]}},{"pmid":"43020029","id":"43020029","title":"Circuit-aligned specialization of human basal ganglia astrocytes.","titleZh":"人类基底节星形胶质细胞呈环路相关特化","species":["Human (Homo sapiens)"],"regions":["Basal ganglia / striatum"],"subregions":[],"behaviors":[],"methods":["Genetic and molecular methods","Computational modeling and analysis"],"circuit":"Dorsal and ventral striatal astrocyte populations aligned with local microcircuits","circuitZh":"与局部微环路对齐的背侧和腹侧纹状体星形胶质细胞群","methodsText":"整合单核转录组、表观组和空间转录组，分析不同亚群。","finding":"纹状体星形胶质细胞分子特征沿背腹轴分化，腹侧亚群与伏隔核内背侧壳部的神经元亚型空间对应。","novelty":"环路对应来自分子和空间证据，未直接证明对局部传递的因果作用。","category":"Structure and computation","journal":"Cell","date":"2026-11-12","dateLabel":"ISSUE DATE","doi":"10.1016/j.cell.2026.09.041","url":"https://pubmed.ncbi.nlm.nih.gov/43020029/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-13","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/43020029/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/43020029/"}],"reviewNote":"已读原始摘要；正文及附件尚未完成核验。","mainTextVerification":{"status":"pending","source":"https://doi.org/10.1016/j.cell.2026.09.041","scope":"尚未完成正式正文阅读。"},"supplementVerification":{"status":"pending","note":"正式附件清单和内容尚待逐项核验。","files":[]}}];
 const ids13=new Set(window.CIRCUIT_PAPERS.map(p=>p.pmid)), dois13=new Set(window.CIRCUIT_PAPERS.map(p=>p.doi?.toLowerCase()).filter(Boolean));
 window.NOV13_ADDITIONS=nov13.filter(p=>!ids13.has(p.pmid)&&!dois13.has(p.doi.toLowerCase()));
 window.CIRCUIT_PAPERS.push(...window.NOV13_ADDITIONS);
 const nov14=[{"pmid":"43027393","id":"43027393","title":"Isoflurane and Surgery Aggravate APOE4-Dependent Lipid Dysregulation, Neural Dysfunction, and Neurological Impairment in Male Mice.","titleZh":"异氟烷与手术加重雄性 APOE4 小鼠的脂质失调和神经功能异常","species":["Mouse (Mus musculus)"],"regions":["Olfactory system","Hippocampal formation"],"subregions":[],"behaviors":["Sensory processing","Learning and memory"],"methods":["Electrophysiological recording","Behavioral assays","Genetic and molecular methods"],"circuit":"Olfactory bulb and hippocampal local networks","circuitZh":"嗅球和海马局部网络","methodsText":"比较人源化 APOE3/4 小鼠手术后的清醒嗅球活动、嗅球及海马突触传递和行为。","finding":"APOE4 组表现出基因型相关的网络和突触改变，并出现持续嗅觉记忆缺陷。","novelty":"只涉及雄鼠；不能从并行变化推断胶质脂质失调有因果作用。","category":"Structure and computation","journal":"Cells","date":"2026-11-09","dateLabel":"FIRST PUBLICATION","doi":"10.3390/cells15212038","url":"https://pubmed.ncbi.nlm.nih.gov/43027393/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-14","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/43027393/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/43027393/"}],"reviewNote":"已读摘要；正式正文及材料尚未完成核验。","mainTextVerification":{"status":"pending","source":"https://doi.org/10.3390/cells15212038","scope":"尚未完成正式正文阅读。"},"supplementVerification":{"status":"pending","note":"正式附件清单和内容尚未逐项核验。","files":[]}},{"pmid":"43027295","id":"43027295","title":"Basolateral Amygdala Input to the Claustrum: Topology, Excitatory Synapse Properties and Cellular Targets.","titleZh":"基底外侧杏仁核至屏状核的投射拓扑、兴奋性突触及靶细胞","species":[],"regions":["Amygdala","Other / distributed networks"],"subregions":[],"behaviors":[],"methods":["Neuroanatomical tract-tracing techniques","Optogenetics","Electrophysiological recording"],"circuit":"Basolateral amygdala → claustrum core and shell","circuitZh":"基底外侧杏仁核→屏状核核心与外壳","methodsText":"结合示踪、光刺激与脑片电生理，比较屏状核亚区和投射定义的细胞。","finding":"轴突主要标记于外壳，但核心和外壳细胞都有幅度相近的单突触兴奋反应。","novelty":"空间重叠不等于突触强度；反应偏小且未达放电阈值；物种待正文确认。","category":"Structure and computation","journal":"Cells","date":"2026-10-24","dateLabel":"FIRST PUBLICATION","doi":"10.3390/cells15211937","url":"https://pubmed.ncbi.nlm.nih.gov/43027295/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-14","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/43027295/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/43027295/"}],"reviewNote":"已读摘要；正式正文及材料尚未完成核验。","mainTextVerification":{"status":"pending","source":"https://doi.org/10.3390/cells15211937","scope":"尚未完成正式正文阅读。"},"supplementVerification":{"status":"pending","note":"正式附件清单和内容尚未逐项核验。","files":[]}},{"pmid":"43025556","id":"43025556","title":"Mesoscale connectivity of substructures within the human amygdaloid complex.","titleZh":"人类杏仁核复合体亚结构的介观连接","species":["Human (Homo sapiens)"],"regions":["Amygdala"],"subregions":[],"behaviors":[],"methods":["MRI and functional neuroimaging","Computational modeling and analysis"],"circuit":"Intra-amygdala structural connectivity","circuitZh":"杏仁核内部结构连接","methodsText":"用尸检颞叶扩散 MRI 分割亚核并估计纤维走向。","finding":"外侧核背部连接较丰富，中央核在网络分析中具有枢纽地位。","novelty":"扩散纤维追踪不能验证突触、真实方向或因果功能。","category":"Structure and computation","journal":"NeuroImage","date":"2026-11-13","dateLabel":"FIRST PUBLICATION","doi":"10.1016/j.neuroimage.2026.122348","url":"https://pubmed.ncbi.nlm.nih.gov/43025556/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-14","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/43025556/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/43025556/"}],"reviewNote":"已读摘要；正式正文及材料尚未完成核验。","mainTextVerification":{"status":"pending","source":"https://doi.org/10.1016/j.neuroimage.2026.122348","scope":"尚未完成正式正文阅读。"},"supplementVerification":{"status":"pending","note":"正式附件清单和内容尚未逐项核验。","files":[]}},{"pmid":"43025421","id":"43025421","title":"A neural circuit mediating altitude control in Drosophila.","titleZh":"介导果蝇飞行高度控制的神经环路","species":["Fruit fly (Drosophila melanogaster)"],"regions":["Other / distributed networks"],"subregions":[],"behaviors":["Sensory processing","Motor behavior"],"methods":["Optogenetics","Optical recording of neural activity","Behavioral assays","Electron microscopy and connectomics"],"circuit":"Visual motion interneurons → DNa10 → wing motor neurons","circuitZh":"视觉运动中间神经元→DNa10→翅运动神经元","methodsText":"结合干预、双光子成像、高速摄像、机器人和连接组。","finding":"DNa10 激活降低升力并使自由飞行果蝇下降；连接组支持其接受视觉输入并输出至翅运动神经元。","novelty":"结合结构、活动和行为证据，但不等同于穷尽飞行控制网络。","category":"Structure and computation","journal":"Current biology : CB","date":"2026-11-13","dateLabel":"FIRST PUBLICATION","doi":"10.1016/j.cub.2026.10.049","url":"https://pubmed.ncbi.nlm.nih.gov/43025421/","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-14","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/43025421/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/43025421/"}],"reviewNote":"已读摘要；正式正文及材料尚未完成核验。","mainTextVerification":{"status":"pending","source":"https://doi.org/10.1016/j.cub.2026.10.049","scope":"尚未完成正式正文阅读。"},"supplementVerification":{"status":"pending","note":"正式附件清单和内容尚未逐项核验。","files":[]}},{"pmid":"43022429","id":"43022429","title":"Connectome analysis reveals brain-wide visual processing in Drosophila.","titleZh":"连接组分析揭示果蝇全脑视觉处理通路","species":["Fruit fly (Drosophila melanogaster)"],"regions":["Other / distributed networks"],"subregions":[],"behaviors":["Sensory processing"],"methods":["Electron microscopy and connectomics","Computational modeling and analysis"],"circuit":"Optic lobes ↔ central brain and contralateral optic lobe","circuitZh":"视叶↔中央脑和对侧视叶","methodsText":"用全脑连接组按输入输出分布区分前馈、反馈与双侧投射，并定量比较突触伙伴。","finding":"7,552 个前馈投射的中央脑靶神经元中，58% 在所用阈值下接收不止一类前馈输入；反馈及双侧投射另呈不同结构。","novelty":"连接组和模型支持候选整合方式，不能替代生理验证；功能解释部分借助已发表调谐资料。","category":"Structure and computation","journal":"iScience","date":"2026-11-02","dateLabel":"FIRST PUBLICATION","doi":"10.1016/j.isci.2026.118057","url":"https://pubmed.ncbi.nlm.nih.gov/43022429/","source":"curated","reviewStatus":"full","reviewLevel":"full","verifiedOn":"2026-11-14","reviewSource":"https://pmc.ncbi.nlm.nih.gov/articles/PMC13755590/","reviewSources":[{"label":"正式正文","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC13755590/"}],"reviewNote":"已定向核对正式版连接组分析、关键结果及证据边界；未复算。","mainTextVerification":{"status":"targeted_reviewed","source":"https://pmc.ncbi.nlm.nih.gov/articles/PMC13755590/","scope":"已定向核对相关结果、讨论及 STAR Methods。"},"supplementVerification":{"status":"pending","note":"正文列有补图、表格、数据、方法和视频；尚未逐项阅读或观看。","files":[]}}];
 const ids14=new Set(window.CIRCUIT_PAPERS.map(p=>p.pmid)), dois14=new Set(window.CIRCUIT_PAPERS.map(p=>p.doi?.toLowerCase()).filter(Boolean));
 window.NOV14_ADDITIONS=nov14.filter(p=>!ids14.has(p.pmid)&&!dois14.has(p.doi.toLowerCase()));
 window.CIRCUIT_PAPERS.push(...window.NOV14_ADDITIONS);
 const nov16=[{"pmid":"43033239","id":"43033239","title":"Associations between white matter network alterations and visuospatial and social-emotional deficits in patients with right hemisphere tumors: a prospective clinico-radiological study.","titleZh":"右半球肿瘤患者白质网络改变与视空间和社会情绪缺陷的关联","species":["Human (Homo sapiens)"],"regions":["Other / distributed networks","Other cerebral cortex"],"behaviors":["Social and reproductive behavior"],"methods":["MRI and functional neuroimaging","Computational modeling and analysis"],"subregions":[],"circuit":"Right hemisphere association tracts","circuitZh":"右半球白质联络纤维束","methodsText":"术前评估34例、术后复测22例，结合扩散纤维追踪和神经心理测试。","finding":"视空间表现与额斜束、弓状束及上纵束等改变相关；面部情绪识别与上纵束 III 和钩束相关。","novelty":"属于结构影像关联证据；术后分析为探索性。","category":"Structure and computation","journal":"Brain structure & function","date":"2026-11-14","dateLabel":"FIRST PUBLICATION","doi":"10.1007/s00429-026-03231-4","url":"https://pubmed.ncbi.nlm.nih.gov/43033239/","source":"curated","verifiedOn":"2026-11-16","reviewStatus":"abstract","reviewLevel":"abstract","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/43033239/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/43033239/"}],"reviewNote":"已读摘要；正式正文和附件待核验。","mainTextVerification":{"status":"pending","source":"https://doi.org/10.1007/s00429-026-03231-4","scope":"尚未完成出版社正式正文阅读。"},"supplementVerification":{"status":"pending","note":"尚未逐项核验正式附件。","files":[]}},{"pmid":"43032132","id":"43032132","title":"Anterior thalamic nucleus inputs to the retrosplenial cortex are unperturbed in the hAPP-J20 mouse model of Alzheimer's disease.","titleZh":"阿尔茨海默病 hAPP-J20 小鼠模型中前丘脑核至压后皮层的输入未见受损","species":["Mouse (Mus musculus)"],"regions":["Thalamus","Other cerebral cortex"],"behaviors":[],"methods":["Optogenetics","Electrophysiological recording","Histology and structural imaging"],"subregions":[],"circuit":"Anterior thalamic nuclei → retrosplenial cortex","circuitZh":"前丘脑核→压后皮层","methodsText":"用光激活前丘脑输入并进行离体膜片钳，比较3、6、9月龄的压后皮层亚区。","finding":"未检测到投射突触强度或效能下降；基础 c-Fos 随年龄减少。","novelty":"明确通路的阴性结果；不代表其他病程、模型或行为条件下均无变化。","category":"Structure and computation","journal":"Brain communications","date":"2026-10-30","dateLabel":"FIRST PUBLICATION","doi":"10.1093/braincomms/fcag417","url":"https://pubmed.ncbi.nlm.nih.gov/43032132/","source":"curated","verifiedOn":"2026-11-16","reviewStatus":"abstract","reviewLevel":"abstract","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/43032132/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/43032132/"}],"reviewNote":"已读摘要；正式正文和附件待核验。","mainTextVerification":{"status":"pending","source":"https://doi.org/10.1093/braincomms/fcag417","scope":"PMC 网页返回验证页；Europe PMC 全文 XML 返回 HTTP 500。"},"supplementVerification":{"status":"pending","note":"尚未逐项核验正式附件。","files":[]}},{"pmid":"43019193","id":"43019193","title":"Hearing loss drives region-specific amyloid accumulation along the auditory pathway in female 5xFAD mice.","titleZh":"听觉剥夺促使雌性 5xFAD 小鼠听觉通路出现脑区特异性的淀粉样沉积","species":["Mouse (Mus musculus)"],"regions":["Peripheral nervous system","Pons / hindbrain","Midbrain","Other cerebral cortex"],"behaviors":["Sensory processing","Learning and memory"],"methods":["Electrophysiological recording","Histology and structural imaging","Behavioral assays","Physical stimulation"],"subregions":[],"circuit":"Peripheral auditory input → brainstem and inferior colliculus","circuitZh":"外周听觉输入→脑干与下丘","methodsText":"结合可逆耳塞、听觉脑干反应、声诱发 c-Fos 及组织学，比较雌雄小鼠。","finding":"耳塞升高听阈；雌性 5xFAD 小鼠下丘淀粉样病理增加并出现物体识别缺陷，未证明下丘病理是认知变化的直接原因。","novelty":"外围输入操控与脑干电生理支持通路层面的纳入；c-Fos 不等同于直接测量特定细胞群放电。","category":"Structure and computation","journal":"Scientific reports","date":"2026-07-29","dateLabel":"FIRST PUBLICATION","doi":"10.1038/s41598-026-64191-7","url":"https://pubmed.ncbi.nlm.nih.gov/43019193/","source":"curated","verifiedOn":"2026-11-16","reviewStatus":"full","reviewLevel":"full","reviewSource":"https://pmc.ncbi.nlm.nih.gov/articles/PMC13713587/","reviewSources":[{"label":"正式正文","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC13713587/"}],"reviewNote":"已定向核对正式方法、关键结果与讨论；未复算。","mainTextVerification":{"status":"targeted_reviewed","source":"https://pmc.ncbi.nlm.nih.gov/articles/PMC13713587/","scope":"核对耳塞设计、ABR、下丘读出及证据边界。"},"supplementVerification":{"status":"partial_reviewed","note":"已阅读唯一 PDF 的补图 S1、S3、S4 图注及部分图内文字；S2 与图像仍待逐项核对。","files":[{"name":"Supplementary Material 1","url":"https://static-content.springer.com/esm/art%3A10.1038%2Fs41598-026-64191-7/MediaObjects/41598_2026_64191_MOESM1_ESM.pdf","status":"partial_reviewed"}]}}];
 const ids16=new Set(window.CIRCUIT_PAPERS.map(p=>p.pmid)), dois16=new Set(window.CIRCUIT_PAPERS.map(p=>p.doi?.toLowerCase()).filter(Boolean));
 window.NOV16_ADDITIONS=nov16.filter(p=>!ids16.has(p.pmid)&&!dois16.has(p.doi.toLowerCase()));
 window.CIRCUIT_PAPERS.push(...window.NOV16_ADDITIONS);
 const nov17={"pmid":"43036009","id":"43036009","title":"Heterogeneous Negative Gray Matter Volume Deviations Converge on a Shared Depression Circuit Associated With Symptoms and rTMS Response.","journal":"Advanced science (Weinheim, Baden-Wurttemberg, Germany)","doi":"10.1002/advs.78775","date":"2026-11-15","dateLabel":"FIRST PUBLICATION","url":"https://pubmed.ncbi.nlm.nih.gov/43036009/","titleZh":"异质性灰质体积减少汇聚于共同抑郁环路，并与症状及重复经颅磁刺激反应相关","species":["Human (Homo sapiens)"],"regions":["Other / distributed networks","Prefrontal cortex (PFC)","Other cerebral cortex"],"subregions":[],"behaviors":[],"methods":["MRI and functional neuroimaging","Computational modeling and analysis"],"circuit":"Subcortical–limbic, frontoparietal and default-mode connectivity in depression","circuitZh":"抑郁症相关的皮层下—边缘、额顶与默认模式网络连接","methodsText":"将个体灰质体积偏离图映射至人类连接组，在105人发现队列及1,265人独立队列中检验。","finding":"不同灰质体积减少模式汇聚于共同网络；刺激靶点与该网络的负连接越强，症状改善越明显。","novelty":"跨队列验证网络模式；连接组映射和刺激反应关联均不能独立证明因果。","category":"Structure and computation","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-17","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/43036009/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/43036009/"}],"reviewNote":"已读摘要，正式正文和附件未完成阅读。","mainTextVerification":{"status":"pending","source":"https://doi.org/10.1002/advs.78775","scope":"正式正文尚未核验。"},"supplementVerification":{"status":"pending","note":"出版社附件清单与内容尚未核验。","files":[]}};
 window.NOV17_ADDITIONS=window.CIRCUIT_PAPERS.some(p=>p.pmid===nov17.pmid||p.doi?.toLowerCase()===nov17.doi.toLowerCase())?[]:[nov17];
 window.CIRCUIT_PAPERS.push(...window.NOV17_ADDITIONS);
 const nov18=[{"pmid":"43040038","id":"43040038","title":"Distinct prelimbic microcircuits control sensory and affective dimensions of neuropathic pain.","journal":"Nature neuroscience","doi":"10.1038/s41593-026-02498-4","date":"2026-11-16","dateLabel":"FIRST PUBLICATION","url":"https://pubmed.ncbi.nlm.nih.gov/43040038/","titleZh":"不同前边缘皮层微环路调控神经病理性疼痛的感觉与情感维度","species":["Mouse (Mus musculus)"],"regions":["Prefrontal cortex (PFC)"],"behaviors":["Sensory processing","Affective and defensive behavior"],"methods":["Optical recording of neural activity","Behavioral assays"],"subregions":[],"circuit":"Prelimbic PV–Rbp4 and Prox1–Cux2/Ntsr1 microcircuits","circuitZh":"前边缘皮层 PV–Rbp4 与 Prox1–Cux2/Ntsr1 微环路","methodsText":"结合小鼠纵向在体多光子成像及细胞群环路检验。","finding":"损伤后多类抑制性细胞敏化；两类微环路分别参与感觉和情感维度。","novelty":"区分疼痛的两种读出；摘要未详列各投射终点。","category":"Structure and computation","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-18","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/43040038/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/43040038/"}],"reviewNote":"已读摘要，正文和补充材料待核验。","mainTextVerification":{"status":"pending","source":"https://doi.org/10.1038/s41593-026-02498-4","scope":"出版社页面跳转访问验证。"},"supplementVerification":{"status":"pending","note":"出版社附件清单及内容尚待核验。","files":[]}},{"pmid":"43039936","id":"43039936","title":"Transferring active inference to newly encountered prism-shifted environments.","journal":"Communications biology","doi":"10.1038/s42003-026-11152-5","date":"2026-11-16","dateLabel":"FIRST PUBLICATION","url":"https://pubmed.ncbi.nlm.nih.gov/43039936/","titleZh":"将主动推断迁移至新遇到的棱镜偏移环境","species":[],"regions":["Other / distributed networks"],"behaviors":["Motor behavior","Sensory processing"],"methods":["Computational modeling and analysis"],"subregions":[],"circuit":"Modeled parallel sensorimotor policies for prism adaptation","circuitZh":"棱镜适应中的并行感觉运动策略模型","methodsText":"在环路级主动推断模型中比较预训练和从零学习的伸手任务。","finding":"预训练策略加速模拟适应，模型重现快速减误差及棱镜移除后的后效应。","novelty":"仅为模拟，没有从摘要确认实际实验物种；不能据模型推断真实脑区连接。","category":"Structure and computation","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-18","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/43039936/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/43039936/"}],"reviewNote":"已读摘要，正文和补充材料待核验。","mainTextVerification":{"status":"pending","source":"https://doi.org/10.1038/s42003-026-11152-5","scope":"出版社页面跳转访问验证。"},"supplementVerification":{"status":"pending","note":"出版社附件清单及内容尚待核验。","files":[]}},{"pmid":"43038989","id":"43038989","title":"A connectome and transcriptome identity shift through a single transcription factor isoform.","journal":"Current biology : CB","doi":"10.1016/j.cub.2026.10.053","date":"2026-11-16","dateLabel":"FIRST PUBLICATION","url":"https://pubmed.ncbi.nlm.nih.gov/43038989/","titleZh":"单一转录因子异构体改变神经元的连接组和转录组身份","species":["Fruit fly (Drosophila melanogaster)"],"regions":["Other / distributed networks"],"behaviors":["Sensory processing"],"methods":["Genetic and molecular methods","Electrophysiological recording","Electron microscopy and connectomics"],"subregions":[],"circuit":"Drosophila visual projection neurons LPLC1 and LPLC2","circuitZh":"果蝇视觉投射神经元 LPLC1 和 LPLC2","methodsText":"结合电镜连接组、全细胞记录和单细胞扰动转录组。","finding":"broad-z4 能使分裂后 LPLC2 的形态、功能连接及转录特征向 LPLC1 样身份转变。","novelty":"连接和分子身份发生共同变化；跨物种可推广性尚待检验。","category":"Structure and computation","source":"curated","reviewStatus":"abstract","reviewLevel":"abstract","verifiedOn":"2026-11-18","reviewSource":"https://pubmed.ncbi.nlm.nih.gov/43038989/","reviewSources":[{"label":"已读 PubMed 摘要","url":"https://pubmed.ncbi.nlm.nih.gov/43038989/"}],"reviewNote":"已读摘要，正文和补充材料待核验。","mainTextVerification":{"status":"pending","source":"https://doi.org/10.1016/j.cub.2026.10.053","scope":"正式正文尚未核验。"},"supplementVerification":{"status":"pending","note":"出版社附件清单及内容尚待核验。","files":[]}}];
 const ids18=new Set(window.CIRCUIT_PAPERS.map(p=>p.pmid)), dois18=new Set(window.CIRCUIT_PAPERS.map(p=>p.doi?.toLowerCase()).filter(Boolean));
 window.NOV18_ADDITIONS=nov18.filter(p=>!ids18.has(p.pmid)&&!dois18.has(p.doi.toLowerCase()));
 window.CIRCUIT_PAPERS.push(...window.NOV18_ADDITIONS);
 const prior17=window.CIRCUIT_PAPERS.find(p=>p.pmid==='43032132');
 if(prior17&&window.NOV17_ACCESS){prior17.mainTextVerification.scope=window.NOV17_ACCESS.official;prior17.reviewNote+=' 已查机构库接受稿的讨论局限；正式版仍待。';prior17.reviewSources.push({label:'接受稿（辅助，非正式版）',url:window.NOV17_ACCESS.accepted});}
 for(const [reviewDay,records] of [['2026-11-09',window.NOV9_LATE_MATERIAL],['2026-11-10',window.NOV10_MATERIAL],['2026-11-12',window.NOV12_MATERIAL]])for(const r of records||[]){
   const p=window.CIRCUIT_PAPERS.find(p=>p.pmid===r.pmid);
   if(!p) throw new Error('Missing reviewed PMID '+r.pmid);
   Object.assign(p,{reviewStatus:'full',reviewLevel:'full',verifiedOn:reviewDay,reviewSource:r.url,reviewNote:r.scope,
     mainTextVerification:{status:'targeted_reviewed',source:r.url,scope:r.scope,checkedOn:reviewDay},
     supplementVerification:{...r.supplement,checkedOn:reviewDay},
     methodsText:r.methodsText,finding:r.finding,novelty:r.novelty,methods:[...new Set([...p.methods,...(r.addMethods||[])])],
     reviewSources:[...(p.reviewSources||[]),{label:'已定向核对的正式正文',url:r.url}]});
 }
 if(window.NOV12_LATE_SUPPLEMENT)window.CIRCUIT_PAPERS.find(p=>p.pmid==='43001052').supplementVerification=window.NOV12_LATE_SUPPLEMENT;
 const auxiliary=window.NOV18_STOCK_REVIEW;
 window.NOV22_ADDITIONS=[window.NOV22_PAPER].filter(p=>!window.CIRCUIT_PAPERS.some(q=>q.pmid===p.pmid||q.doi?.toLowerCase()===p.doi.toLowerCase()));
 window.CIRCUIT_PAPERS.push(...window.NOV22_ADDITIONS);
 const applyAux22=()=>{const auxiliary22=window.CIRCUIT_PAPERS.find(p=>p.pmid==='43042781');
 auxiliary22.reviewNote='已定向阅读PMC公开PRC版本的主要结果、讨论和局限；正式版本身份尚待确认，不升级正式正文。模型小信号近似、有效群体时间常数及未含适应效应需保留；未独立验证数学推导。';
 auxiliary22.reviewSources.push({label:'公开PRC版本（辅助核对）',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC13777271/'});};
 const embargo22=window.CIRCUIT_PAPERS.find(p=>p.pmid==='42736026');
 embargo22.mainTextVerification.scope='PMC接口只返回元数据且标记EMBARGO，无正文；出版社完整版本仍待访问。2026-11-22检查，不升级核验。';
 window.NOV20_ADDITIONS=[{"pmid": "43058079", "id": "43058079", "title": "Characterizing the Phenotype and Connectome of Relaxin Family Peptide Receptor 3 Expressing Cells in the Bed Nucleus of the Stria Terminalis in Female Mice. ", "titleZh": "雌鼠终纹床核 RXFP3 细胞的表型与连接组", "journal": "The Journal of comparative neurology", "doi": "10.1002/cne.70229", "date": "2026-11-01", "dateLabel": "FIRST PUBLICATION", "url": "https://pubmed.ncbi.nlm.nih.gov/43058079/", "species": ["Mouse (Mus musculus)"], "regions": ["Other / distributed networks"], "subregions": [], "behaviors": [], "methods": ["Genetic and molecular methods"], "circuit": "Female BNST RXFP3 neurons → POA", "circuitZh": "", "methodsText": "摘要层面归纳；方法细节待正式正文核对。", "finding": "摘要报告 BNST RXFP3 细胞接受杏仁核及下丘脑输入，并描述其至视前区投射的共表达特征；未据此认定社会行为因果。", "novelty": "摘要支持所列结果；实验设计与解释边界仍待正式正文和附件核验。", "category": "Structure and computation", "source": "curated", "reviewStatus": "abstract", "reviewLevel": "abstract", "verifiedOn": "2026-11-20", "reviewSource": "https://pubmed.ncbi.nlm.nih.gov/43058079/", "reviewSources": [{"label": "已读数据库摘要", "url": "https://pubmed.ncbi.nlm.nih.gov/43058079/"}], "reviewNote": "摘要已逐篇阅读；正式正文与独立附件待核验。", "mainTextVerification": {"status": "pending", "source": "https://doi.org/10.1002/cne.70229", "scope": "正式正文尚未核对。"}, "supplementVerification": {"status": "pending", "note": "独立附件尚未逐项阅读。", "files": []}}, {"pmid": "43057562", "id": "43057562", "title": "A microcircuit model of astrocytic potassium buffering and neural synchronization. ", "titleZh": "星形胶质细胞钾缓冲与神经同步的微环路模型", "journal": "Brain research", "doi": "10.1016/j.brainres.2026.150630", "date": "2026-11-19", "dateLabel": "FIRST PUBLICATION", "url": "https://pubmed.ncbi.nlm.nih.gov/43057562/", "species": [], "regions": ["Hippocampal formation"], "subregions": [], "behaviors": [], "methods": ["Computational modeling and analysis"], "circuit": "Two astrocyte–neuron modules coupled through extracellular potassium", "circuitZh": "", "methodsText": "摘要层面归纳；方法细节待正式正文核对。", "finding": "两个胶质—神经元模块的模型显示，胞外钾缓冲与胶质电耦合改变同步；这是模型预测而非新增动物验证。", "novelty": "摘要支持所列结果；实验设计与解释边界仍待正式正文和附件核验。", "category": "Structure and computation", "source": "curated", "reviewStatus": "abstract", "reviewLevel": "abstract", "verifiedOn": "2026-11-20", "reviewSource": "https://pubmed.ncbi.nlm.nih.gov/43057562/", "reviewSources": [{"label": "已读数据库摘要", "url": "https://pubmed.ncbi.nlm.nih.gov/43057562/"}], "reviewNote": "摘要已逐篇阅读；正式正文与独立附件待核验。", "mainTextVerification": {"status": "pending", "source": "https://doi.org/10.1016/j.brainres.2026.150630", "scope": "正式正文尚未核对。"}, "supplementVerification": {"status": "pending", "note": "独立附件尚未逐项阅读。", "files": []}}, {"pmid": "43056236", "id": "43056236", "title": "Reinforced hippocampus-accumbens pathway marks a shift toward cognitive decline in aging. ", "titleZh": "海马—伏隔核通路增强标志衰老中向认知衰退的转变", "journal": "Cell reports", "doi": "10.1016/j.celrep.2026.118362", "date": "2026-11-19", "dateLabel": "FIRST PUBLICATION", "url": "https://pubmed.ncbi.nlm.nih.gov/43056236/", "species": ["Mouse (Mus musculus)", "Human (Homo sapiens)"], "regions": ["Hippocampal formation"], "subregions": [], "behaviors": [], "methods": ["Behavioral assays"], "circuit": "Dorsal hippocampus → NAc D1 medium spiny neurons", "circuitZh": "", "methodsText": "摘要层面归纳；方法细节待正式正文核对。", "finding": "摘要报告老龄小鼠海马输出增强，降低该通路活动可改善记忆；人类导航成像为相关性证据。", "novelty": "摘要支持所列结果；实验设计与解释边界仍待正式正文和附件核验。", "category": "Structure and computation", "source": "curated", "reviewStatus": "abstract", "reviewLevel": "abstract", "verifiedOn": "2026-11-20", "reviewSource": "https://pubmed.ncbi.nlm.nih.gov/43056236/", "reviewSources": [{"label": "已读数据库摘要", "url": "https://pubmed.ncbi.nlm.nih.gov/43056236/"}], "reviewNote": "摘要已逐篇阅读；正式正文与独立附件待核验。", "mainTextVerification": {"status": "pending", "source": "https://doi.org/10.1016/j.celrep.2026.118362", "scope": "正式正文尚未核对。"}, "supplementVerification": {"status": "pending", "note": "独立附件尚未逐项阅读。", "files": []}}, {"pmid": "43050958", "id": "43050958", "title": "Automated derivation of mean field models from spiking neural networks for the simulation of brain dynamics", "titleZh": "从脉冲神经网络自动推导用于脑动力学模拟的平均场模型", "journal": "Neural networks : the official journal of the International Neural Network Society", "doi": "10.1016/j.neunet.2026.109872", "date": "2026-11-05", "dateLabel": "FIRST PUBLICATION", "url": "https://pubmed.ncbi.nlm.nih.gov/43050958/", "species": [], "regions": ["Cerebellum"], "subregions": [], "behaviors": [], "methods": ["Computational modeling and analysis"], "circuit": "Mossy fiber–granule cell and Purkinje cell cerebellar models", "circuitZh": "", "methodsText": "摘要层面归纳；方法细节待正式正文核对。", "finding": "从生物学约束的小脑网络推导平均场模型，复现群体发放并比较连接改变；纳入依据是具体小脑模型结果。", "novelty": "摘要支持所列结果；实验设计与解释边界仍待正式正文和附件核验。", "category": "Structure and computation", "source": "curated", "reviewStatus": "abstract", "reviewLevel": "abstract", "verifiedOn": "2026-11-20", "reviewSource": "https://pubmed.ncbi.nlm.nih.gov/43050958/", "reviewSources": [{"label": "已读数据库摘要", "url": "https://pubmed.ncbi.nlm.nih.gov/43050958/"}], "reviewNote": "摘要已逐篇阅读；正式正文与独立附件待核验。", "mainTextVerification": {"status": "pending", "source": "https://doi.org/10.1016/j.neunet.2026.109872", "scope": "正式正文尚未核对。"}, "supplementVerification": {"status": "pending", "note": "独立附件尚未逐项阅读。", "files": []}}, {"pmid": "43050589", "id": "43050589", "title": "Stress enhanced fear learning (SEFL) is independent of lateral periaqueductal gray, dissociating the circuits driving SEFL from those involved in associative fear learning", "titleZh": "应激增强恐惧学习独立于外侧导水管周围灰质的活动", "journal": "Stress (Amsterdam, Netherlands)", "doi": "10.1080/10253890.2026.2762624", "date": "2026-11-18", "dateLabel": "FIRST PUBLICATION", "url": "https://pubmed.ncbi.nlm.nih.gov/43050589/", "species": [], "regions": ["Midbrain"], "subregions": [], "behaviors": [], "methods": ["Behavioral assays"], "circuit": "Lateral PAG neurons during stress-enhanced fear learning", "circuitZh": "", "methodsText": "摘要层面归纳；方法细节待正式正文核对。", "finding": "抑制外侧 PAG 未影响应激增强恐惧学习，却影响关联恐惧；不将阴性结果解释为所有条件下均不参与。", "novelty": "摘要支持所列结果；实验设计与解释边界仍待正式正文和附件核验。", "category": "Structure and computation", "source": "curated", "reviewStatus": "abstract", "reviewLevel": "abstract", "verifiedOn": "2026-11-20", "reviewSource": "https://pubmed.ncbi.nlm.nih.gov/43050589/", "reviewSources": [{"label": "已读数据库摘要", "url": "https://pubmed.ncbi.nlm.nih.gov/43050589/"}], "reviewNote": "摘要已逐篇阅读；正式正文与独立附件待核验。", "mainTextVerification": {"status": "pending", "source": "https://doi.org/10.1080/10253890.2026.2762624", "scope": "正式正文尚未核对。"}, "supplementVerification": {"status": "pending", "note": "独立附件尚未逐项阅读。", "files": []}}, {"pmid": "43050517", "id": "43050517", "title": "A state-dependent neural circuit resolves approach-avoidance conflict", "titleZh": "状态依赖的神经环路解决趋近—回避冲突", "journal": "Science advances", "doi": "10.1126/sciadv.aeg1944", "date": "2026-11-18", "dateLabel": "FIRST PUBLICATION", "url": "https://pubmed.ncbi.nlm.nih.gov/43050517/", "species": ["Fruit fly (Drosophila melanogaster)"], "regions": ["Other / distributed networks"], "subregions": [], "behaviors": [], "methods": ["Behavioral assays"], "circuit": "Leucokinin → PV5K1 → FB2B", "circuitZh": "", "methodsText": "摘要层面归纳；方法细节待正式正文核对。", "finding": "饥饿结合食物气味增强 PV5K1 响应并降低 FB2B 回避响应；只有内部状态与食物线索同时满足时才出现效应。", "novelty": "摘要支持所列结果；实验设计与解释边界仍待正式正文和附件核验。", "category": "Structure and computation", "source": "curated", "reviewStatus": "abstract", "reviewLevel": "abstract", "verifiedOn": "2026-11-20", "reviewSource": "https://pubmed.ncbi.nlm.nih.gov/43050517/", "reviewSources": [{"label": "已读数据库摘要", "url": "https://pubmed.ncbi.nlm.nih.gov/43050517/"}], "reviewNote": "摘要已逐篇阅读；正式正文与独立附件待核验。", "mainTextVerification": {"status": "pending", "source": "https://doi.org/10.1126/sciadv.aeg1944", "scope": "正式正文尚未核对。"}, "supplementVerification": {"status": "pending", "note": "独立附件尚未逐项阅读。", "files": []}}, {"pmid": "43050080", "id": "43050080", "title": "Brainstem Circuits Engaged During REM Sleep Regulate Apnea Susceptibility", "titleZh": "REM 睡眠中被募集的脑干环路调节呼吸暂停易感性", "journal": "Neuroscience bulletin", "doi": "10.1007/s12264-026-01746-8", "date": "2026-11-18", "dateLabel": "FIRST PUBLICATION", "url": "https://pubmed.ncbi.nlm.nih.gov/43050080/", "species": [], "regions": ["Pons / hindbrain"], "subregions": [], "behaviors": [], "methods": ["Behavioral assays"], "circuit": "Lateral parabrachial nucleus → preBötzinger complex", "circuitZh": "", "methodsText": "摘要层面归纳；方法细节待正式正文核对。", "finding": "摘要报告 preBötC 及 LPBN 至 preBötC 群体的干预在 REM 睡眠中优先扰动呼吸；物种待正文确认。", "novelty": "摘要支持所列结果；实验设计与解释边界仍待正式正文和附件核验。", "category": "Structure and computation", "source": "curated", "reviewStatus": "abstract", "reviewLevel": "abstract", "verifiedOn": "2026-11-20", "reviewSource": "https://pubmed.ncbi.nlm.nih.gov/43050080/", "reviewSources": [{"label": "已读数据库摘要", "url": "https://pubmed.ncbi.nlm.nih.gov/43050080/"}], "reviewNote": "摘要已逐篇阅读；正式正文与独立附件待核验。", "mainTextVerification": {"status": "pending", "source": "https://doi.org/10.1007/s12264-026-01746-8", "scope": "正式正文尚未核对。"}, "supplementVerification": {"status": "pending", "note": "独立附件尚未逐项阅读。", "files": []}}, {"pmid": "43046853", "id": "43046853", "title": "Dopamine D1 Receptor on Vasoactive Intestinal Polypeptide-Expressing Interneurons in the Orbitofrontal Cortex Regulates Spatial Working Memory Acquisition in Mice", "titleZh": "眶额皮层 VIP 中间神经元的多巴胺 D1 受体调节空间工作记忆习得", "journal": "ACS chemical neuroscience", "doi": "10.1021/acschemneuro.6c00343", "date": "2026-11-01", "dateLabel": "FIRST PUBLICATION", "url": "https://pubmed.ncbi.nlm.nih.gov/43046853/", "species": ["Mouse (Mus musculus)"], "regions": ["Prefrontal cortex (PFC)"], "subregions": [], "behaviors": [], "methods": ["Behavioral assays"], "circuit": "OFC VIP interneuron D1 receptor signaling", "circuitZh": "", "methodsText": "摘要层面归纳；方法细节待正式正文核对。", "finding": "细胞型特异降低 D1 受体影响 VIP 输出调节和奖赏交替 T 迷宫习得；摘要未报告基础活动改变。", "novelty": "摘要支持所列结果；实验设计与解释边界仍待正式正文和附件核验。", "category": "Structure and computation", "source": "curated", "reviewStatus": "abstract", "reviewLevel": "abstract", "verifiedOn": "2026-11-20", "reviewSource": "https://pubmed.ncbi.nlm.nih.gov/43046853/", "reviewSources": [{"label": "已读数据库摘要", "url": "https://pubmed.ncbi.nlm.nih.gov/43046853/"}], "reviewNote": "摘要已逐篇阅读；正式正文与独立附件待核验。", "mainTextVerification": {"status": "pending", "source": "https://doi.org/10.1021/acschemneuro.6c00343", "scope": "正式正文尚未核对。"}, "supplementVerification": {"status": "pending", "note": "独立附件尚未逐项阅读。", "files": []}}, {"pmid": "43044587", "id": "43044587", "title": "Diet-microbiome interaction shapes stress susceptibility via a gut-brain neurometabolic circuit", "titleZh": "饮食—微生物互作通过肠—脑神经代谢环路塑造应激易感性", "journal": "Cell metabolism", "doi": "10.1016/j.cmet.2026.10.014", "date": "2026-11-17", "dateLabel": "FIRST PUBLICATION", "url": "https://pubmed.ncbi.nlm.nih.gov/43044587/", "species": ["Mouse (Mus musculus)", "Human (Homo sapiens)"], "regions": ["Hypothalamus"], "subregions": [], "behaviors": [], "methods": ["Behavioral assays"], "circuit": "PVH oxytocin neurons → lateral septal GABA neurons", "circuitZh": "", "methodsText": "摘要层面归纳；方法细节待正式正文核对。", "finding": "摘要将微生物代谢信号与 PVH 催产素至外侧隔区通路和应激表型联系；人体代谢物观察不证明相同环路因果。", "novelty": "摘要支持所列结果；实验设计与解释边界仍待正式正文和附件核验。", "category": "Structure and computation", "source": "curated", "reviewStatus": "abstract", "reviewLevel": "abstract", "verifiedOn": "2026-11-20", "reviewSource": "https://pubmed.ncbi.nlm.nih.gov/43044587/", "reviewSources": [{"label": "已读数据库摘要", "url": "https://pubmed.ncbi.nlm.nih.gov/43044587/"}], "reviewNote": "摘要已逐篇阅读；正式正文与独立附件待核验。", "mainTextVerification": {"status": "pending", "source": "https://doi.org/10.1016/j.cmet.2026.10.014", "scope": "正式正文尚未核对。"}, "supplementVerification": {"status": "pending", "note": "独立附件尚未逐项阅读。", "files": []}}, {"pmid": "43042781", "id": "43042781", "title": "Hierarchical neural circuit theory of normalization and inter-areal communication", "titleZh": "归一化与脑区间通讯的层级神经环路理论", "journal": "eLife", "doi": "10.7554/elife.111297", "date": "2026-11-17", "dateLabel": "FIRST PUBLICATION", "url": "https://pubmed.ncbi.nlm.nih.gov/43042781/", "species": [], "regions": ["Other cerebral cortex"], "subregions": [], "behaviors": [], "methods": ["Computational modeling and analysis"], "circuit": "V1 ↔ V2 and V1 ↔ V4/V5 normalization circuits", "circuitZh": "", "methodsText": "摘要层面归纳；方法细节待正式正文核对。", "finding": "层级模型推导功率谱和脑区间相干性，提出反馈强度改变通讯的可检验预测；无新增动物实验。", "novelty": "摘要支持所列结果；实验设计与解释边界仍待正式正文和附件核验。", "category": "Structure and computation", "source": "curated", "reviewStatus": "abstract", "reviewLevel": "abstract", "verifiedOn": "2026-11-20", "reviewSource": "https://pubmed.ncbi.nlm.nih.gov/43042781/", "reviewSources": [{"label": "已读数据库摘要", "url": "https://pubmed.ncbi.nlm.nih.gov/43042781/"}], "reviewNote": "摘要已逐篇阅读；正式正文与独立附件待核验。", "mainTextVerification": {"status": "pending", "source": "https://doi.org/10.7554/elife.111297", "scope": "正式正文尚未核对。"}, "supplementVerification": {"status": "pending", "note": "独立附件尚未逐项阅读。", "files": []}}];
 const seen20=new Set(window.CIRCUIT_PAPERS.map(p=>p.pmid)), doi20=new Set(window.CIRCUIT_PAPERS.map(p=>p.doi?.toLowerCase()).filter(Boolean));
 window.CIRCUIT_PAPERS.push(...window.NOV20_ADDITIONS.filter(p=>!seen20.has(p.pmid)&&!doi20.has(p.doi.toLowerCase())));
 applyAux22();
 for(const p of window.NOV20_ADDITIONS)if(['43050589','43050080'].includes(p.pmid))p.species=['Species not specified'];
 const read20=window.CIRCUIT_PAPERS.find(p=>p.pmid==='43050517');
 const labels20={
 '43058079':['终纹床核 RXFP3 神经元至视前区',['Neuroanatomical tract-tracing techniques','Histology and structural imaging','Genetic and molecular methods'],[]],
 '43057562':['通过胞外钾耦合的两个胶质—神经元模块',['Computational modeling and analysis'],[]],
 '43056236':['背侧海马至伏隔核 D1 中型多棘神经元',['Electrophysiological recording','Optogenetics','Chemogenetics','Behavioral assays','MRI and functional neuroimaging'],['Learning and memory','Spatial navigation']],
 '43050958':['苔藓纤维—颗粒细胞及浦肯野细胞小脑模型',['Computational modeling and analysis'],[]],
 '43050589':['应激增强恐惧学习中的外侧导水管周围灰质',['Optogenetics','Behavioral assays'],['Affective and defensive behavior','Learning and memory']],
 '43050517':['白激肽至 PV5K1 再至 FB2B',[],['Ingestive behavior','Affective and defensive behavior']],
 '43050080':['外侧臂旁核至前包钦格复合体',['Optical recording of neural activity','Optogenetics','Behavioral assays'],['Sleep and arousal','Homeostatic and autonomic regulation']],
 '43046853':['眶额皮层 VIP 中间神经元的 D1 受体信号',['Genetic and molecular methods','Behavioral assays'],['Learning and memory']],
 '43044587':['室旁核催产素神经元至外侧隔区 GABA 神经元',['Genetic and molecular methods','Behavioral assays'],['Affective and defensive behavior']],
 '43042781':['V1 与 V2 或 V4/V5 的反馈归一化微环路',['Computational modeling and analysis'],['Sensory processing']]
 };
 for(const [id,[circuitZh,methods,behaviors]] of Object.entries(labels20)){const p=window.CIRCUIT_PAPERS.find(p=>p.pmid===id);Object.assign(p,{circuitZh,behaviors});if(methods.length)p.methods=methods;}
 Object.assign(read20,{reviewLevel:'full',reviewStatus:'full',reviewSource:'https://pmc.ncbi.nlm.nih.gov/articles/PMC13781089/',reviewNote:'已定向阅读正式全文的结果、讨论、成像与连接组方法及统计边界；独立附件未读完。',mainTextVerification:{status:'targeted_reviewed',source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC13781089/',checkedOn:'2026-11-20',scope:'结果、讨论、成像及连接组方法；非独立统计复算。'},methods:['Optical recording of neural activity','Optogenetics','Behavioral assays','Electron microscopy and connectomics','Genetic and molecular methods'],methodsText:'雄性果蝇趋近—回避选择试验，遗传抑制、双光子钙成像和局部光刺激，结合 FlyEM Male CNS v0.9 的形态匹配与突触查询。以有无食物线索及饥饿状态交叉比较，并设运动和寻食对照。',novelty:'将饥饿和食物线索的联合门控定位到 LK–PV5K1–FB2B。仅研究雄性；部分腹部 LK 细胞未被排除。形态匹配的连接组候选与功能抑制一致，但尚未证明特定受体介导的直接抑制性突触。ROUT 排除离群值，另排除停留入口或绕行个体，需注意对行为分布的影响。',supplementVerification:{status:'pending',checkedOn:'2026-11-20',note:'正文列出补充PDF、表S1–S3压缩包和视频S1/S2压缩包；未逐项实际阅读。',files:[]},reviewSources:[...read20.reviewSources,{label:'已定向核对的正式正文',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC13781089/'}]});
 for(const r of window.NOV19_BODY||[]){
   const p=window.CIRCUIT_PAPERS.find(p=>p.pmid===r.pmid);
   const scope='已定向核对正式正文的方法、结果与讨论；未逐项读完独立附件，未独立复算。';
   Object.assign(p,{methodsText:r.methodsText,finding:r.finding,novelty:r.novelty,reviewStatus:'full',reviewLevel:'full',verifiedOn:'2026-11-19',reviewSource:r.url,reviewNote:scope,mainTextVerification:{status:'targeted_reviewed',source:r.url,scope,checkedOn:'2026-11-19'},reviewSources:[...(p.reviewSources||[]),{label:'正式发表正文',url:r.url}]});
 }
 if(auxiliary){
   window.NOV23_PAPERS.push({pmid:'43075247',id:'43075247',title:'Structural localization of antisocial behaviours in patients with behavioural variant frontotemporal dementia.',titleZh:'行为变异型额颞叶痴呆患者反社会行为的脑结构定位',journal:'Brain communications',date:'2026-11-13',dateLabel:'ONLINE',doi:'10.1093/braincomms/fcag426',url:'https://pubmed.ncbi.nlm.nih.gov/43075247/',species:['Human (Homo sapiens)'],regions:['Prefrontal cortex (PFC)','Other / distributed networks'],subregions:['OFC','vmPFC','PCC'],behaviors:['Social and reproductive behavior'],methods:['MRI and functional neuroimaging','Computational modeling and analysis'],circuit:'OFC/vmPFC-centred normative functional networks and anti-correlated regions',circuitZh:'以眶额及腹内侧前额叶为中心的规范功能网络与负相关区域',category:'Structure and computation',source:'curated',methodsText:'45例患者与31名对照的结构MRI及行为问卷，结合区域和全脑分析；将患者萎缩图映射至1000名健康者的规范功能连接组。',finding:'患者中较高反社会及攻击行为评分与相对保留的OFC/vmPFC体积相关；对照比较表明为轻度萎缩而非体积正常或增加。负相关网络的萎缩与行为评分存在不同方向的关联，违规行为未显示同样模式。',novelty:'把局部萎缩与分布式网络关联结合。单中心小样本，无遗传或病理确诊，未纳入病程；规范连接组不等于直接测量患者功能连接，不能证明去抑制或因果机制。',reviewStatus:'full',reviewLevel:'full',verifiedOn:'2026-11-26',reviewSource:'https://pmc.ncbi.nlm.nih.gov/articles/PMC13791214/',reviewSources:[{label:'正式正文（定向核对）',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC13791214/'}],reviewNote:'沿用11月25日实际定向阅读的方法、图3–4及局限判断，本轮完成编入；不重复计算新增阅读。',mainTextVerification:{status:'targeted_reviewed',checkedOn:'2026-11-25',source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC13791214/',scope:'方法、结果图3–4及局限；未独立复算。'},supplementVerification:{status:'pending',files:[],note:'独立补充材料未逐项核验。'}});
   window.NOV23_PAPERS.push({pmid:'43086442',id:'43086442',title:'A gut-brain sensory-motor circuit regulates sugar ingestion in Drosophila.',titleZh:'调控果蝇糖摄入的肠—脑感觉运动环路',journal:'Nature',date:'2026-11-25',dateLabel:'ONLINE',doi:'10.1038/s41586-026-11315-8',url:'https://pubmed.ncbi.nlm.nih.gov/43086442/',source:'curated',category:'Homeostasis and motivation',species:['Fruit fly (Drosophila melanogaster)'],regions:['Other / distributed networks','Peripheral nervous system'],subregions:['IN1','Enteric sensory neurons','Crop-innervating enteric motor neurons'],behaviors:['Ingestive behavior','Homeostatic and autonomic regulation'],methods:['Optical recording of neural activity','Electron microscopy and connectomics','Behavioral assays'],circuit:'Enteric sugar-sensing neurons → IN1 neurons ⊣ crop-innervating enteric motor neurons',circuitZh:'肠道糖感受神经元→IN1神经元⊣支配嗉囊入口的肠道运动神经元',methodsText:'摘要报告结合功能成像、连接组分析和摄食期间的运动及食物流转观察；具体实验条件及样本量待正式正文核对。',finding:'摘要报告肠道感觉输入兴奋IN1，IN1抑制肠道运动神经元，使嗉囊导管舒张并支持持续摄食。',novelty:'将肠腔营养感受与摄入动作控制联系起来；目前仅核对摘要和出版社公开预览，不额外推断受体机制、普适性或生理状态间的因果差异。',reviewStatus:'abstract',reviewLevel:'abstract',verifiedOn:'2026-11-27',reviewSource:'https://pubmed.ncbi.nlm.nih.gov/43086442/',reviewSources:[{label:'已读摘要',url:'https://pubmed.ncbi.nlm.nih.gov/43086442/'},{label:'出版社订阅预览',url:'https://www.nature.com/articles/s41586-026-11315-8'}],reviewNote:'正式版页面仅开放订阅预览；未读到完整正文，不升级状态。',mainTextVerification:{status:'pending',checkedOn:'2026-11-27',source:'https://www.nature.com/articles/s41586-026-11315-8',note:'出版社显示subscription preview，非完整正文。'},supplementVerification:{status:'pending',files:[],note:'尚未逐项查阅正式附件及源数据。'}});
   const dec3=[
   ['43114391','Brain-lung axis regulation of MHC-II-associated neutrophils shapes pneumonia susceptibility after traumatic brain injury in aging.','脑—肺轴调节中性粒细胞状态与老龄脑损伤后的肺炎易感性','Journal of neuroinflammation','2026-09-10','10.1186/s12974-026-04036-2',['Mouse (Mus musculus)','Human (Homo sapiens)'],['Amygdala','Hypothalamus'],['Homeostatic and autonomic regulation'],['Optical recording of neural activity','Optogenetics','Chemogenetics','Genetic and molecular methods'],'CeL SST neurons → CeM GABA neurons → PVN CRH neurons','中央杏仁核外侧部SST细胞→内侧部GABA细胞→下丘脑室旁核CRH细胞','结合单细胞分析、细胞活动记录和定向干预，研究神经内分泌与肺免疫状态。','摘要报告该环路与应激激素释放及年龄相关肺免疫改变有关。','神经环路实验与临床干预证据不能混作同一级因果证据；具体统计及材料待正文核对。'],
   ['43111717','Parallel command principle in sensorimotor control for brain-inspired AI design.','感觉运动控制中的并行指令原则及其类脑设计应用','Brain informatics','2026-09-09','10.1186/s40708-026-00333-x',['Mouse (Mus musculus)'],['Prefrontal cortex (PFC)','Other cerebral cortex','Midbrain','Pons / hindbrain'],['Sensory processing','Motor behavior'],['Neuroanatomical tract-tracing techniques','Computational modeling and analysis'],'Cortical pyramidal tract neurons → parallel brainstem target modules','皮层锥体束神经元→并行脑干靶模块','重建单细胞投射并比较脑干靶点分布，另测试人工网络结构。','摘要报告不同皮层神经元簇具有有限重叠的脑干投射；ACC至网状结构投射呈节段特异性。','解剖投射原则和人工网络性能改善不能替代在体运动功能验证。'],
   ['43108910',"Transcranial Ultrasound Stimulation Reshapes Inhibitory Network Dynamics in the Hippocampus of Alzheimer's Disease Mice.",'经颅超声刺激重塑阿尔茨海默病小鼠海马抑制网络动力学','International journal of neural systems','2026-11-30','10.1142/S0129065727500407',['Mouse (Mus musculus)'],['Hippocampal formation'],[],['Computational modeling and analysis','Physical stimulation'],'CA1 pyramidal neuron–interneuron network','CA1锥体神经元—中间神经元网络','结合超声作用模型与APP/PS1小鼠实验比较网络放电和振荡。','摘要报告超声增强抑制性驱动并改变网络振荡。','具体记录方法、行为读出和细胞选择性尚待正式正文确认，不据摘要概括为已验证临床机制。'],
   ['43108719','Transcutaneous Auricular Vagus Nerve Stimulation Modulates PVN-Projecting NTS Glutamatergic Neurons in Ameliorating Chronic Stress-Induced Gastric Dysfunction and Depressive-Like Behaviors.','耳迷走神经刺激通过调节投射至PVN的NTS谷氨酸能细胞改善应激相关胃功能及行为异常','CNS neuroscience & therapeutics','2026-11-29','10.1002/cns.71294',['Mouse (Mus musculus)'],['Pons / hindbrain','Hypothalamus','Peripheral nervous system'],['Affective and defensive behavior','Homeostatic and autonomic regulation'],['Electrophysiological recording','Chemogenetics','Neuroanatomical tract-tracing techniques','Behavioral assays','Physical stimulation'],'PVN-projecting NTS glutamatergic neurons','投射至下丘脑室旁核的孤束核谷氨酸能神经元','雄性小鼠中结合应激模型、耳部电刺激、膜片钳、示踪和投射定义细胞的化学遗传干预，测量胃收缩、排空和行为。','激活投射定义细胞可重新引出异常；抑制可模拟电刺激的改善作用。急性刺激的c-Fos增加与慢性应激后的兴奋性变化需区分。','仅雄鼠；不规则喂食是混杂因素；PVN下游细胞及分子机制未解析。操纵投射定义胞体不能排除侧支，未显著的联合效应不证明完全同一路径。']
   ];
   for(const [pmid,title,titleZh,journal,date,doi,species,regions,behaviors,methods,circuit,circuitZh,methodsText,finding,novelty] of dec3){const full=pmid==='43108719',url='https://pubmed.ncbi.nlm.nih.gov/'+pmid+'/',body='https://pmc.ncbi.nlm.nih.gov/articles/PMC13817422/';window.NOV23_PAPERS.push({pmid,id:pmid,title,titleZh,journal,date,dateLabel:'ONLINE',doi,url,species,regions,subregions:[],behaviors,methods,circuit,circuitZh,methodsText,finding,novelty,category:'Structure and computation',source:'curated',reviewStatus:full?'full':'abstract',reviewLevel:full?'full':'abstract',verifiedOn:'2026-12-03',reviewSource:full?body:url,reviewSources:[{label:full?'正式正文（定向核对）':'已读摘要',url:full?body:url}],reviewNote:full?'实际定向阅读正式正文方法、结果3.3–3.6及讨论/局限；未独立复算。':'仅摘要归纳，正式正文及附件待核验。',mainTextVerification:{status:full?'targeted_reviewed':'pending',source:full?body:'https://doi.org/'+doi,checkedOn:'2026-12-03'},supplementVerification:{status:'pending',files:[],note:full?'正文列出图S1–S4的独立DOC附件，尚未实际读完。':'附件尚未逐项阅读。'}});}
   window.NOV23_PAPERS.push({pmid:'43132356',id:'43132356',title:'PVH CRH Neurons Contribute to Long-Term Affective Behavioral Alterations Following Severe Burn Injury in Mice.',titleZh:'下丘脑室旁核CRH神经元参与小鼠重度烧伤后的长期情感行为变化',journal:'Brain research bulletin',date:'2026-12-03',dateLabel:'ONLINE',doi:'10.1016/j.brainresbull.2026.112252',url:'https://pubmed.ncbi.nlm.nih.gov/43132356/',source:'curated',category:'Homeostasis and motivation',species:['Mouse (Mus musculus)'],regions:['Hypothalamus'],subregions:['PVH'],behaviors:['Affective and defensive behavior'],methods:['Electrophysiological recording','Optical recording of neural activity','Chemogenetics','Behavioral assays'],circuit:'PVH CRH neuronal population',circuitZh:'下丘脑室旁核CRH神经元群',methodsText:'结合小鼠烧伤模型、在体电生理、光纤记录与细胞群选择性干预。',finding:'摘要报告，烧伤后PVH CRH神经元的部分反应增强；激活重现部分情感行为变化，抑制缓解部分异常。',novelty:'定位到细胞群，尚不等于定位具体下游投射或证明临床机制。',reviewStatus:'abstract',reviewLevel:'abstract',verifiedOn:'2026-12-05',reviewSource:'https://pubmed.ncbi.nlm.nih.gov/43132356/',reviewSources:[{label:'已读摘要',url:'https://pubmed.ncbi.nlm.nih.gov/43132356/'}],reviewNote:'仅摘要归纳；未读正式正文及附件。',mainTextVerification:{status:'pending',source:'https://doi.org/10.1016/j.brainresbull.2026.112252'},supplementVerification:{status:'pending',files:[],note:'尚未核对附件清单及内容。'}});
   const projectome=window.NOV23_PAPERS.find(p=>p.pmid==='43111717');
   const projectomeBody='https://pmc.ncbi.nlm.nih.gov/articles/PMC13820601/';
   Object.assign(projectome,{reviewStatus:'full',reviewLevel:'full',verifiedOn:'2026-12-05',reviewSource:projectomeBody,reviewSources:[...projectome.reviewSources,{label:'正式正文（定向核对）',url:projectomeBody}],reviewNote:'已定向核对正式正文的重建样本、投射聚类、感觉运动靶区、方法及研究局限；未独立复算。',mainTextVerification:{status:'targeted_reviewed',source:projectomeBody,checkedOn:'2026-12-05',scope:'投射结果、关键定量方法与局限'},methodsText:'从229只小鼠重建的神经元中选取1,983个锥体束神经元，比较轴突末端及脑干靶区并进行层次聚类。脑图谱和机器人模拟分别用于解剖定位和概念验证。',finding:'作者报告约89%的簇对脑干投射重叠较低（余弦相似度<0.5）；前扣带皮层对网状结构呈节段性投射；中脑感觉核与中央灰质的皮层输入存在分工。',novelty:'静态轴突末端不是直接突触计数或行为因果证据。颈段截断限制脊髓结论，人工模型的功能表现不能验证生物环路机制。',supplementVerification:{status:'pending',checkedOn:'2026-12-05',note:'正式正文列出5件独立附件：DOCX、NRRD、两个MP4及XLSX；尚未逐件阅读或观看。',files:['docx','nrrd','mp4','mp4','xlsx'].map((ext,i)=>{const name='40708_2026_333_MOESM'+(i+1)+'_ESM.'+ext;return {name,status:'pending',url:'https://static-content.springer-cdn.net/esm/art%3A10.1186%2Fs40708-026-00333-x/MediaObjects/'+name};})}});
   const vagal=window.NOV23_PAPERS.find(p=>p.pmid==='43108719');
   Object.assign(vagal.supplementVerification,{checkedOn:'2026-12-05',note:'图S1–S4为独立DOC。PMC入口此前返回HTML，出版社附件入口本轮返回403；未读，保留待核验。'});
   window.NOV23_PAPERS.push({
     pmid:'43077473',id:'43077473',title:'Differential vulnerability of stimulus-locked and persistent gamma oscillations: Implications in schizophrenia.',titleZh:'刺激锁定与持续性伽马振荡的差异易损性：对精神分裂症的启示',
     journal:'PLoS computational biology',date:'2026-11-24',dateLabel:'ONLINE',doi:'10.1371/journal.pcbi.1014374',url:'https://pubmed.ncbi.nlm.nih.gov/43077473/',
     source:'curated',category:'Structure and computation',species:['Human (Homo sapiens)'],regions:['Prefrontal cortex (PFC)','Other cerebral cortex'],subregions:['PFC','V1'],behaviors:[],methods:['Computational modeling and analysis'],
     circuit:'Reciprocally connected pyramidal neuron–PV interneuron PING microcircuit, with V1-like and PFC-like NMDA conductance regimes.',
     circuitZh:'锥体神经元与PV中间神经元互惠连接的PING微环路，以NMDA电导区分V1样和PFC样动力学状态',
     methodsText:'使用源于二次积分发放网络的锥体细胞—PV中间神经元均场模型，含AMPA、NMDA和GABA连接。以既有人类GluN2B表达约三倍的区域差异选择NMDA电导，并以精神分裂症死后分子和结构指标作为突触改变的间接约束。XPPAUT/AUTO分析分岔，MATLAB ODE45模拟2000 ms、前1000 ms施加输入；分别在刺激期和刺激后计算功率。没有新增动物行为实验或人体干预。',
     finding:'模型中持续振荡比刺激锁定振荡更易受兴奋性输入减弱、抑制性输入减弱及突触异质性增加影响。主参数组合下，极限环在持续状态约16%改变时消失，刺激锁定状态约18%；持续状态的低活动固定点在约8%时消失，提示先失去双稳态。刺激期仍可测到的功率部分来自衰减暂态，不能等同于稳定振荡。',
     novelty:'将共享局部微环路的区域动力学差异与突触病理代理联系，并比较多个NMDA参数对及邻近基线。边界：连续极限环不等同工作记忆中的短促gamma burst；mRNA、突触标志和变异系数不直接对应电导与洛伦兹分布半宽；PV群体被简化，未纳入丘脑输入或SST环路。部分参数组合不适合协同指数计算，微小扰动时分母接近零。属于有生物学约束的计算预测，不证明患者区域差异的因果机制。',
     reviewLevel:'full',reviewStatus:'full',verifiedOn:'2026-12-08',reviewSource:'https://pmc.ncbi.nlm.nih.gov/articles/PMC13828076/',
     reviewNote:'已定向阅读正式XML的方法、参数选择、关键分岔结果及图1、2、5、6、8、9图注、讨论与局限；未独立复算，非逐段统计审计。人类物种标签指参数依据来自既有人体研究，不代表新增人体实验。附件清单已见，尚未逐项阅读。',
     reviewSources:[{label:'PubMed原始摘要与发表日期',url:'https://pubmed.ncbi.nlm.nih.gov/43077473/'},{label:'正式正文（定向核对）',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC13828076/'}],
     mainTextVerification:{status:'targeted_reviewed',checkedOn:'2026-12-08',source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC13828076/',scope:'模型方法、关键结果与图注、讨论；未独立复算'},
     supplementVerification:{status:'pending',checkedOn:'2026-12-08',note:'S1 Fig及3份审稿相关PDF列于正式XML；仅读到附件图注，文件内容均未完成核验。',files:['pcbi.1014374.s001','pcbi.1014374.s002.pdf','pcbi.1014374.s003.pdf','pcbi.1014374.s004.pdf'].map(name=>({name,status:'pending'}))}
   });
   window.NOV23_PAPERS.push({pmid:'43073310',id:'43073310',
     title:'Circadian rhythm disruption causes cognitive impairment through the basal forebrain-hippocampal cholinergic system.',
     titleZh:'昼夜节律紊乱通过基底前脑—海马胆碱能系统引起认知障碍',
     journal:'Communications biology',date:'2026-08-20',dateLabel:'ONLINE',doi:'10.1038/s42003-026-10787-8',url:'https://pubmed.ncbi.nlm.nih.gov/43073310/',
     source:'curated',category:'Memory and sleep',species:['Mouse (Mus musculus)','Human (Homo sapiens)'],regions:['Septal / basal forebrain','Hippocampal formation'],subregions:[],behaviors:['Learning and memory'],methods:['Optogenetics','Electrophysiological recording','Behavioral assays','Genetic and molecular methods'],
     circuit:'Basal forebrain cholinergic neurons → hippocampus in circadian-disrupted mice.',
     circuitZh:'节律紊乱小鼠的基底前脑胆碱能神经元→海马投射',
     methodsText:'原始摘要：在人类轮班及非轮班人群中比较MoCA评分和血清胆碱能指标；在雄性C57BL/6J小鼠建立节律紊乱模型，结合神经兴奋性与突触传递读出，并在雄性ChAT-IRES-Cre小鼠对基底前脑—海马胆碱能投射进行光遗传激活。具体记录方式、样本、盲法和完整行为任务仍需正文核对。',
     finding:'摘要报告轮班人群认知评分及胆碱能指标存在差异；小鼠节律紊乱伴认知受损、胆碱能细胞兴奋性及通路突触传递下降，激活相应投射可改善认知表现。人类部分仅为关联，不能由小鼠操纵直接推断人体因果作用。',
     novelty:'结合人群指标与小鼠投射干预，把节律紊乱相关认知损害联系到胆碱能通路。当前只完成摘要归纳；是否证明必要性、睡眠和运动混杂、样本规模及统计结果均待正式正文与附件核验，不把改善效应写成唯一机制。',
     reviewLevel:'abstract',reviewStatus:'abstract',verifiedOn:'2026-12-10',reviewSource:'https://pubmed.ncbi.nlm.nih.gov/43073310/',
     reviewNote:'已读保存的PubMed原始摘要并核对电子发表日期；正式正文XML入口本轮读取超时，未计正文核验；全部附件待核验。',
     reviewSources:[{label:'PubMed原始摘要',url:'https://pubmed.ncbi.nlm.nih.gov/43073310/'}],
     mainTextVerification:{status:'pending',checkedOn:'2026-12-10',source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC13793233/',scope:'正式XML入口读取超时，正文未核验'},
     supplementVerification:{status:'pending',checkedOn:'2026-12-10',note:'未取得并核对完整附件清单及内容。',files:[]}});
   const late10=[
     {pmid:'43155435',title:'DIP2A Regulates Social Novelty Preference Through Sigma-1 Receptor-Dependent ER-Mitochondrial Calcium Transfer.',titleZh:'DIP2A通过Sigma-1受体依赖的内质网—线粒体钙转运调节社会新奇偏好',
      journal:'Advanced science (Weinheim, Baden-Wurttemberg, Germany)',doi:'10.1002/advs.79178',species:['Mouse (Mus musculus)'],regions:['Prefrontal cortex (PFC)','Basal ganglia / striatum'],subregions:['PrL','NAc'],behaviors:['Social and reproductive behavior'],methods:['Optogenetics','Chemogenetics','Genetic and molecular methods','Pharmacological perturbation','Behavioral assays'],
      circuit:'Prelimbic cortex excitatory neurons → nucleus accumbens projection.',circuitZh:'前边缘皮层兴奋性神经元→伏隔核投射',
      methodsText:'原始摘要报告在小鼠PrL兴奋性神经元中缺失Dip2a，结合脂质及细胞器钙转运和线粒体呼吸检测、神经元兴奋性测量、社会行为测试，以及对PrL→NAc投射的光遗传或化学遗传再激活。另测试Sig-1R激动剂等恢复策略；具体测量方法、样本和统计待正文核对。',
      finding:'摘要报告Dip2a缺失选择性损害社会新奇偏好而不改变社会交往倾向，伴脂质组成、Sig-1R状态和内质网—线粒体钙转运异常；重新激活PrL→NAc投射或给药可恢复社会新奇偏好。恢复结果不等于证明全部分子环节仅通过该通路起效。',
      novelty:'把脂质稳态、细胞器通信和明确定义的社会行为投射联系起来。当前仅摘要级：细胞亚型、各实验因果链及干预特异性、性别和行为混杂仍待核对，不能将小鼠恢复效应外推为临床疗效。'},
     {pmid:'43154841',title:'A shared ensemble in the prelimbic cortex links impulsivity and anxiety-like behavior.',titleZh:'前边缘皮层的共享神经元集合关联冲动性与焦虑样行为',
      journal:'The Journal of neuroscience : the official journal of the Society for Neuroscience',doi:'10.1523/JNEUROSCI.0698-26.2026',species:['Rat (Rattus norvegicus)'],regions:['Prefrontal cortex (PFC)'],subregions:['PL'],behaviors:['Decision-making and reward','Affective and defensive behavior'],methods:['Optical recording of neural activity','Behavioral assays','Computational modeling and analysis'],
      circuit:'A shared prelimbic cortical neuronal ensemble spanning impulsivity and anxiety-related tasks.',circuitZh:'跨冲动性与焦虑相关任务的前边缘皮层共享神经元集合',
      methodsText:'摘要明确38只Sprague Dawley大鼠（19雌、19雄，8–10周龄）接受PL内镜钙成像及跨任务行为测量，涉及冲动、痛苦耐受、焦虑、巴甫洛夫条件性接近和新环境运动。使用潜在行为维度及神经—行为模式关系分析共享集合，具体训练验证分割与细胞匹配待正文核验。',
      finding:'摘要报告除新环境运动外，PL活动可预测其余行为；跨任务共享细胞模式与高冲动、低焦虑样维度相关，集合重叠程度较高的个体表现更强的行为耦合。这里只是记录与统计关联，未证明该集合的必要性或充分性。',
      novelty:'同一动物跨任务记录有助区分共同集合与广泛脑区参与。局限包括观察性证据、神经集合定义与跨任务细胞追踪、潜在行为混杂及预测过拟合风险；这些项目需正文与附件核验，不能把“可靶向”表述当作已验证干预。'}
   ];
   for(const r of late10){const url='https://pubmed.ncbi.nlm.nih.gov/'+r.pmid+'/';window.NOV23_PAPERS.push({...r,id:r.pmid,date:'2026-12-08',dateLabel:'ONLINE',source:'curated',category:'Structure and computation',reviewLevel:'abstract',reviewStatus:'abstract',verifiedOn:'2026-12-10',reviewSource:url,reviewNote:'本轮重读保存的PubMed完整摘要并核对电子发表日期；出版社正文入口403，尚未阅读全文或全部附件。',reviewSources:[{label:'PubMed原始摘要与电子日期',url}],mainTextVerification:{status:'pending',checkedOn:'2026-12-10',source:url,scope:'出版社入口403；正文未核验'},supplementVerification:{status:'pending',checkedOn:'2026-12-10',files:[],note:'完整附件清单与内容尚未核验。'}});}
   window.NOV23_PAPERS.push({pmid:'43161449',id:'43161449',title:'The input-output connectivity of the cortico-thalamic-basal ganglia network and its molecular underpinnings.',titleZh:'皮层—丘脑—基底节网络的输入输出连接及其分子基础',journal:'Nature neuroscience',date:'2026-12-09',dateLabel:'ONLINE',doi:'10.1038/s41593-026-02525-4',url:'https://pubmed.ncbi.nlm.nih.gov/43161449/',source:'curated',category:'Structure and computation',species:['Mouse (Mus musculus)'],regions:['Prefrontal cortex (PFC)','Other cerebral cortex','Thalamus','Basal ganglia / striatum','Midbrain'],subregions:['STR','GPe','GPi','STN','SNr','SNc','VTA','SC'],behaviors:[],methods:['Neuroanatomical tract-tracing techniques','Electron microscopy and connectomics','Histology and structural imaging','Genetic and molecular methods','Computational modeling and analysis'],
     circuit:'Cortical modules ↔ thalamic modules → striatal modules and downstream basal ganglia; SC → visual and auditory thalamus.',circuitZh:'皮层模块↔丘脑模块→纹状体模块及下游基底节；上丘→视觉和听觉丘脑',
     methodsText:'在2–6月龄雌雄转基因小鼠中进行细胞群定向逆行输入定位，结合全脑序列双光子组织成像、CCFv3配准与既有顺向投射数据；用Louvain聚类、层分布层级和中心性分析组织网络，再与MERFISH空间细胞类型图谱对应，并用逆行标记结合单核测序核对选定投射群。研究共851项新实验，主文列出676项皮层及161项皮层下实验，另14项未纳入主体定量；不能将实验数直接当作每一比较的独立样本数。',
     finding:'皮层、丘脑和纹状体呈五个大致对应的模块，模块内连接较强，同时在MOs、部分丘脑核和SNr等节点汇合。视觉皮层深层L6的0437转录组簇富集于投向高阶LP丘脑的细胞；上丘投向不同丘脑靶点的细胞也具有层位及分子组成差异。这是解剖连接与选定细胞类型对应证据，不是行为干预或功能传递强度的直接测量。',
     novelty:'把大尺度输入输出网络与空间转录组身份结合。多数细胞类型对应仍基于空间匹配，仅部分经过投射结合测序确认；部分目标每品系仅一项实验，未预先估算样本量、未随机或盲法。层分布推导的前馈/反馈和层级受模型假设约束；丘脑核间连接因注入污染难分而排除。图7–8部分细胞比例检验未作多重比较校正，个别跨动物比较不显著；未重跑数据或模型。',
     reviewLevel:'full',reviewStatus:'full',verifiedOn:'2026-12-12',reviewSource:'https://www.nature.com/articles/s41593-026-02525-4',reviewNote:'定向阅读正式版全部Results、Discussion、Methods及图1–8图注；全部独立附件尚未逐件阅读。',reviewSources:[{label:'正式期刊正文',url:'https://www.nature.com/articles/s41593-026-02525-4'},{label:'PubMed元数据及电子发表日期',url:'https://pubmed.ncbi.nlm.nih.gov/43161449/'}],mainTextVerification:{status:'targeted_reviewed',checkedOn:'2026-12-12',source:'https://www.nature.com/articles/s41593-026-02525-4',scope:'正式版Results、Discussion、Methods和图1–8图注；非独立统计审计。'},supplementVerification:{status:'pending',checkedOn:'2026-12-12',note:'已确认正式页面21件独立附件清单；仅阅读网页材料说明，未逐件阅读文件。',files:Array.from({length:21},(_,i)=>({name:'Publisher supplementary/source file '+(i+1),url:'https://static-content.springer.com/esm/art%3A10.1038%2Fs41593-026-02525-4/MediaObjects/41593_2026_2525_MOESM'+(i+1)+'_ESM.'+(['pdf','pdf','xlsx','xlsx','xlsx','xlsx','xlsx','xlsx','xlsx','xlsx','zip','xlsx','zip','zip','xlsx','xlsx','zip','xlsx','zip','xlsx','zip'][i]),status:'pending'}))}});
   window.NOV23_PAPERS.push({pmid:'43167321',id:'43167321',title:'Overnight circuit remodeling enables the onset of caregiving in juveniles.',titleZh:'一夜之间的环路重塑使幼年小鼠开始照护幼崽',journal:'Nature neuroscience',date:'2026-12-10',dateLabel:'ONLINE',doi:'10.1038/s41593-026-02522-7',url:'https://pubmed.ncbi.nlm.nih.gov/43167321/',source:'curated',category:'Emotion and social behavior',species:['Mouse (Mus musculus)'],regions:['Hypothalamus','Hippocampal formation'],subregions:['MPOA'],behaviors:['Social and reproductive behavior'],methods:['Chemogenetics','Optical recording of neural activity','Electrophysiological recording','Neuroanatomical tract-tracing techniques','Histology and structural imaging','Genetic and molecular methods','Pharmacological perturbation','Behavioral assays','Computational modeling and analysis'],
     circuit:'Developmentally remodeled afferents, including hippocampal inputs, → MPOA galanin-expressing neurons in juvenile caregiving.',circuitZh:'包括海马输入在内的发育性重塑传入→参与幼年照护的视前内侧区甘丙肽神经元',
     methodsText:'雌雄小鼠从P14起测量对非亲生幼崽的舔舐及搬运，控制既往接触、运动和社交；结合Fos/原位标记、光纤钙记录、MPOA Gal细胞化学遗传调节、全脑输入定位、切片全细胞记录、神经元及小胶质细胞形态重建和蛋白组分析。药理性小胶质细胞清除比较幼年短期、持续及成年短期处理，分别观察行为与细胞读出。',
     finding:'照护行为在P14至P15间出现，伴MPOA Gal细胞获得幼崽偏好活动。P15抑制该群损害照护，但P14激活不足以提前诱发照护。输入及未成熟树突棘减少，却伴自发突触电流频率和成熟棘增加；小胶质细胞清除阻止这些变化及P15照护。幼年短期处理未造成持续成年缺陷，而持续处理损害成年照护。',
     novelty:'将特定社会行为的发育启动与细胞群输入重塑相联系。跨突触定位不能解析单日时间变化，海马暂时性输入的功能仍不明确；药理性小胶质细胞清除非MPOA局部特异，不能证明某条传入路径单独必要。图5行为分组电流比较仅来自2只及1只小鼠，细胞数不能替代动物数；对人类照护或永久关键期不作外推。完整统计附件和全部源数据仍待核验。',
     reviewLevel:'full',reviewStatus:'full',verifiedOn:'2026-12-12',reviewSource:'https://www.nature.com/articles/s41593-026-02522-7',reviewNote:'实际定向核对正式Results、Discussion、图1–7图注及动物、行为、钙记录、电生理、处理与统计方法；不等于全部附件已读。',reviewSources:[{label:'正式期刊正文',url:'https://www.nature.com/articles/s41593-026-02522-7'},{label:'PubMed原始摘要及电子日期',url:'https://pubmed.ncbi.nlm.nih.gov/43167321/'}],mainTextVerification:{status:'targeted_reviewed',checkedOn:'2026-12-12',source:'https://www.nature.com/articles/s41593-026-02522-7',scope:'Results、Discussion、图1–7图注，动物、行为、光纤、电生理、小胶质细胞处理及统计方法定向核对；未独立复算。'},supplementVerification:{status:'pending',checkedOn:'2026-12-12',note:'正式页列25件独立附件：补充信息、报告清单、视频与补充表/源数据；尚未逐件阅读。',files:Array.from({length:25},(_,i)=>({name:'Publisher supplementary/source file '+(i+1),url:'https://static-content.springer.com/esm/art%3A10.1038%2Fs41593-026-02522-7/MediaObjects/41593_2026_2522_MOESM'+(i+1)+'_ESM.'+(i<2?'pdf':i===2?'mp4':'xlsx'),status:'pending'}))}});
   window.NOV23_PAPERS.push({pmid:'43102938',id:'43102938',title:'Melanocortin-responsive arcuate Kiss1 neurons drive BAT thermogenesis through glutamatergic input to the dorsomedial hypothalamus.',titleZh:'响应黑皮质素的弓状核Kiss1神经元通过至下丘脑背内侧核的谷氨酸能输入驱动棕色脂肪产热',journal:'Science advances',date:'2026-11-27',dateLabel:'ONLINE',doi:'10.1126/sciadv.aee7475',url:'https://pubmed.ncbi.nlm.nih.gov/43102938/',source:'curated',category:'Homeostasis and motivation',species:['Mouse (Mus musculus)'],regions:['Hypothalamus','Pons / hindbrain','Peripheral nervous system'],subregions:['ARC','DMH','RPa'],behaviors:['Homeostatic and autonomic regulation'],methods:['Chemogenetics','Optogenetics','Genetic and molecular methods','Electrophysiological recording'],circuit:'POMC → arcuate Kiss1 neurons → DMH CART/Lepr neurons → raphe pallidus–brown adipose pathway.',circuitZh:'POMC→弓状核Kiss1神经元→下丘脑背内侧核CART/Lepr神经元→苍白缝核—棕色脂肪通路',
     methodsText:'原始摘要：雄性小鼠中结合Kiss1细胞清除、化学遗传激活、细胞群选择性Vglut2或MC4R缺失、POMC纤维光刺激与Kiss1细胞内向电流记录，比较产热、体重和食物摄入。DMH与下行产热通路的完整干预、样本及统计待正文核对。',finding:'摘要报告Kiss1群激活增加棕色脂肪产热而不改变进食；缺失相关细胞、谷氨酸转运或MC4R与肥胖及能量平衡改变有关，支持黑皮质素响应的Kiss1→DMH产热支路。此为摘要层面归纳，尚未确认每一中继和全部必要性证据。',novelty:'将Kiss1的作用从生殖扩展至明确的能量稳态通路。当前只读原始摘要，不能把该通路称为唯一产热机制；仅雄鼠，性别可推广性、代谢测量混杂和下游特异性待正文及附件核验。',reviewLevel:'abstract',reviewStatus:'abstract',verifiedOn:'2026-12-12',reviewSource:'https://pubmed.ncbi.nlm.nih.gov/43102938/',reviewNote:'已读PubMed/Europe PMC完整原始摘要；正式正文和全部附件未读完。',reviewSources:[{label:'PubMed原始摘要与电子发表日期',url:'https://pubmed.ncbi.nlm.nih.gov/43102938/'}],mainTextVerification:{status:'pending',checkedOn:'2026-12-12',source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC13814099/',scope:'已确认正式PMC标识，尚未阅读全文。'},supplementVerification:{status:'pending',checkedOn:'2026-12-12',note:'全部独立材料清单与内容尚未核验。',files:[]}});
   {
     const p=window.NOV23_PAPERS.find(p=>p.pmid==='43102938');
     const source='https://pmc.ncbi.nlm.nih.gov/articles/PMC13814099/';
     Object.assign(p,{reviewLevel:'full',reviewStatus:'full',verifiedOn:'2026-12-12',reviewSource:source,
       methodsText:'正式版：雄性小鼠进行细胞群消融、化学遗传激活、DMH投射末梢光抑制、细胞群Vglut2敲低及先天MC4R缺失；结合BAT温度探头/热成像、间接量热、体成分、逆行定位和切片电生理。POMC→Kiss1与Kiss1→DMH输入用诱发电流和药理阻断/救援检验；Kiss1细胞经电生理特征和/或单细胞PCR确认，DMH细胞中Cart仅检出3/12。急性进食队列有去势及激素补充并在热中性条件测试，不能与常温产热队列混作同一实验。',
       finding:'Kiss1细胞激活提高BAT局部温度，抑制其DMH末梢使温度降低；切片支持Kiss1→DMH谷氨酸能输入，以及POMC→Kiss1快速兴奋与较慢黑皮质素受体相关电流。Kiss1细胞MC4R缺失后体重和脂肪增加；按体重校正的24小时能耗差异不显著（p=0.22），不能概括为显著降低总能耗。',
       novelty:'将黑皮质素信号与Kiss1—DMH产热支路连接。仅雄鼠且部分切片使用去势动物，不能直接外推雌性或人体；下行RPa—BAT部分结合解剖与既有路径，不能说每一节点均在本文独立操纵。正文称能量平衡显著升高，但图5K图注列p=0.73，保留冲突不采信显著性；部分关键样本每组4–6只，全部附件尚待核验。',
       reviewNote:'实际定向阅读正式XML Results、Discussion、图1–7图注及动物、电生理、温度、代谢和统计方法；识别图5K显著性表述冲突。',
       mainTextVerification:{status:'targeted_reviewed',checkedOn:'2026-12-12',source,scope:'Results、Discussion、图1–7图注；动物、电生理、温度、代谢与统计方法定向核对，非独立复算。'},
       supplementVerification:{status:'pending',checkedOn:'2026-12-12',note:'正式XML列出含图S1–S5和表S1–S2的独立PDF，尚未实际阅读。',files:[{name:'Supplementary PDF: Figures S1–S5; Tables S1–S2',url:'https://pmc.ncbi.nlm.nih.gov/articles/instance/13814099/bin/sciadv.aee7475_sm.pdf',status:'pending'}]}});
     p.methods.push('Neuroanatomical tract-tracing techniques','Histology and structural imaging','Pharmacological perturbation');
     p.reviewSources.unshift({label:'正式发表正文XML',url:source});
   }
   const backfill11=[
    {pmid:'43073144',title:'Hypothalamic orexin input to the medial amygdala promotes arousal from anaesthesia and modulates exploratory behaviour.',titleZh:'下丘脑食欲素向内侧杏仁核的输入促进麻醉苏醒并调节探索行为',journal:'British journal of anaesthesia',doi:'10.1016/j.bja.2026.08.082',date:'2026-11-23',species:['Mouse (Mus musculus)'],regions:['Hypothalamus','Amygdala'],behaviors:['Sleep and arousal','Motor behavior','Decision-making and reward'],methods:['Neuroanatomical tract-tracing techniques','Electrophysiological recording','Genetic and molecular methods','Optogenetics','Optical recording of neural activity','Behavioral assays'],category:'Homeostasis and motivation',circuit:'Lateral hypothalamic orexin neurons → medial amygdala, involving MeA vGAT neurons during anaesthetic arousal.',circuitZh:'外侧下丘脑食欲素神经元→内侧杏仁核，并涉及麻醉苏醒中的MeA vGAT细胞',methodsText:'原始摘要：雄性orexin-Cre小鼠结合解剖定位、切片电生理及RNAscope，使用投射光激活、EEG/EMG、光纤记录和探索/位置偏好任务，并测试MeA vGAT细胞的激活及突触输出沉默。具体样本、对照与路径特异性待正文核验。',finding:'摘要报告激活LHA食欲素→MeA投射延迟翻正反射消失并加速恢复，减少开放场探索，增加实时位置偏好但未形成条件位置偏好。MeA vGAT活动伴随上升，直接激活可重现部分效应，沉默其输出消除麻醉诱导延迟效应。',novelty:'把明确下丘脑—杏仁核输入与麻醉及探索读出联系起来。实时偏好不等同于学习性奖赏，翻正反射不直接等同意识；尚未核对正文中的突触机制、干预旁路和完整统计，局限于雄性小鼠及指定麻醉条件。'},
    {pmid:'43102137',title:'Altered cerebellar-cerebral connectivity in the imbalance between goal-directed and habitual systems in obsessive-compulsive disorder.',titleZh:'强迫症目标导向与习惯系统失衡中的小脑—大脑连接改变',journal:'Psychological medicine',doi:'10.1017/s003329172610645x',date:'2026-11-27',species:['Human (Homo sapiens)'],regions:['Cerebellum','Other / distributed networks'],behaviors:['Decision-making and reward'],methods:['MRI and functional neuroimaging','Computational modeling and analysis'],category:'Structure and computation',circuit:'Cerebellar Crus I/II–goal-directed network and lobules V/VI–habitual network connectivity.',circuitZh:'小脑Crus I/II—目标导向网络及V/VI小叶—习惯网络连接',methodsText:'原始摘要：51名强迫症患者与59名对照，比较多模态结构及功能网络，用模拟节点移除、模块划分与模块间连接分析小脑—大脑关系；症状评分用于关联分析。节点移除是计算模拟而非实际损伤实验。',finding:'Crus I/II归入目标导向模块，V/VI小叶归入习惯模块；患者习惯模块内连接较强并与强迫症状程度相关。V/VI模拟移除对整合的影响见于对照而非患者。',novelty:'提供明确小脑子区与大脑网络对应的原始连接结果，符合既有关联性网络研究边界。横断面和模拟结果不能证明小脑活动导致强迫行为；年龄、用药、校正和各条边仍待正文及附件核验。'},
    {pmid:'43101906',title:'Structural Connectivity Differences in Tinnitus and Associations With Severity.',titleZh:'耳鸣中的结构连接差异及其与严重程度的关联',journal:'The Laryngoscope',doi:'10.1002/lary.71082',date:'2026-11-27',species:['Human (Homo sapiens)'],regions:['Prefrontal cortex (PFC)','Other cerebral cortex'],behaviors:['Sensory processing'],methods:['MRI and functional neuroimaging','Computational modeling and analysis'],category:'Sensory and motor systems',circuit:'Structural connectome edges involving bilateral superior frontal, left inferior temporal and right orbitofrontal regions in tinnitus.',circuitZh:'耳鸣中涉及双侧额上、左颞下及右眶额区域的结构连接边',methodsText:'原始摘要：367名参与者按耳鸣负担与听力分组，以高角分辨扩散MRI建立246×246结构连接矩阵；协方差分析控制年龄与性别，再将相关连接与耳鸣量表总分及分量表作偏相关。',finding:'耳鸣相关显著边涉及双侧额上、左颞下和右眶额区域，未涉及听皮层；四条耳鸣相关区域对中三条与严重程度有关。不能由扩散连接推断直接突触或信息传递方向。',novelty:'将耳鸣负担与听皮层以外的明确连接边联系起来，并区分听力相关因素。具体区域对、阈值、效应量及多重比较待正文核对；横断面不能判定代偿还是致病变化。'},
    {pmid:'43102490',title:'Task-modulated brain connectivity: a speed reading study in native Japanese readers.',titleZh:'任务调节的脑连接：日语母语者的快速阅读研究',journal:'Neuroreport',doi:'10.1097/wnr.0000000000002322',date:'2026-11-09',species:['Human (Homo sapiens)'],regions:['Prefrontal cortex (PFC)','Other cerebral cortex','Cerebellum'],behaviors:['Sensory processing'],methods:['MRI and functional neuroimaging','Behavioral assays','Computational modeling and analysis'],category:'Structure and computation',circuit:'Task-relative salience-network rostral prefrontal/ACC ↔ subcallosal connectivity, with secondary visual–occipital–cerebellar changes.',circuitZh:'任务相对静息的显著性网络前额/前扣带↔胼胝体下皮层连接，及次级视觉—枕叶—小脑变化',methodsText:'原始摘要：23名训练者、6名未训练对照，两次任务fMRI间隔47天，比较阅读及理解表现。主要全连接组推断检验组别×时间的任务减静息连接交互，采用无阈值簇增强和家族错误率校正。',finding:'训练者阅读速度提高约五倍；主要校正结果连接双侧显著性网络前额/前扣带区域和胼胝体下皮层。单独任务或静息交互未通过校正；右侧视觉—枕叶—小脑减弱属于次级组内分析。',novelty:'使用未训练对照区分训练变化与重测变化，并区分主要与次级推断。对照仅6人；理解的组间变化不显著，不将组内下降写成训练特异损害，也不将关联性连接称为直接环路因果。正文及附件仍待核验。'},
    {pmid:'43106021',title:'The DRN5-HT-MPAGABA neural pathway modulates hot flashes during the perimenopausal period.',titleZh:'背缝核5-HT—视前内侧区GABA通路调节围绝经期潮热',journal:'iScience',doi:'10.1016/j.isci.2026.118211',date:'2026-11-20',species:['Mouse (Mus musculus)'],regions:['Pons / hindbrain','Hypothalamus'],behaviors:['Homeostatic and autonomic regulation'],methods:['Neuroanatomical tract-tracing techniques','Optogenetics','Chemogenetics','Optical recording of neural activity','Genetic and molecular methods'],category:'Homeostasis and motivation',circuit:'DRN serotonergic neurons → medial preoptic area GABAergic neurons in thermoregulation.',circuitZh:'背缝核5-HT神经元→视前内侧区GABA神经元体温调节通路',methodsText:'原始摘要：以卵巢切除小鼠模拟低雌激素条件，结合通路解剖、细胞和纤维/受体测量、光遗传与化学遗传激活、RNA测序和钙成像，测量散热及体温。',finding:'正常小鼠激活相关DRN或MPA细胞促进散热和体温变化，卵巢切除组无明显相同反应；后者伴5-HT细胞与纤维减少、5-HT1AR表达增加。摘要另报告5-HT1AR激活抑制TRPM2相关信号。',novelty:'将低雌激素相关调温表型联系到明确中枢投射。摘要未足以确认每一环节的突触与受体因果链，不能把小鼠模型称为已验证人体潮热治疗；细胞成像制备、性别组成和完整附件待核验。'},
    {pmid:'43111043',title:'mGluR5-dependent synaptic and microglial alterations in the nucleus accumbens contribute to depressive-like behaviors in diabetes-associated depression.',titleZh:'伏隔核mGluR5依赖的突触及小胶质细胞变化参与糖尿病相关抑郁样行为',journal:'International immunopharmacology',doi:'10.1016/j.intimp.2026.117759',date:'2026-11-29',species:['Rat (Rattus norvegicus)'],regions:['Hippocampal formation','Basal ganglia / striatum'],behaviors:['Affective and defensive behavior'],methods:['Optogenetics','Genetic and molecular methods','Electron microscopy and connectomics','Pharmacological perturbation','Behavioral assays'],category:'Emotion and social behavior',circuit:'Ventral hippocampal glutamatergic neurons → nucleus accumbens D1R-associated circuit in diabetes-associated depressive-like behavior.',circuitZh:'腹侧海马谷氨酸能神经元→伏隔核D1R相关环路与糖尿病相关抑郁样行为',methodsText:'原始摘要：大鼠饮食/代谢处理结合慢性应激模型，使用行为测试、腹海马—伏隔核通路光抑制、生化检测及透射电镜，并比较伏隔核mGluR5敲低和补体抑制。',finding:'模型大鼠相关细胞活动和伏隔核mGluR5上升；抑制腹海马—伏隔核投射减轻抑郁样表现。mGluR5敲低及补体抑制伴突触结构、小胶质反应和行为改善。',novelty:'连接明确投射的功能操纵与局部突触/免疫改变。多个恢复实验不能自动组成唯一串联因果链，摘要亦未确认D1R细胞为该投射唯一直接靶点；具体活动记录、样本、性别和统计待正文核验。'},
    {pmid:'43105788',title:'A parasympathetic pathway from the superior salivatory nucleus modulates refractive development, axial length, and choroidal thickness.',titleZh:'上泌涎核发出的副交感通路调节屈光发育、眼轴长度和脉络膜厚度',journal:'iScience',doi:'10.1016/j.isci.2026.118234',date:'2026-11-17',species:['Mouse (Mus musculus)'],regions:['Pons / hindbrain','Peripheral nervous system'],behaviors:['Homeostatic and autonomic regulation'],methods:['Chemogenetics','Histology and structural imaging'],category:'Homeostasis and motivation',circuit:'Superior salivatory nucleus cholinergic neurons → central parasympathetic pathway controlling choroidal structure and ocular refraction.',circuitZh:'上泌涎核胆碱能神经元→调节脉络膜结构和眼屈光的中枢副交感通路',methodsText:'原始摘要：在小鼠中对上泌涎核胆碱能细胞进行双向功能调节，测量脉络膜、屈光和幼年玻璃体腔深度；以化学遗传激活测试镜片诱导近视。未从摘要擅自补充未说明的外周中继。',finding:'激活使脉络膜迅速增厚并偏向远视，抑制产生相反变化；幼年期还改变玻璃体腔深度。激活减轻镜片诱导的近视，伴脉络膜厚度保持和较小眼轴延长。',novelty:'提供眼生长并非仅由局部机制调节的中枢功能证据。仍需正文确认下游支路、双向干预具体方法、样本和局部/全身效应；不将小鼠结果视为人体近视预防有效性证据。'}
   ];
   for(const r of backfill11){const url='https://pubmed.ncbi.nlm.nih.gov/'+r.pmid+'/';window.NOV23_PAPERS.push({...r,id:r.pmid,dateLabel:'ONLINE',source:'curated',subregions:[],url,reviewLevel:'abstract',reviewStatus:'abstract',verifiedOn:'2026-12-12',reviewSource:url,reviewNote:'已逐篇阅读Europe PMC原始完整摘要，电子发表日期来自保存的core响应；正文与全部附件仍待核验。',reviewSources:[{label:'PubMed原始研究记录',url},{label:'Europe PMC原始摘要与日期',url:'https://europepmc.org/article/MED/'+r.pmid}],mainTextVerification:{status:'pending',checkedOn:'2026-12-12',source:url,scope:'仅完成摘要归纳，尚未阅读全文。'},supplementVerification:{status:'pending',checkedOn:'2026-12-12',note:'未逐件阅读全部补充材料。',files:[]}});}
   {
    const p=window.NOV23_PAPERS.find(p=>p.pmid==='43105788');const source='https://pmc.ncbi.nlm.nih.gov/articles/PMC13813503/';
    Object.assign(p,{reviewStatus:'full',reviewLevel:'full',verifiedOn:'2026-12-13',reviewSource:source,
      methodsText:'正式版以雌雄ChAT-Cre及Ai32小鼠作急性光激活，雄鼠作成年细胞消融；幼年雌雄独立队列作单侧SSN化学遗传激活/抑制，主图为雄鼠。用OCT与屈光测量比较脉络膜和眼轴分段，镜片诱导组每组最终8只。以动物而非单眼为实验单位，配对比较及混合效应模型处理双眼相关；OCT分割和计数设盲，但采集不能完全设盲。',
      finding:'急性激活增加同侧脉络膜的基线变化；成年消融引起近视偏移，眼轴变化不显著。幼年抑制增加眼轴增长，但玻璃体腔深度的变化值不显著；幼年激活减少玻璃体腔深度，眼轴增长仅趋势（p=0.0537）。镜片佩戴同时激活减轻近视及眼轴延长，不是逆转已形成近视。',
      novelty:'为中枢自主神经调节眼生长提供功能证据。对侧眼存在联动，不能视为完全独立对照；设计不能区分独立远视效应与镜片诱导信号的特异拮抗。邻近核团、泪液变化和未测的交感作用仍可能影响结果；雌雄队列分开分析，不能声称效应量相同。图1E正文称绝对厚度不显著而图注列显著比较，保留不一致，以变化值分析为主。',
      reviewNote:'已定向阅读正式XML的结果、讨论/局限、图1–4图注及动物、OCT、随机盲法和统计方法；附件PDF和视频未实际读完。',
      mainTextVerification:{status:'targeted_reviewed',checkedOn:'2026-12-13',source,scope:'Results、Discussion/Limitations、图1–4图注及对象、OCT、随机盲法和统计方法；非独立复算。'},
      supplementVerification:{status:'pending',checkedOn:'2026-12-13',note:'正式XML列Document S1（图S1–S8）和Video S1；仅确认清单与内嵌图注，文件本体未读完。',files:[{name:'Document S1: Figures S1–S8',url:'https://pmc.ncbi.nlm.nih.gov/articles/instance/13813503/bin/mmc1.pdf',status:'pending'},{name:'Video S1',url:'https://pmc.ncbi.nlm.nih.gov/articles/instance/13813503/bin/mmc2.mp4',status:'pending'}]}});
    if(!p.methods.includes('Optogenetics'))p.methods.push('Optogenetics');
    p.reviewSources.unshift({label:'正式发表正文',url:source});
   }
   {
    const species='Marine ragworm (Platynereis dumerilii)';if(!window.ATLAS_TAXONOMY.species.includes(species))window.ATLAS_TAXONOMY.species.push(species);
    const url='https://pubmed.ncbi.nlm.nih.gov/43077318/';window.NOV23_PAPERS.push({pmid:'43077318',id:'43077318',title:'Nitric oxide feedback to ciliary photoreceptor cells gates a UV avoidance circuit.',titleZh:'一氧化氮向纤毛光感受细胞的反馈门控紫外回避环路',journal:'eLife',doi:'10.7554/eLife.91258',date:'2026-11-24',dateLabel:'ONLINE',url,source:'curated',category:'Sensory and motor systems',species:[species],regions:['Other / distributed networks'],subregions:[],behaviors:['Sensory processing','Motor behavior','Affective and defensive behavior'],methods:['Optical recording of neural activity','Genetic and molecular methods','Computational modeling and analysis'],circuit:'Ciliary photoreceptors → NOS interneurons → retrograde NO feedback to photoreceptors → serotonergic ciliomotor neurons.',circuitZh:'纤毛光感受细胞→NOS中间神经元→NO逆行反馈至光感受细胞→5-HT纤毛运动神经元',methodsText:'原始摘要：研究海生环节动物幼体的紫外/紫光回避，比较光感受细胞、中间神经元及纤毛运动输出的活动，并用NOS突变与数学模型分析刺激后持续反应。细胞活动测量的具体制备、样本及统计仍待正式正文核验。',finding:'摘要报告UV激活光感受细胞后，突触后NOS中间神经元产生NO并反馈，使光感受细胞在刺激后持续活跃，经5-HT运动细胞促进纤毛搏动；NOS突变损害反馈、运动激活和回避。模型可重现正常与突变条件下的动力学。',novelty:'揭示逆行信号如何维持短暂感觉经历并门控明确的感觉—运动回路。尚未核对各步骤必要性、细胞特异性及模型拟合范围，不把摘要中的短时记忆表述扩展为一般认知记忆。正式正文与所有附件仍待阅读。',reviewStatus:'abstract',reviewLevel:'abstract',verifiedOn:'2026-12-13',reviewSource:url,reviewNote:'已重读原始完整摘要，保存的PubMed XML确认电子日期；期刊入口仅返回未确认正文的HTML，已找到正式PMC标识但尚未阅读全文。',reviewSources:[{label:'PubMed原始摘要与电子日期',url}],mainTextVerification:{status:'pending',checkedOn:'2026-12-13',source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC13795850/',scope:'正式PMC标识已确认；正文尚未实际阅读。'},supplementVerification:{status:'pending',checkedOn:'2026-12-13',note:'全部独立附件清单与内容尚未核验。',files:[]}});
   }
   // The abstract does not identify the activity recording modality.
   window.NOV23_PAPERS.find(p=>p.pmid==='43077318').methods=['Genetic and molecular methods','Computational modeling and analysis'];
   {
    const p=window.NOV23_PAPERS.find(p=>p.pmid==='43077318');const source='https://pmc.ncbi.nlm.nih.gov/articles/PMC13795850/';
    Object.assign(p,{reviewStatus:'preprint',reviewLevel:'preprint',dateLabel:'REVIEWED PREPRINT VERSION',verifiedOn:'2026-12-14',reviewSource:source,
      methodsText:'已读版本为eLife Reviewed Preprint（卷12，RP91258）。对2–3日龄海生环节动物幼体，结合NOS两个突变系、短时NOS药理抑制、UV/蓝光游泳轨迹、纤毛频率、NO荧光及GCaMP6s细胞成像，比较正常、NOS缺失与NIT-GC敲低条件；数学模型使用钙活动约束。该版本阅读不计正式发表正文核验。',
      finding:'已读版本报告NOS缺失及短时抑制损害UV回避；NOS缺失保留光感受细胞早期响应，却丢失延迟持续激活。NIT-GC1敲低产生类似晚期缺失，NIT-GC2敲低改变早期抑制及后续中间神经元活动。部分Ser-h1记录未出现反跳，不能概括成每只幼体一致。',
      novelty:'将逆行调节与感觉后持续活动联系起来。现有XML标识RP91258，正式版本身份待确认；多处递质、受体感受NO或其代谢物的机制和重力定向仍未解决。模型可解释所测动力学，但未独立运行拟合或审计参数可辨识性；44项独立补充/源数据未逐件阅读。',
      reviewNote:'实际定向读Reviewed Preprint的NO产生、行为、延迟激活、受体与环路结果及讨论，核对成像/行为方法。所列日期为PubMed索引版本的电子日期，非已确认最早预印日期；版本不是已确认正式版，不升级正式正文。',
      mainTextVerification:{status:'pending',checkedOn:'2026-12-14',source,scope:'已读Reviewed Preprint（RP91258）；未确认正式版本，仍待正式正文核验。'}});
    p.methods.push('Optical recording of neural activity','Behavioral assays','Pharmacological perturbation','Histology and structural imaging');
    p.reviewSources.unshift({label:'已读Reviewed Preprint，非正式版完成',url:source});
   }
   {
    const p=window.NOV23_PAPERS.find(p=>p.pmid==='43106021');const source='https://pmc.ncbi.nlm.nih.gov/articles/PMC13814555/';
    Object.assign(p,{reviewStatus:'full',reviewLevel:'full',verifiedOn:'2026-12-14',reviewSource:source,
      methodsText:'正式版在雌性野生型、Vgat-Cre与Sert-Cre小鼠中比较卵巢切除、假手术、激素补充及老龄条件，结合顺逆向解剖定位、RNAscope/组织学、细胞群化学遗传调节和背缝核光激活时的MPA钙信号。温度采用红外表面测量，钙成像组每组4只、功能调节部分每组5只；另用SY5Y培养细胞的共沉淀与钙成像检验受体/通道关系。',
      finding:'低雌激素组DRN及MPA相关细胞/纤维与受体表达改变，神经调节引起的表面温度反应不如假手术/激素补充组明显。DRN光激活伴MPA钙信号增加，OVX组减弱；敲低MPA的相关受体或TRPM2后，上游激活的温度效应减弱。SY5Y中受体激动剂单独加入未改变钙信号，先经拮抗剂提高信号后再加激动剂才降低。',
      novelty:'将雌性小鼠的明确投射、调温读出和受体相关细胞实验相连。DRN胞体调节会动员其他投射，光诱发群体钙信号不是直接突触电流；受体—通道证据包含过表达细胞系而非全部在体机制。表面温度不能等同核心体温或患者主观潮热，未检验男性或人体临床有效性。正文有剂量单位及表格引用表述异常，未据此生成操作建议；全部补充材料仍待核验。',
      reviewNote:'定向核对正式Results、热调节/受体与图5–7、10图注，讨论局限及动物、温度、细胞钙成像与统计方法；非独立复算。',
      mainTextVerification:{status:'targeted_reviewed',checkedOn:'2026-12-14',source,scope:'正式Results、图5–7及10图注、Discussion/Limitations与关键动物/读出/统计方法定向核对。'},
      supplementVerification:{status:'pending',checkedOn:'2026-12-14',note:'正式XML列两个PDF，正文另提及Data S1–S4；未逐件阅读文件，不升级附件。',files:[{name:'Publisher supplementary PDF 1',url:'https://pmc.ncbi.nlm.nih.gov/articles/instance/13814555/bin/mmc1.pdf',status:'pending'},{name:'Publisher supplementary PDF 2',url:'https://pmc.ncbi.nlm.nih.gov/articles/instance/13814555/bin/mmc2.pdf',status:'pending'}]}});
    for(const label of ['Histology and structural imaging','Pharmacological perturbation'])if(!p.methods.includes(label))p.methods.push(label);
    p.reviewSources.unshift({label:'正式发表正文',url:source});
   }
   // 2026-12-15: actual abstract/body readings; retrieval and attachments stay independent.
   const dec15Papers=[
    {pmid:'43180854',title:'Amygdala-Targeted Temporal Interference Stimulation Modulates Emotion-Related Neural Circuits in Major Depressive Disorder: A Pilot Clinical Trial.',titleZh:'靶向杏仁核的时间干涉刺激调节重性抑郁障碍中的情绪相关神经网络：先导临床试验',journal:'Neuropsychiatric disease and treatment',doi:'10.2147/NDT.S647520',date:'2026-12-08',category:'Emotion and social behavior',regions:['Amygdala','Other cerebral cortex','Cerebellum'],behaviors:['Affective and defensive behavior'],methods:['Physical stimulation','MRI and functional neuroimaging','Computational modeling and analysis'],circuit:'Right amygdala ↔ sensorimotor, temporoparietal, occipital and cerebellar functional networks during temporal interference stimulation.',circuitZh:'时间干涉刺激期间右杏仁核↔感觉运动、颞顶、枕叶及小脑功能网络',
     methodsText:'正式版为单中心、开放标签、单臂先导研究，30名成人抑郁症患者（12男、18女；20人稳定用药）。以个体结构MRI模拟电场，比较基线、刺激第1/5日及治疗后静息fMRI右杏仁核种子连接；临床量表采用重复测量与事后校正，影像采用GRF校正。按HAMD降幅将19名应答者与11名非应答者作探索性比较；补充表显示部分治疗后量表仅29人、4周随访28人，不能把所有时点写成30人完整数据。',
     finding:'5日后HAMD平均降幅52.1%，19/30达到应答阈值；右杏仁核与多处皮层/小脑的功能连接降低。应答组与非应答组的杏仁核—感觉运动连接变化不同，前者基线连接较低，而模拟杏仁核电场强度无显著组差（p=0.660）。正文明确连接变化与症状变化不存在显著相关，不能把组间差异写成连续剂量—疗效关系。',
     novelty:'将同步刺激—fMRI与个体连接差异结合，但无假刺激对照，不能证明症状改善由特异杏仁核调节所致；fMRI连接不是直接突触或传递方向，分辨率不能区分杏仁核亚核。正文入组HAMD≥17，补充方法写≥10；正文随访自由度与附件28人样本记载需澄清，保留不一致。补图S3–S5均为未校正p<0.05，不能当作校正后的确定结果。',
     bodySource:'https://pmc.ncbi.nlm.nih.gov/articles/PMC13863255/',bodyScope:'已定向阅读正式版Materials and Methods、全部Results、Discussion、Conclusion、图1–4图注及表1；未独立复算。',
     supplement:{status:'reviewed',checkedOn:'2026-12-15',note:'已实际读取正式XML链接的唯一补充DOCX：全部补充方法、图S1–S5图注及5幅嵌入原图、表S1–S7所有行与脚注。入组阈值及缺失样本疑点保留；未重新统计或验证原始影像。',files:[{name:'Supplementary DOCX: Methods, Figures S1–S5, Tables S1–S7',url:'https://www.dovepress.com/article/supplementary_file/647520/647520%252520Supplementary.docx',status:'reviewed'}]}},
    {pmid:'43178361',title:'Mapping the triple-network reorganization in tinnitus: an integrated multimodal MRI pathway to targetable core hubs.',titleZh:'绘制耳鸣中的三网络重组：多模态MRI整合定位候选核心枢纽',journal:'Brain communications',doi:'10.1093/braincomms/fcag475',date:'2026-12-03',category:'Structure and computation',regions:['Prefrontal cortex (PFC)','Other cerebral cortex','Other / distributed networks'],behaviors:['Sensory processing','Affective and defensive behavior'],methods:['MRI and functional neuroimaging','Computational modeling and analysis'],circuit:'Default-mode ↔ salience ↔ frontoparietal networks, emphasizing fronto-insular-cingulate functional coupling and precuneus–superior frontal structural connections.',circuitZh:'默认模式↔显著性↔额顶网络，重点为额叶—岛叶—扣带功能耦合及楔前叶—额上结构连接',
     methodsText:'正式版纳入40名耳鸣患者和40名对照；功能分析排除1名头动过大对照，最终40/39，结构分析40/40。在Brainnetome图谱选71个三网络节点，结合静息fMRI相关连接、DTI确定性纤维追踪、跨20档稀疏阈值的图论AUC和异常负荷枢纽排序。区域和图指标FDR校正，边分析NBS按连通组件校正；症状相关仅报告未校正探索性结果。',
     finding:'患者功能连接减弱的NBS组件包含148条边，105条（70.95%）为跨网络，DMN—显著性网络最多；结构差异较局限，包括左楔前叶—额上连接降低。功能局部效率及结构小世界指标降低，候选枢纽偏向额叶、岛叶和扣带。正文明确所有临床相关在全比较FDR后均不显著，不能把未校正相关称为稳健的症状标志物。',
     novelty:'在同一人群统一比较结构与功能网络，并用多层异常汇总优先排序候选枢纽。横断面不能判定致病、结果或代偿，NBS组件显著不代表每条边独立显著；FA和追踪权重不是直接轴突或突触计数，候选刺激靶点未实际验证。方法/表1报告患者PTA均值16.73 dB，讨论却称无听力阈值/PTA数据，存在需作者澄清的内部矛盾；症状量表未在对照测量。',
     bodySource:'https://pmc.ncbi.nlm.nih.gov/articles/PMC13856104/',bodyScope:'已定向阅读正式Materials and methods、全部Results、Discussion及局限、图1–5图注与表1–2；未独立复算。',
     supplement:{status:'pending',checkedOn:'2026-12-15',note:'正式XML列1个补充PDF，引用补充方法、图1及表1–3。访问附件返回1817字节HTML而非PDF，未阅读文件，不升级。',files:[{name:'fcag475 Supplementary Data PDF',url:'https://pmc.ncbi.nlm.nih.gov/articles/instance/13856104/bin/fcag475_supplementary_data.pdf',status:'pending'}]}},
    {pmid:'43179738',title:'Chronic modulation of human memory and anterior thalamic-hippocampal theta connectivity.',titleZh:'人类记忆与前丘脑—海马θ连接的长期调节',journal:'EBioMedicine',doi:'10.1016/j.ebiom.2026.106608',date:'2026-12-12',category:'Memory and sleep',regions:['Thalamus','Hippocampal formation'],behaviors:['Learning and memory'],methods:['Electrophysiological recording','Physical stimulation','Behavioral assays','Computational modeling and analysis'],circuit:'Anterior nucleus of the thalamus ↔ hippocampal theta coherence during chronic stimulation and verbal memory testing.',circuitZh:'长期刺激及言语记忆测试期间的丘脑前核↔海马θ相干连接',
     methodsText:'原始完整摘要：7名同意参加者中5名双侧耐药性内侧颞叶癫痫患者，植入系统长期记录丘脑前核及海马LFP，在居家自由回忆任务中比较低频与高频刺激条件，最长50个月；以广义估计方程及线性混合模型分析。具体随机化、刺激顺序、药物和缺失数据处理尚待正文核验。',
     finding:'摘要报告丘脑前核—海马θ相干与记忆过程及表现相关；低频相对高频刺激条件下回忆表现较好（LMM β=0.47，p=0.002），并伴编码期θ相干差异。结论限观察性重复测量和这些患者，不能据此确认健康人记忆增强或直接单突触作用。',
     novelty:'将长期居家认知测量与深部双区记录及调节结合。仅5名患者，大量重复试次不等于大量独立受试者；摘要不足以排除刺激次序、疾病及治疗混杂，不能宣称已证实普遍治疗有效性。正式正文和全部附件仍待实际阅读。'},
    {pmid:'43182073',title:'A Central lPBN-PVN-SDH Pathway Mediates Stress-Evoked Itch Suppression.',titleZh:'中枢外侧臂旁核—室旁核—脊髓背角通路介导应激诱发的瘙痒抑制',journal:'Advanced science (Weinheim, Baden-Wurttemberg, Germany)',doi:'10.1002/advs.79220',date:'2026-12-13',category:'Sensory and motor systems',species:['Mouse (Mus musculus)'],regions:['Pons / hindbrain','Hypothalamus','Spinal cord'],behaviors:['Sensory processing','Affective and defensive behavior'],methods:['Optical recording of neural activity','Histology and structural imaging','Neuroanatomical tract-tracing techniques','Chemogenetics','Electrophysiological recording','Genetic and molecular methods','Behavioral assays'],circuit:'lPBN Vglut2 neurons → PVN CRH neurons → spinal dorsal-horn CRHR2 signaling, suppressing GRPR neuron activity and itch-related scratching.',circuitZh:'外侧臂旁核Vglut2细胞→室旁核CRH细胞→脊髓背角CRHR2信号，抑制GRPR细胞活动及瘙痒相关抓挠',methodsText:'原始完整摘要：小鼠高台应激与急性瘙痒任务，结合光纤记录、组织学、顺逆向解剖定位、化学遗传调节、膜片钳和基因敲低，测量抓挠与细胞活动。动物性别、样本、对照及受体操纵范围需正式正文确认。',finding:'摘要报告高台应激抑制急性抓挠；外侧臂旁核Vglut2群为PVN CRH群的主要上游输入，激活该路径抑制瘙痒行为。PVN CRH细胞投向脊髓背角，下行效应依赖脊髓CRHR2；受体激活伴GRPR细胞活动抑制。',novelty:'连接应激、下丘脑下行信号和脊髓瘙痒节点。当前仅摘要归纳，尚未确认各级必要性、突触或肽信号的时间尺度及旁路，不能概括为应激对所有慢性瘙痒有效；正文和全部附件保持待核验。'},
    {pmid:'43181867',title:'Altered brain network properties in patients with idiopathic normal pressure hydrocephalus: a diffusion spectrum imaging study.',titleZh:'特发性正常压力脑积水患者脑网络性质改变：扩散谱成像研究',journal:'Fluids and barriers of the CNS',doi:'10.1186/s12987-026-00870-x',date:'2026-09-21',category:'Structure and computation',regions:['Prefrontal cortex (PFC)','Other cerebral cortex','Other / distributed networks'],behaviors:[],methods:['MRI and functional neuroimaging','Computational modeling and analysis'],circuit:'Interhemispheric frontal, parietal and cingulate structural subnetworks in idiopathic normal-pressure hydrocephalus.',circuitZh:'特发性正常压力脑积水中跨半球额叶、顶叶及扣带结构子网络',methodsText:'原始完整摘要：23名确诊患者与20名对照，使用DSI重建全脑结构连接，比较全局及节点图指标，以NBS定位差异子网络；同队列逻辑回归和ROC仅作探索性分类。摘要未说明具体行为任务，行为标签留空。',finding:'患者加权聚类系数和传递性较高，特征路径较长；NBS提示主要涉及跨半球额、顶及扣带通路的结构连接减弱。同队列模型表观AUC为0.867，未经独立验证，不能称为已验证诊断工具。',novelty:'给出特定临床人群的原始结构连接子网络和拓扑差异，而非仅区域体积关联。小样本、追踪假设、阈值和多重比较细节尚待正文核验，不能推断直接突触机制或因果方向。PubMed电子日期为2026-09-21，延迟索引命中不改写为12月新发表。'}
   ];
   for(const r of dec15Papers){
    const {bodySource,bodyScope,supplement,...data}=r;const url='https://pubmed.ncbi.nlm.nih.gov/'+r.pmid+'/';
    window.NOV23_PAPERS.push({...data,id:r.pmid,dateLabel:'ONLINE',source:'curated',species:r.species||['Human (Homo sapiens)'],subregions:[],url,
     reviewStatus:bodySource?'full':'abstract',reviewLevel:bodySource?'full':'abstract',verifiedOn:'2026-12-15',reviewSource:bodySource||url,
     reviewNote:bodyScope||'已逐篇阅读原始完整摘要并核对PubMed电子日期，正式正文与全部附件未读完。',
     reviewSources:[{label:'PubMed原始摘要与电子发表日期',url},...(bodySource?[{label:'已定向核对的正式发表正文',url:bodySource}]:[])],
     mainTextVerification:{status:bodySource?'targeted_reviewed':'pending',checkedOn:'2026-12-15',source:bodySource||url,scope:bodyScope||'仅完成摘要归纳；未完成正式正文阅读。'},
     supplementVerification:supplement||{status:'pending',checkedOn:'2026-12-15',note:'全部独立附件清单及内容未实际核验。',files:[]}});
   }
   {
    const p=window.NOV23_PAPERS.find(p=>p.pmid==='43181867');const source='https://link.springer.com/article/10.1186/s12987-026-00870-x';
    Object.assign(p,{reviewStatus:'full',reviewLevel:'full',verifiedOn:'2026-12-16',reviewSource:source,
     methodsText:'正式版从68名疑似患者筛选出23名确诊iNPH，与20名右利手对照比较，MRI均在腰穿放液前完成。以DSI、广义q采样和确定性追踪构建AAL-90无向流线计数网络，跨0.01–0.20密度计算图指标AUC；模块划分基于组水平网络而非每名受试者独立模块。采用NBS、可用协变量敏感性分析及探索性临床量表相关；回归筛选和ROC均用同一队列，无交叉或外部验证。',
     finding:'患者网络分离增强、整合减弱；双侧SMA、内侧额上回及楔前叶连接降低，另涉及额上—中扣带及中扣带—旁中央连接。左距状沟枢纽不再出现，左SMA成为枢纽；不能由横断面判定代偿或致病。二值传递性与加权同配性组合的表观AUC为0.867，未与单指标模型检出显著AUC差异，也不等于证明模型等效。',
     novelty:'提供明确结构连接子网络及跨密度拓扑结果，研究不是仅测量区域体积。仅23名患者，无事先功效估计；缺少教育、BMI及部分血管史。无反向相位编码，未做完整topup畸变校正；TIP移除流线数未记录，仅单评定者目视QC，流线数不是轴突计数。正文将右中扣带—左旁中央连接列在“同半球”路径下，与左右标签矛盾，保留疑点。附件两份DOCX未实际阅读，主表独立全尺寸页面也未逐表核验，不冒称完整统计审计。',
     reviewNote:'实际定向阅读正式HTML的Materials and methods、Results、全部网络比较结果、Discussion及局限和图2–5图注；未独立复算，主表全尺寸页及独立附件未读。',
     mainTextVerification:{status:'targeted_reviewed',checkedOn:'2026-12-16',source,scope:'正式方法、结果全部网络比较段、讨论/局限、图2–5图注；主表全尺寸页未逐表核验，非独立统计审计。'},
     supplementVerification:{status:'pending',checkedOn:'2026-12-16',note:'已确认正式出版页列两份DOCX，但尚未实际阅读；不因正文引用或已找到下载链接升级。',files:[1,2].map(i=>({name:'Supplementary material '+i+' (DOCX)',url:'https://static-content.springer.com/esm/art%3A10.1186%2Fs12987-026-00870-x/MediaObjects/12987_2026_870_MOESM'+i+'_ESM.docx',status:'pending'}))}});
    p.reviewSources.unshift({label:'已定向核对的正式发表正文',url:source});
    const q=window.NOV23_PAPERS.find(p=>p.pmid==='43179738');q.bodyAccessCheck={status:'pending',reviewed:false,checkedOn:'2026-12-16',source:'https://www.sciencedirect.com/science/article/pii/S2352396426004925',reason:'正式正文入口HTTP 403，195字节响应，不计正文取得或核验。'};
   }
   for (const species of ['Desert ant (Melophorus bagoti)','Hydra (Hydra vulgaris)']) {
    if(!window.ATLAS_TAXONOMY.species.includes(species))window.ATLAS_TAXONOMY.species.push(species);
   }
   const dec17Papers=[
{"pmid": "42811901", "title": "Paraventricular Hypothalamic GLP-1R Neurons Mediate Propofol-Induced Suppression of Food Intake.", "journal": "Journal of integrative neuroscience", "date": "2026-09-15", "doi": "10.31083/JIN52398", "category": "Homeostasis and motivation", "titleZh": "下丘脑室旁核 GLP-1R 神经元介导丙泊酚麻醉后的摄食抑制", "species": ["Mouse (Mus musculus)"], "regions": ["Hypothalamus"], "behaviors": ["Ingestive behavior"], "methods": ["Behavioral assays", "Optogenetics", "Optical recording of neural activity", "Neuroanatomical tract-tracing techniques"], "circuit": "Activating mouse PVN GLP-1R neurons transiently suppressed feeding. Inhibition increased food intake during recovery from propofol anesthesia.", "circuitZh": "下丘脑室旁核 GLP-1R 神经元与摄食相关脑区", "methodsText": "结合摄食行为、光纤记录、双向光遗传调节和解剖示踪，比较小鼠麻醉恢复期的进食与神经活动。", "finding": "激活该细胞群短暂抑制进食，抑制其活动则增加麻醉恢复期的摄食量。", "novelty": "群体活动干预支持其参与摄食调节，示踪结果不能单独确定每条投射的功能。", "bodySource": "https://www.imrpress.com/journal/JIN/25/9/10.31083/JIN52398", "bodyScope": "定向核对正式正文相关段落和图4、5图注，未逐项复核全部图表及附件。 电子发表日期以期刊原文为准。"},
{"pmid": "42886789", "title": "Extended field-of-view two-photon imaging in the deep brain of freely behaving mice using lightweight microfabricated corrective optics.", "journal": "Science advances", "date": "2026-10-16", "doi": "10.1126/sciadv.aei5334", "category": "Navigation and spatial coding", "titleZh": "扩展视野的双光子成像揭示小鼠感觉丘脑的头方向调谐分布", "species": ["Mouse (Mus musculus)"], "regions": ["Thalamus"], "behaviors": ["Spatial navigation"], "methods": ["Behavioral assays", "Optical recording of neural activity", "Computational modeling and analysis"], "circuit": "During open-field exploration, mouse VPM thalamic neurons showed head-direction tuning without clear spatial clustering of preferred directions within the imaged fields.", "circuitZh": "丘脑腹后内侧核（VPM）的头方向调谐细胞", "methodsText": "利用扩展视野的微型双光子成像，同步记录自由活动小鼠的头方向和丘脑细胞群活动。", "finding": "在所观察视野内，头方向调谐细胞及其偏好方向均未显示明显空间聚集。", "novelty": "该结果描述所采样视野内的组织方式，不排除更大空间尺度上的结构。", "bodySource": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13674513/", "bodyScope": "定向核对正式正文相关段落和图4、5图注，未逐项复核全部图表及附件。"},
{"pmid": "42801544", "title": "A Molecularly Defined Midbrain Circuit Mechanism for Sound-Driven Defensive Behavior and Anxiety.", "journal": "Advanced science (Weinheim, Baden-Wurttemberg, Germany)", "date": "2026-09-27", "doi": "10.1002/advs.77983", "category": "Emotion and social behavior", "titleZh": "声音诱发防御行为和焦虑样状态的中脑环路", "species": ["Mouse (Mus musculus)"], "regions": ["Midbrain"], "behaviors": ["Affective and defensive behavior", "Sensory processing"], "methods": ["Behavioral assays", "Optogenetics"], "circuit": "Cbln2+ neurons in the inferior colliculus shell drive sound-evoked defense through the dorsal periaqueductal gray in mice.", "circuitZh": "下丘壳区 Cbln2+ 神经元 → 导水管周围灰质背侧", "methodsText": "结合声音刺激、投射特异性光遗传干预及逃跑和自主反应测量。", "finding": "该投射参与声音诱发的逃跑及自主反应，反复激活还可引起焦虑样行为。", "novelty": "区分即时防御与较持久的行为改变，不能等同于人类焦虑障碍。", "bodySource": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13616374/", "bodyScope": "定向核对正式正文相关段落和图6图注，未逐项复核全部图表及附件。"},
{"pmid": "42801575", "title": "A Gut-Brain Axis Underlying Succinate-Associated Compulsive-Like Behavior.", "journal": "Advanced science (Weinheim, Baden-Wurttemberg, Germany)", "date": "2026-09-27", "doi": "10.1002/advs.77836", "category": "Emotion and social behavior", "titleZh": "琥珀酸相关强迫样行为的肠脑通路", "species": ["Mouse (Mus musculus)", "Human (Homo sapiens)"], "regions": ["Pons / hindbrain", "Amygdala", "Prefrontal cortex (PFC)"], "behaviors": ["Affective and defensive behavior"], "methods": ["Behavioral assays", "Chemogenetics", "MRI and functional neuroimaging"], "circuit": "Vagal signaling and a DVC–CeA–dmPFC pathway contribute to succinate-associated compulsive-like behavior in mice. Human imaging evidence is correlational.", "circuitZh": "迷走传入、迷走神经背侧复合体、中央杏仁核与背内侧前额叶", "methodsText": "在小鼠中评估迷走信号和前额叶谷氨酸能神经元活动，并与人群成像关联对照。", "finding": "干预迷走信号可减轻小鼠强迫样行为，研究还发现前额叶谷氨酸能神经元兴奋性降低。", "novelty": "外周传入与局部小胶质细胞机制可能并存，人群相关性不能确证因果。", "bodySource": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13616296/", "bodyScope": "定向核对正式正文相关段落和图5图注，未逐项复核全部图表及附件。"},
{"pmid": "42830324", "title": "Barcoded Rabies In Situ Connectomics for high-throughput reconstruction of neural circuits.", "journal": "Nature communications", "date": "2026-09-02", "doi": "10.1038/s41467-026-77105-y", "category": "Structure and computation", "titleZh": "利用 BRISC 重建神经环路的局部与远程连接", "species": ["Mouse (Mus musculus)"], "regions": ["Other cerebral cortex"], "behaviors": [], "methods": ["Neuroanatomical tract-tracing techniques", "Histology and structural imaging"], "circuit": "Mouse primary visual cortical input patterns vary by layer and cell type. Long-range inputs show topographic organization.", "circuitZh": "初级视觉皮层不同层次及细胞类型的局部和远程输入", "methodsText": "通过原位条形码匹配，在保留空间坐标的情况下比较单个神经元的输入分布。", "finding": "局部输入具有层次和细胞类型差异，第六层部分神经元接收来自浅层及深层的输入。", "novelty": "提供推定连接的空间证据，不能由此直接推断功能性突触强度。", "bodySource": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13635221/", "bodyScope": "定向核对正式正文相关段落和图5图注，未逐项复核全部图表及附件。"},
{"pmid": "42836771", "title": "Scanning and active sampling behaviours emerge from conserved insect neural circuits.", "journal": "eLife", "date": "2026-10-06", "doi": "10.7554/eLife.110165", "category": "Navigation and spatial coding", "titleZh": "昆虫神经环路模型如何产生扫描和主动采样行为", "species": ["Desert ant (Melophorus bagoti)"], "regions": ["Other / distributed networks"], "behaviors": ["Spatial navigation"], "methods": ["Computational modeling and analysis", "Behavioral assays"], "circuit": "A central complex steering model with lateral accessory lobe oscillators reproduces aspects of desert ant scanning without a separate scanning module.", "circuitZh": "中央复合体转向网络与侧副叶振荡器", "methodsText": "将航向模型预测与沙漠蚁高速视频中的转向和停顿进行比较。", "finding": "调节前进速度可在模型中产生多种扫描轨迹，部分特征与实测行为一致。", "novelty": "这是可检验的模型解释，行为吻合无法证明该回路是唯一实现。", "bodySource": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13641763/", "bodyScope": "定向核对正式正文相关段落和图2图注，未逐项复核全部图表及附件。"},
{"pmid": "42839076", "title": "Human claustrum neurons encode uncertainty and prediction errors during aversive learning.", "journal": "Nature neuroscience", "date": "2026-10-06", "doi": "10.1038/s41593-026-02475-x", "category": "Decision and reward", "titleZh": "人脑屏状核神经元编码厌恶学习中的不确定性与预测误差", "species": ["Human (Homo sapiens)"], "regions": ["Other / distributed networks", "Prefrontal cortex (PFC)", "Amygdala"], "behaviors": ["Learning and memory"], "methods": ["Electrophysiological recording", "Computational modeling and analysis"], "circuit": "Human claustrum and dorsal ACC units tracked uncertainty and prediction errors during active avoidance. Only ACC showed uncertainty coding between trials.", "circuitZh": "屏状核、背侧前扣带皮层与杏仁核的单神经元活动", "methodsText": "在主动回避任务中记录单神经元活动，以行为模型估计每次试验的不确定性和预测误差。", "finding": "主动回避期间屏状核和前扣带均编码这两个变量，试验间期仅前扣带显示不确定性信号。", "novelty": "跨区编码时序不同，记录本身不能确定信息传递方向。", "bodySource": "https://www.nature.com/articles/s41593-026-02475-x", "bodyScope": "定向核对正式正文相关段落和图5、6图注，未逐项复核全部图表及附件。"},
{"pmid": "42873885", "title": "Photomapping electrically coupled networks of the mature thalamus and cortex.", "journal": "Science advances", "date": "2026-10-14", "doi": "10.1126/sciadv.aed7447", "category": "Structure and computation", "titleZh": "成熟丘脑和皮层电耦合网络的光刺激映射", "species": ["Mouse (Mus musculus)"], "regions": ["Thalamus", "Other cerebral cortex"], "behaviors": [], "methods": ["Electrophysiological recording", "Optogenetics"], "circuit": "Electrical coupling crossed genetic subtypes in the mature thalamic reticular nucleus. Cortical somatostatin cells showed stronger and more frequent coupling.", "circuitZh": "丘脑网状核和躯体感觉皮层局部电突触网络", "methodsText": "将局部光刺激与脑片电生理记录结合，估计邻近细胞之间的电耦合。", "finding": "丘脑网状核中电耦合跨越遗传亚型，皮层生长抑素阳性神经元表现出较强且较常见的耦合。", "novelty": "比较不同局部网络中的耦合模式，未直接检验在体行为。", "bodySource": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13666010/", "bodyScope": "定向核对正式正文相关段落和图6图注，未逐项复核全部图表及附件。"},
{"pmid": "42877507", "title": "Transient synaptic refinement and glial adaptations after whisker denervation in adult mice.", "journal": "Frontiers in cellular neuroscience", "date": "2026-09-30", "doi": "10.3389/fncel.2026.1941129", "category": "Sensory and motor systems", "titleZh": "成年小鼠胡须去神经支配后的短暂突触重塑与胶质反应", "species": ["Mouse (Mus musculus)"], "regions": ["Thalamus", "Other cerebral cortex"], "behaviors": [], "methods": ["Histology and structural imaging", "Electrophysiological recording"], "circuit": "After whisker denervation, putative thalamocortical and intracortical excitatory synapses transiently declined in deprived barrel cortex.", "circuitZh": "桶状皮层的丘脑输入和皮层内兴奋性连接", "methodsText": "比较感觉输入丧失后不同时间点的突触标记、神经活动和小胶质细胞形态。", "finding": "受影响皮层中两类推定兴奋性突触短暂减少，伴随小胶质细胞形态变化。", "novelty": "两种变化同步出现，尚不能据此认定小胶质细胞介导了突触减少。", "bodySource": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13662750/", "bodyScope": "定向核对正式正文相关段落和图2、4图注，未逐项复核全部图表及附件。"},
{"pmid": "42918847", "title": "In vivo replication of a fully functional nerve net in a clonally reproducing animal.", "journal": "Communications biology", "date": "2026-10-22", "doi": "10.1038/s42003-026-11184-x", "category": "Sensory and motor systems", "titleZh": "水螅出芽过程中功能性神经网的形成", "species": ["Hydra (Hydra vulgaris)"], "regions": ["Other / distributed networks"], "behaviors": ["Motor behavior"], "methods": ["Histology and structural imaging", "Behavioral assays"], "circuit": "As the Hydra bud develops, N1 neurons modulate rhythmic contractions that become increasingly independent of the parent.", "circuitZh": "水螅芽体 N1 神经元与节律性收缩", "methodsText": "按出芽阶段比较神经元群空间分布及芽体与母体的收缩时序。", "finding": "N1 神经元参与芽体节律性收缩，随发育推进，芽体收缩日益独立于母体。", "novelty": "将神经网形成与运动自主性联系起来，结论限于水螅出芽模型。", "bodySource": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13690700/", "bodyScope": "定向核对正式正文相关段落和图4图注，未逐项复核全部图表及附件。"},
{"pmid": "42830015", "title": "Depression: higher temporal variability of the functional connectivity of the ventromedial prefrontal cortex and hippocampal system.", "journal": "NeuroImage. Clinical", "date": "2026-10-01", "doi": "10.1016/j.nicl.2026.104073", "category": "Emotion and social behavior", "titleZh": "抑郁症患者腹内侧前额叶功能连接的时间变异性", "species": ["Human (Homo sapiens)"], "regions": ["Prefrontal cortex (PFC)", "Hippocampal formation"], "behaviors": [], "methods": ["MRI and functional neuroimaging", "Computational modeling and analysis"], "circuit": "In untreated first-episode depression, right ventromedial prefrontal and medial temporal functional connectivity varied more over time than in controls.", "circuitZh": "腹内侧前额叶、眶额皮层及内侧颞叶网络", "methodsText": "用静息态功能磁共振比较首次发作且未治疗的抑郁症患者与对照组的滑窗功能连接。", "finding": "患者右侧腹内侧前额叶、眶额及内侧颞叶部分区域的连接随时间波动更大。", "novelty": "测量的是功能相关性的变化，不能等同于解剖连接丢失或治疗效果。", "bodySource": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13659759/", "bodyScope": "定向核对正式正文相关段落和图2图注，未逐项复核全部图表及附件。"},
{"pmid": "42889214", "title": "Network-level restoration of impaired memory function in early Alzheimer's disease via GluN2B modulation: insights from a hippocampal CA1-CA3 model.", "journal": "Frontiers in computational neuroscience", "date": "2026-10-01", "doi": "10.3389/fncom.2026.1953352", "category": "Memory and sleep", "titleZh": "早期阿尔茨海默病模型中海马网络记忆功能的恢复", "species": ["Species not specified"], "regions": ["Hippocampal formation"], "behaviors": ["Learning and memory"], "methods": ["Computational modeling and analysis"], "circuit": "In a simulated hippocampal network, lowering GluN2B activity partially rescued impaired pattern recall. The extent depended on the metric.", "circuitZh": "海马 CA3–CA1 突触及 CA1 锥体细胞和中间神经元模型", "methodsText": "在生物物理网络模型中比较不同受损细胞比例下的模式存储和提取。", "finding": "模型中降低 GluN2B 活性可部分改善提取表现，改善程度随评价指标而异。", "novelty": "结果来自模拟，不能推论患者临床获益。", "bodySource": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13668818/", "bodyScope": "定向核对正式正文相关段落和图4图注，未逐项复核全部图表及附件。"}
   ];
   for(const r of dec17Papers){
    const {bodySource,bodyScope,supplement,...data}=r;const url='https://pubmed.ncbi.nlm.nih.gov/'+r.pmid+'/';
    window.NOV23_PAPERS.push({...data,id:r.pmid,dateLabel:'ONLINE',source:'curated',species:r.species||['Human (Homo sapiens)'],subregions:[],url,
     reviewStatus:bodySource?'full':'abstract',reviewLevel:bodySource?'full':'abstract',verifiedOn:'2026-12-17',reviewSource:bodySource||url,
     reviewNote:bodyScope||'已逐篇阅读原始完整摘要并核对PubMed电子日期，正式正文与全部附件未读完。',
     reviewSources:[{label:r.pmid==='42811901'?'PubMed原始摘要':'PubMed原始摘要与电子发表日期',url},...(bodySource?[{label:'已定向核对的正式发表正文',url:bodySource}]:[])],
     mainTextVerification:{status:bodySource?'targeted_reviewed':'pending',checkedOn:'2026-12-17',source:bodySource||url,scope:bodyScope||'仅完成摘要归纳；未完成正式正文阅读。'},
     supplementVerification:supplement||{status:'pending',checkedOn:'2026-12-17',note:'全部独立附件清单及内容未实际核验。',files:[]}});
   }
   // Retain evidence from the historical candidate snapshot when promoting records.
   for(const paper of window.NOV23_PAPERS.filter(p=>['42830015','42830324'].includes(p.pmid))){
    const previous=window.CANDIDATE_CONTENT_SUMMARIES.find(p=>p.pmid===paper.pmid);
    paper.reviewNote+=' '+previous.reviewNote;
    paper.reviewSources.push(...(previous.reviewSources||[]));
    paper.supplementVerification=previous.supplementVerification;
   }
   window.CANDIDATE_CONTENT_SUMMARIES=window.CANDIDATE_CONTENT_SUMMARIES.filter(p=>!['42830015','42830324'].includes(p.pmid));
   window.NOV23_PAPERS.push(...[
 {
  "pmid": "43186029",
  "doi": "10.1371/journal.pcbi.1015011",
  "title": "Long-range input to cortical microcircuits shapes EEG-BOLD correlation.",
  "titleZh": "皮层微环路的长程输入塑造EEG与BOLD信号的相关性",
  "journal": "PLoS computational biology",
  "date": "2026-12-14",
  "dateLabel": "ONLINE",
  "category": "Structure and computation",
  "species": [
   "Human (Homo sapiens)",
   "Mouse (Mus musculus)"
  ],
  "regions": [
   "Other cerebral cortex"
  ],
  "behaviors": [],
  "methods": [
   "Computational modeling and analysis",
   "Electrophysiological recording",
   "MRI and functional neuroimaging"
  ],
  "circuit": "Layer 2/3–6 E/PV/SOM/VIP microcircuit populations receiving lateral, modulatory and thalamic inputs.",
  "circuitZh": "接受侧向、调制及丘脑输入的L2/3–6兴奋性与PV/SOM/VIP群体微环路",
  "methodsText": "正式版将17群体的连接概率、强度及细胞比例和Allen鼠细胞F-I约束结合，以神经群体模型生成PSP与放电率，再由加权突触活动和Balloon–Windkessel模型得到模拟EEG/BOLD。比较恒定与时变三类输入，并分析72名成人20分钟闭眼静息EEG-fMRI；猕猴仅作为既有文献模式的模拟比较，不是本研究新增动物实验。",
  "finding": "在固定连接及参数下，输入改变群体工作点及共振频谱，使alpha–BOLD相关符号随输入区域变化。时变共同输入增强两种读出的相关幅度；模型对相关符号的机制解释不同于对共同输入造成相关强度的解释。自有实验只比较alpha–BOLD；gamma及LFP关系主要参照独立文献，不称全链条在人群中验证。",
  "novelty": "以可解释的分层、细胞型约束模型连接微环路与多模态宏观读出。模型保持连接、时间常数和增益固定，只检验该参数化下的输入作用；未包含NMDA、短时可塑性和抑制细胞直接血管作用，EEG/LFP前向模型不含完整形态。鼠参数到人类及既有猕猴模式的跨物种抽象只支持定性机制，不是逐个体定量预测或行为因果。",
  "id": "43186029",
  "url": "https://pubmed.ncbi.nlm.nih.gov/43186029/",
  "source": "curated",
  "subregions": [],
  "reviewStatus": "full",
  "reviewLevel": "full",
  "verifiedOn": "2026-12-19",
  "reviewSource": "https://doi.org/10.1371/journal.pcbi.1015011",
  "reviewNote": "正式XML Results/Discussion/Methods、图2–6图注及表1–2定向核对；非独立复算。",
  "reviewSources": [
   {
    "label": "PubMed",
    "url": "https://pubmed.ncbi.nlm.nih.gov/43186029/"
   },
   {
    "label": "正式发表正文",
    "url": "https://doi.org/10.1371/journal.pcbi.1015011"
   }
  ],
  "mainTextVerification": {
   "status": "targeted_reviewed",
   "source": "https://doi.org/10.1371/journal.pcbi.1015011",
   "scope": "正式XML Results/Discussion/Methods、图2–6图注及表1–2定向核对；非独立复算。",
   "checkedOn": "2026-12-19"
  },
  "supplementVerification": {
   "status": "pending",
   "note": "XML列11件Supporting information；只读到嵌入图注，未逐件阅读原附件。",
   "files": [],
   "checkedOn": "2026-12-19"
  }
 },
 {
  "pmid": "43187729",
  "doi": "10.1038/s41592-026-03354-w",
  "title": "HBMAP: Bayesian inference of neural circuits from barcoded projection mapping.",
  "titleZh": "HBMAP：由条码投射图谱进行神经环路的贝叶斯推断",
  "journal": "Nature methods",
  "date": "2026-12-14",
  "dateLabel": "ONLINE",
  "category": "Structure and computation",
  "species": [
   "Mouse (Mus musculus)"
  ],
  "regions": [
   "Other cerebral cortex",
   "Thalamus",
   "Basal ganglia / striatum",
   "Amygdala",
   "Prefrontal cortex (PFC)",
   "Midbrain"
  ],
  "behaviors": [],
  "methods": [
   "Computational modeling and analysis",
   "Neuroanatomical tract-tracing techniques"
  ],
  "circuit": "Mouse V1 projections to AL, LM, PM and other visual areas; auditory cortical multi-target projection motifs.",
  "circuitZh": "小鼠V1至AL、LM、PM等视觉区及听皮层多靶区投射模式",
  "methodsText": "以层级Dirichlet–multinomial混合模型分析既有条码计数；视觉数据553个神经元来自4脑，听觉数据6391个神经元来自3脑。MCMC联合估计投射模式、跨脑丰度及不确定性；不新增动物实验，亦不独立复算原数据。",
  "finding": "分析识别V1至AL的专向投射，以及LM/AL/PM三分叉模式；部分传统聚类结论随跨脑变异和不确定性处理而改变。听皮层两种实验平台的模式丰度和分配置信度不同，但整体距离区间重叠，不能认定平台造成差异。",
  "novelty": "将原始计数、脑间异质性与聚类不确定性统一，报告明确投射新分析结果。仅有4脑/3脑，平台与动物混杂；靶区选择、相对组成和阈值影响模式，条码比例非直接突触效能。结论不能外推行为因果。主文EFDR公式的分母写法与常见定义不同，未读附件/代码核实，保留待确认，不代作者修正。",
  "id": "43187729",
  "url": "https://pubmed.ncbi.nlm.nih.gov/43187729/",
  "source": "curated",
  "subregions": [],
  "reviewStatus": "full",
  "reviewLevel": "full",
  "verifiedOn": "2026-12-19",
  "reviewSource": "https://doi.org/10.1038/s41592-026-03354-w",
  "reviewNote": "全部Results/Methods/Discussion及主图2–6图注；未逐幅核对主图原图、扩展图和附件，未复算。",
  "reviewSources": [
   {
    "label": "PubMed",
    "url": "https://pubmed.ncbi.nlm.nih.gov/43187729/"
   },
   {
    "label": "正式发表正文",
    "url": "https://doi.org/10.1038/s41592-026-03354-w"
   }
  ],
  "mainTextVerification": {
   "status": "targeted_reviewed",
   "source": "https://doi.org/10.1038/s41592-026-03354-w",
   "scope": "全部Results/Methods/Discussion及主图2–6图注；未逐幅核对主图原图、扩展图和附件，未复算。",
   "checkedOn": "2026-12-19"
  },
  "supplementVerification": {
   "status": "pending",
   "note": "已确认3个独立附件链接，未阅读附件原件。",
   "files": [],
   "checkedOn": "2026-12-19"
  }
 },
 {
  "pmid": "43206916",
  "doi": "10.1186/s12916-026-05265-1",
  "title": "Cannabinoid-dependent depotentiation remodels habenula synaptic homeostasis during chronic stress and prevents depression-like behaviors in stressed mice.",
  "titleZh": "内源性大麻素依赖的去增强在慢性应激中重塑缰核突触稳态并预防小鼠抑郁样行为",
  "journal": "BMC medicine",
  "date": "2026-09-28",
  "dateLabel": "ONLINE",
  "category": "Emotion and social behavior",
  "species": [
   "Mouse (Mus musculus)"
  ],
  "regions": [
   "Hypothalamus",
   "Epithalamus",
   "Basal ganglia / striatum"
  ],
  "behaviors": [
   "Affective and defensive behavior"
  ],
  "methods": [
   "Electrophysiological recording",
   "Optogenetics",
   "Optical recording of neural activity",
   "Pharmacological perturbation",
   "Histology and structural imaging",
   "Genetic and molecular methods",
   "Computational modeling and analysis",
   "Behavioral assays"
  ],
  "circuit": "LH → LHb excitatory synapses with endocannabinoid-dependent depotentiation; EP/LPO → LHb comparisons.",
  "circuitZh": "内源性大麻素依赖去增强的外侧下丘脑→外侧缰核兴奋性突触，比较EP/LPO→LHb输入",
  "methodsText": "雄性小鼠应激不同阶段的脑片全细胞记录、通路定义的刺激和体内生化传感器记录，结合局部药理、组织学、蛋白及既有bulk/snRNA-seq再分析。强迫游泳、蔗糖偏好与旷场为行为读出；双变量现象模型拟合突触变化，不能当细胞级机制模型。",
  "finding": "慢性应激逐渐削弱LH→LHb去增强能力，EP输入抑制机制不同。通路中相关信号合成下降，及时重复干预可维持去增强和部分行为指标；晚期单次刺激不能同样逆转。局部药理与全身处理不等于仅该通路的必要性证据。",
  "novelty": "以时序、输入比较和干预联结突触稳态与应激适应。仅雄鼠；抑制电流记录条件灵敏度有限；多项电生理以细胞计数而每组仅2–3鼠，需注意嵌套独立性；行为未验证振荡模型；人类治疗效力未检验。结果写药理在每日应激后实施，方法部分写应激前；刺激时长亦有30分钟与45分钟含休息表述差异，保留待附件核对。",
  "id": "43206916",
  "url": "https://pubmed.ncbi.nlm.nih.gov/43206916/",
  "source": "curated",
  "subregions": [],
  "reviewStatus": "full",
  "reviewLevel": "full",
  "verifiedOn": "2026-12-20",
  "reviewSource": "https://doi.org/10.1186/s12916-026-05265-1",
  "reviewNote": "全部Methods/Results/Discussion/Conclusions及主图1–6图注；未逐幅审计原图和独立附件、未重算统计。",
  "reviewSources": [
   {
    "label": "PubMed",
    "url": "https://pubmed.ncbi.nlm.nih.gov/43206916/"
   },
   {
    "label": "正式发表正文",
    "url": "https://doi.org/10.1186/s12916-026-05265-1"
   }
  ],
  "mainTextVerification": {
   "status": "targeted_reviewed",
   "source": "https://doi.org/10.1186/s12916-026-05265-1",
   "scope": "全部Methods/Results/Discussion/Conclusions及主图1–6图注；未逐幅审计原图和独立附件、未重算统计。",
   "checkedOn": "2026-12-20"
  },
  "supplementVerification": {
   "status": "pending",
   "note": "已确认3个独立附件链接，未阅读附件原件。",
   "files": [],
   "checkedOn": "2026-12-20"
  }
 }
]);
   window.NOV23_PAPERS.push(...[
 {
  "pmid": "43206493",
  "doi": "10.1038/s42003-026-10894-6",
  "title": "Reconfiguration of prefrontal-striatal-hippocampal networks during rule-based category learning in rats.",
  "titleZh": "大鼠规则类别学习过程中前额叶—纹状体—海马网络的重构",
  "journal": "Communications biology",
  "date": "2026-09-08",
  "dateLabel": "ONLINE",
  "category": "Decision-making and reward",
  "species": [
   "Rat (Rattus norvegicus)"
  ],
  "regions": [
   "Prefrontal cortex (PFC)",
   "Basal ganglia / striatum",
   "Hippocampal formation"
  ],
  "behaviors": [
   "Learning and memory",
   "Decision-making and reward",
   "Sensory processing"
  ],
  "methods": [
   "Electrophysiological recording",
   "Behavioral assays",
   "Histology and structural imaging",
   "Computational modeling and analysis"
  ],
  "circuit": "Learning-dependent functional interactions among rat mPFC (PL/ACC), DMS and dorsal hippocampus (mainly CA1).",
  "circuitZh": "大鼠mPFC（PL/ACC）、DMS与背侧海马（主要CA1）之间随学习变化的功能相互作用",
  "methodsText": "9只Long–Evans大鼠（3雌）完成触屏视觉分类，按每5节划分早/中/晚期。多脑区四极电极记录单元与LFP，结合组织定位、类别调谐、交叉验证回归和SVM及theta频段Granger分析。SVM合并不同训练节的神经元并抽取50个单元，属于伪群体分析，不是50个同时记录单元的噪声相关研究。",
  "finding": "mPFC类别选择性较早出现；DMS与背侧海马的选择性随学习增强，并在选择前达峰。theta预测依赖从早期DMS–mPFC较强，转向中期mPFC–海马和后期海马–DMS较强。三地均有刺激、选择及混合选择性单元。这里的方向是Granger统计预测方向，并非单突触轴向连接或干预因果。",
  "novelty": "在学习进程中联合比较三脑区单元与群体节律。只有9鼠、部分训练节缺失；方法将神经元/LFP视为独立观察，需警惕动物内嵌套；无通路操纵或信息传递必要性验证。正文总单元2391与分区1233+646+560合计不符，CTI印刷公式符号与常见定义及0–1叙述需附件/代码确认，均保留疑点，不替作者修正；未独立复算。",
  "id": "43206493",
  "url": "https://pubmed.ncbi.nlm.nih.gov/43206493/",
  "source": "curated",
  "subregions": [],
  "reviewStatus": "full",
  "reviewLevel": "full",
  "verifiedOn": "2026-12-21",
  "reviewSource": "https://doi.org/10.1038/s42003-026-10894-6",
  "reviewNote": "实际读正式出版页全部Results、Discussion、Materials and methods、Conclusions，图1–8图注及8幅出版PNG；未审计原始数据或复算。",
  "reviewSources": [
   {
    "label": "PubMed",
    "url": "https://pubmed.ncbi.nlm.nih.gov/43206493/"
   },
   {
    "label": "正式发表正文",
    "url": "https://doi.org/10.1038/s42003-026-10894-6"
   }
  ],
  "mainTextVerification": {
   "status": "targeted_reviewed",
   "source": "https://doi.org/10.1038/s42003-026-10894-6",
   "scope": "实际读正式出版页全部Results、Discussion、Materials and methods、Conclusions，图1–8图注及8幅出版PNG；未审计原始数据或复算。",
   "checkedOn": "2026-12-21"
  },
  "supplementVerification": {
 "status": "partial_reviewed",
 "note": "已核对附件3说明及附件4的9只大鼠分节次数据。三个脑区单元数加总1233+646+560=2439，与正文总数2391不符，未据此更改原文。附件1、2、5仅取得文件，尚未读完。",
 "files": [
  {
   "name": "Transparent Peer Review file (download PDF )",
   "url": "https://static-content.springer.com/esm/art%3A10.1038%2Fs42003-026-10894-6/MediaObjects/42003_2026_10894_MOESM1_ESM.pdf",
   "status": "pending"
  },
  {
   "name": "Supplemental Information (download PDF )",
   "url": "https://static-content.springer.com/esm/art%3A10.1038%2Fs42003-026-10894-6/MediaObjects/42003_2026_10894_MOESM2_ESM.pdf",
   "status": "pending"
  },
  {
   "name": "Description of Additional Supplementary files (download DOCX )",
   "url": "https://static-content.springer.com/esm/art%3A10.1038%2Fs42003-026-10894-6/MediaObjects/42003_2026_10894_MOESM3_ESM.docx",
   "status": "reviewed"
  },
  {
   "name": "Supplemental Data 1 (download XLSX )",
   "url": "https://static-content.springer.com/esm/art%3A10.1038%2Fs42003-026-10894-6/MediaObjects/42003_2026_10894_MOESM4_ESM.xlsx",
   "status": "reviewed"
  },
  {
   "name": "Reporting Summary (download PDF )",
   "url": "https://static-content.springer.com/esm/art%3A10.1038%2Fs42003-026-10894-6/MediaObjects/42003_2026_10894_MOESM5_ESM.pdf",
   "status": "pending"
  }
 ],
 "checkedOn": "2026-12-22"
}
 }
]);
   window.NOV23_PAPERS.push(...[
 {
  "pmid": "43080106",
  "doi": "10.1002/advs.78873",
  "title": "The Critical Behavior of Brain Activity Across Mammalian Species.",
  "titleZh": "不同哺乳动物物种脑活动的临界行为",
  "journal": "Advanced science (Weinheim, Baden-Wurttemberg, Germany)",
  "date": "2026-11-24",
  "dateLabel": "ONLINE",
  "category": "Structure and computation",
  "species": [
   "Mouse (Mus musculus)",
   "Rat (Rattus norvegicus)",
   "Macaque (Macaca spp.)",
   "Human (Homo sapiens)",
   "Bat (Chiroptera)",
   "Cat (Felis catus)",
   "Pig (Sus scrofa)",
   "Chimpanzee (Pan troglodytes)"
  ],
  "regions": [
   "Other / distributed networks"
  ],
  "behaviors": [],
  "methods": [
   "MRI and functional neuroimaging",
   "Computational modeling and analysis"
  ],
  "circuit": "Long-range connections in mammalian whole-brain networks constrained by diffusion MRI.",
  "circuitZh": "扩散磁共振结构连接组约束下的哺乳动物全脑网络及其长程连接",
  "methodsText": "复用196只哺乳动物的离体扩散MRI连接组，每脑划分200个节点。用二态自旋模型和Hopf振荡模型估计临界响应与同步动态，比较网络重连和逐步删除最长连接的影响，以100棵系统发育树校正共同祖先影响。另用小鼠、猕猴和人的功能MRI数据比较模型预测。物种标签只列现有分类中可对应的部分。",
  "finding": "脑体积对数与模型临界热容、易感性及最大亚稳性均呈正相关（r分别为0.30、0.26、0.55）。在不重新优化耦合的条件下，删除最长连接后易感性与热容下降，大脑体积较大的网络下降更明显。",
  "novelty": "用两种模型比较结构连接对活动状态多样性的约束。删边属于模拟，不是活体干预；临界性是模型假设，不能据此推断认知能力。控制部分模块组织特征后相关减弱。摘要称103种，图5、表2和附件系统发育分析列104个分类单元，口径差异尚未厘清。",
  "id": "43080106",
  "url": "https://pubmed.ncbi.nlm.nih.gov/43080106/",
  "source": "curated",
  "subregions": [],
  "reviewStatus": "full",
  "reviewLevel": "full",
  "verifiedOn": "2026-12-22",
  "reviewSource": "https://doi.org/10.1002/advs.78873",
  "reviewNote": "PMC13797377 正式版结果、方法中样本与连接组重建及模型参数、讨论局限，主图1–5原图与图注、表1–3重点核对；未独立复算。",
  "reviewSources": [
   {
    "label": "PubMed",
    "url": "https://pubmed.ncbi.nlm.nih.gov/43080106/"
   },
   {
    "label": "正式发表正文",
    "url": "https://doi.org/10.1002/advs.78873"
   }
  ],
  "mainTextVerification": {
   "status": "targeted_reviewed",
   "source": "https://doi.org/10.1002/advs.78873",
   "scope": "PMC13797377 正式版结果、方法中样本与连接组重建及模型参数、讨论局限，主图1–5原图与图注、表1–3重点核对；未独立复算。",
   "checkedOn": "2026-12-22"
  },
  "supplementVerification": {
 "status": "reviewed",
 "note": "核对4个附件：补充说明与方法、表S1、图S1–S6，物种名调整表，104行数据及100棵树的叶名和枝长范围。图S6校正脑体积后组间差异不再显著；未复算模型。",
 "files": [
  {
   "name": "ADVS-9999-e78873-s002.csv",
   "url": "https://www.ebi.ac.uk/europepmc/webservices/rest/PMC13797377/supplementaryFiles",
   "status": "reviewed"
  },
  {
   "name": "ADVS-9999-e78873-s004.pdf",
   "url": "https://www.ebi.ac.uk/europepmc/webservices/rest/PMC13797377/supplementaryFiles",
   "status": "reviewed"
  },
  {
   "name": "ADVS-9999-e78873-s001.tre",
   "url": "https://www.ebi.ac.uk/europepmc/webservices/rest/PMC13797377/supplementaryFiles",
   "status": "reviewed"
  },
  {
   "name": "ADVS-9999-e78873-s003.pdf",
   "url": "https://www.ebi.ac.uk/europepmc/webservices/rest/PMC13797377/supplementaryFiles",
   "status": "reviewed"
  }
 ],
 "checkedOn": "2026-12-22"
}
 },
 {
  "pmid": "43218618",
  "doi": "10.1038/s42003-026-10890-w",
  "title": "A descending cortical-brainstem pathway links emotional state to pain sensitivity.",
  "titleZh": "连接情绪状态与疼痛敏感性的皮层至脑干下行通路",
  "journal": "Communications biology",
  "date": "2026-09-14",
  "dateLabel": "ONLINE",
  "category": "Emotion and social behavior",
  "species": [
   "Mouse (Mus musculus)"
  ],
  "regions": [
   "Prefrontal cortex (PFC)",
   "Pons / hindbrain"
  ],
  "behaviors": [
   "Affective and defensive behavior",
   "Sensory processing"
  ],
  "methods": [
   "Neuroanatomical tract-tracing techniques",
   "Electrophysiological recording",
   "Optical recording of neural activity",
   "Optogenetics",
   "Chemogenetics",
   "Behavioral assays",
   "Histology and structural imaging"
  ],
  "circuit": "Excitatory input from medial prefrontal cortex to predominantly glutamatergic parabrachial neurons.",
  "circuitZh": "内侧前额叶至臂旁核的兴奋性输入，受投射细胞以谷氨酸能神经元为主",
  "methodsText": "在小鼠中结合解剖示踪、脑片电生理、分子标记和单细胞钙成像，比较伤害刺激和厌恶性声音的响应。分别对投射末梢和受投射细胞进行双向干预，测量高架十字迷宫和旷场探索、机械撤足阈值及热撤足潜伏期。部分细胞分析以动物为随机效应。",
  "finding": "神经损伤后，前额叶至臂旁核的兴奋性传递增强，受声音激活的细胞比例增大。抑制该投射可减轻厌恶声或损伤伴随的焦虑样表现和机械、热痛敏；激活投射可诱发相似表现。",
  "novelty": "将非伤害性厌恶刺激与痛敏联系到同一条下行通路。部分下游干预也改变旷场总路程，不能只用中心区时间解释焦虑。未分离各前额叶亚区，不能排除经过纤维影响，亦未厘清侧别和性别差异。",
  "id": "43218618",
  "url": "https://pubmed.ncbi.nlm.nih.gov/43218618/",
  "source": "curated",
  "subregions": [],
  "reviewStatus": "full",
  "reviewLevel": "full",
  "verifiedOn": "2026-12-22",
  "reviewSource": "https://doi.org/10.1038/s42003-026-10890-w",
  "reviewNote": "正式出版页突触、分子、成像与行为主要结果，动物、成像和统计方法、讨论局限，图1–6及关键图注；未独立复算。",
  "reviewSources": [
   {
    "label": "PubMed",
    "url": "https://pubmed.ncbi.nlm.nih.gov/43218618/"
   },
   {
    "label": "正式发表正文",
    "url": "https://doi.org/10.1038/s42003-026-10890-w"
   }
  ],
  "mainTextVerification": {
   "status": "targeted_reviewed",
   "source": "https://doi.org/10.1038/s42003-026-10890-w",
   "scope": "正式出版页突触、分子、成像与行为主要结果，动物、成像和统计方法、讨论局限，图1–6及关键图注；未独立复算。",
   "checkedOn": "2026-12-22"
  },
  "supplementVerification": {
 "status": "pending",
 "files": [
  {
   "name": "SUPPLEMENTAL FIGS AND TABLES (download PDF )",
   "status": "pending",
   "url": "https://static-content.springer.com/esm/art%3A10.1038%2Fs42003-026-10890-w/MediaObjects/42003_2026_10890_MOESM1_ESM.pdf"
  },
  {
   "name": "Reporting Summary (download PDF )",
   "status": "pending",
   "url": "https://static-content.springer.com/esm/art%3A10.1038%2Fs42003-026-10890-w/MediaObjects/42003_2026_10890_MOESM2_ESM.pdf"
  }
 ],
 "note": "补图与表格、报告清单两份PDF仅确认入口，内容待核对。",
 "checkedOn": "2026-12-22"
}
 }
]);
   window.NOV23_PAPERS.push(...[
 {
  "pmid": "43169004",
  "doi": "10.1016/j.isci.2026.118292",
  "title": "Increased sustained attention and neuronal entrainment by rhythmic optogenetic stimulation of the ferret dorsal fronto-parietal network.",
  "titleZh": "节律刺激雪貂背侧额顶网络增强持续注意与神经元节律跟随",
  "journal": "iScience",
  "date": "2026-12-03",
  "dateLabel": "ONLINE",
  "category": "Decision-making and reward",
  "species": [
   "Ferret (Mustela putorius furo)"
  ],
  "regions": [
   "Other cerebral cortex"
  ],
  "behaviors": [
   "Decision-making and reward"
  ],
  "methods": [
   "Electrophysiological recording",
   "Optogenetics",
   "Behavioral assays"
  ],
  "circuit": "Premotor and posterior parietal nodes of the dorsal frontoparietal network",
  "circuitZh": "背侧额顶网络中的运动前皮层和后顶叶皮层",
  "methodsText": "3 只雌性雪貂完成五选择反应时任务。在 4 秒与 9 秒延迟中比较假刺激、5 Hz 和 11 Hz 条件，记录两区单元及局部场电位，分析相位锁定和行为。",
  "finding": "11 Hz 在两种延迟下均增强跨区相位锁定，但仅在短延迟时提高正确率（约 4.83 个百分点）。两种频率均缩短短延迟下的正确反应时。漏答率下降未达显著（P=0.07）。",
  "novelty": "局部跟随、跨区同步和行为获益可以分离。样本仅 3 只，缺乏等平均频率非周期对照，不能断定同步本身介导获益。",
  "id": "43169004",
  "url": "https://pubmed.ncbi.nlm.nih.gov/43169004/",
  "source": "curated",
  "regionSystems": ["Other cerebral cortex"],
  "subregions": ["Premotor cortex", "Posterior parietal cortex"],
  "reviewStatus": "full",
  "reviewLevel": "full",
  "verifiedOn": "2026-12-24",
  "reviewSource": "https://doi.org/10.1016/j.isci.2026.118292",
  "reviewNote": "已核对正式版任务与样本、单元反应、相位锁定、行为结果、统计与局限，主图 1–5。",
  "reviewSources": [
   {
    "label": "PubMed",
    "url": "https://pubmed.ncbi.nlm.nih.gov/43169004/"
   },
   {
    "label": "正式发表正文",
    "url": "https://doi.org/10.1016/j.isci.2026.118292"
   },
   {
    "label": "PMC",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13852810/"
   }
  ],
  "mainTextVerification": {
   "status": "targeted_reviewed",
   "source": "https://doi.org/10.1016/j.isci.2026.118292",
   "scope": "已核对正式版任务与样本、单元反应、相位锁定、行为结果、统计与局限，主图 1–5。",
   "checkedOn": "2026-12-24"
  },
  "supplementVerification": {
   "status": "pending",
   "note": "独立附件 mmc1.pdf 未读：附件包超时，PMC 单文件地址返回 404。",
   "files": [],
   "checkedOn": "2026-12-24"
  },
  "editorialEn": {
   "reviewNote": "Selected results, methods, limitations and figures 1–5 reviewed; supplement pending.",
   "methodsText": "Three female ferrets performed a five-choice task with two delays while spikes and field potentials were recorded.",
   "finding": "11 Hz increased coupling at both delays but improved accuracy only at the short delay. Both frequencies shortened short-delay response times.",
   "novelty": "The small sample and lack of an aperiodic control limit inference about mediation by synchrony."
  }
 }
]);
   for(const tag of new Set(window.NOV23_PAPERS.flatMap(p=>p.species))) if(!window.ATLAS_TAXONOMY.species.includes(tag)) window.ATLAS_TAXONOMY.species.push(tag);
   window.NOV23_PAPERS.push(...[
 {
  "pmid": "43159492",
  "doi": "10.1126/sciadv.aef4346",
  "title": "A microcircuit model for initiation and reward-dependent termination of hippocampal replay.",
  "titleZh": "海马回放启动与奖赏依赖性终止的微环路模型",
  "journal": "Science advances",
  "date": "2026-12-09",
  "dateLabel": "ONLINE",
  "category": "Memory and sleep",
  "species": [
   "Rat (Rattus norvegicus)"
  ],
  "regions": [
   "Hippocampal formation"
  ],
  "behaviors": [
   "Learning and memory",
   "Spatial navigation",
   "Decision-making and reward"
  ],
  "methods": [
   "Computational modeling and analysis",
   "Electrophysiological recording"
  ],
  "circuit": "CA3 TORO cells → CCK basket cells → pyramidal cells; CA1 replay data",
  "circuitZh": "CA3 的 TORO 细胞经 CCK 篮细胞调节锥体细胞；以 CA1 回放数据检验预测",
  "methodsText": "模拟 CA3 锥体细胞及三类中间神经元，重新解码 5 只大鼠的 CA1 四极电极记录。",
  "finding": "584 次回放中，止于当前奖赏位置的回放比止于其他情境奖赏位置或非奖赏位置的回放分别短 30 和 20 毫秒（中位数差）。",
  "novelty": "模型把回放终止与 TORO 至 CCK 篮细胞突触的短时程抑制联系起来。CA1 数据支持时长预测，未直接检验该突触。",
  "id": "43159492",
  "url": "https://pubmed.ncbi.nlm.nih.gov/43159492/",
  "source": "curated",
  "subregions": [],
  "reviewStatus": "full",
  "reviewLevel": "full",
  "verifiedOn": "2026-12-25",
  "reviewSource": "https://doi.org/10.1126/sciadv.aef4346",
  "reviewNote": "定向核对正式版 CA3 模型、CA1 解码、事件时长及局限，主图 1–8、补图 S1–S5。",
  "reviewSources": [
   {
    "label": "PubMed",
    "url": "https://pubmed.ncbi.nlm.nih.gov/43159492/"
   },
   {
    "label": "正式发表正文",
    "url": "https://doi.org/10.1126/sciadv.aef4346"
   },
   {
    "label": "PMC",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13850565/"
   }
  ],
  "mainTextVerification": {
   "status": "targeted_reviewed",
   "source": "https://doi.org/10.1126/sciadv.aef4346",
   "scope": "定向核对正式版 CA3 模型、CA1 解码、事件时长及局限，主图 1–8、补图 S1–S5。",
   "checkedOn": "2026-12-25"
  },
  "supplementVerification": {
   "status": "reviewed",
   "checkedOn": "2026-12-25",
   "files": [
    "sciadv.aef4346_sm.pdf"
   ],
   "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13850565/#supplementary-materials",
   "note": "唯一补充 PDF 共 6 页，已核 S1 单细胞拟合、S2–3 参数扫描、S4–5 奖赏位置与位置场密度对照。"
  },
  "regionSystems": [
   "Hippocampal formation"
  ],
  "editorialEn": {
   "reviewNote": "Selected results, methods, limitations and figures 1–8 and supplement S1–S5 reviewed.",
   "methodsText": "CA3 simulations and Bayesian decoding of CA1 recordings from five rats.",
   "finding": "Across 584 events, median replay duration at relevant rewards was 30 ms shorter than at irrelevant rewards and 20 ms shorter than elsewhere.",
   "novelty": "The data support the duration prediction, not direct verification of short-term depression at TORO–CCK synapses."
  }
 }
]);
   window.NOV23_PAPERS.push(...[
 {
  "pmid": "43235225",
  "doi": "10.1186/s13020-026-01549-z",
  "title": "DPCRF-DMH pathway contributes to the ameliorative effect of PC6 electroacupuncture on stress-induced tachycardia in rats.",
  "titleZh": "背侧脚皮层 CRF 神经元至下丘脑背内侧核通路参与内关电针对大鼠应激性心动过速的缓解",
  "journal": "Chinese medicine",
  "date": "2026-12-23",
  "dateLabel": "ONLINE",
  "category": "Homeostasis and motivation",
  "species": [
   "Rat (Rattus norvegicus)"
  ],
  "regions": [
   "Prefrontal cortex (PFC)",
   "Hypothalamus"
  ],
  "behaviors": [
   "Homeostatic and autonomic regulation"
  ],
  "methods": [
   "Neuroanatomical tract-tracing techniques",
   "Chemogenetics",
   "Pharmacological perturbation",
   "Histology and structural imaging",
   "Physical stimulation"
  ],
  "circuit": "Dorsal peduncular CRF neurons → dorsomedial hypothalamus (DMH)",
  "circuitZh": "背侧脚皮层 CRF 神经元投射至下丘脑背内侧核",
  "methodsText": "在雄性大鼠中结合投射示踪、细胞活动标记、化学遗传干预和心电记录，比较应激与电针条件。",
  "finding": "抑制投射细胞或阻断靶区 CRF 受体可减轻心动过速；电针后再抑制未见额外降幅。",
  "novelty": "将皮层投射与自主反应联系起来；外周传入及下游多级通路仍是推测。",
  "id": "43235225",
  "url": "https://pubmed.ncbi.nlm.nih.gov/43235225/",
  "source": "curated",
  "subregions": [],
  "reviewStatus": "full",
  "reviewLevel": "full",
  "verifiedOn": "2026-12-26",
  "reviewSource": "https://doi.org/10.1186/s13020-026-01549-z",
  "reviewNote": "正式正文：投射定位、心电指标、受体干预与讨论，图1–6；末段下行路径为模型。",
  "reviewSources": [
   {
    "label": "PubMed",
    "url": "https://pubmed.ncbi.nlm.nih.gov/43235225/"
   },
   {
    "label": "正式发表正文",
    "url": "https://doi.org/10.1186/s13020-026-01549-z"
   },
   {
    "label": "PMC",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13897831/"
   }
  ],
  "mainTextVerification": {
   "status": "targeted_reviewed",
   "source": "https://doi.org/10.1186/s13020-026-01549-z",
   "scope": "正式正文：投射定位、心电指标、受体干预与讨论，图1–6；末段下行路径为模型。",
   "checkedOn": "2026-12-26"
  },
  "supplementVerification": {
   "status": "pending",
   "note": "PMC 正文未列独立附件，待出版方确认。",
   "files": [],
   "checkedOn": "2026-12-26"
  },
  "regionSystems": [
   "Prefrontal cortex (PFC)",
   "Hypothalamus"
  ],
  "editorialEn": {
   "reviewNote": "Targeted review of ECG, projection and receptor results, Figs 1–6.",
   "methodsText": "Tracing, activity markers, chemogenetics and ECG in male rats under stress with or without electroacupuncture.",
   "finding": "Projection inhibition or local receptor blockade attenuated tachycardia. Inhibition after stimulation produced no further reduction.",
   "novelty": "Peripheral afferents and the proposed descending chain remain unresolved."
  }
 },
 {
  "pmid": "43193653",
  "doi": "10.1007/s00018-026-06304-z",
  "title": "Regional differences in dendritic spine morphology and innervation of the trisynaptic circuit of a mouse model of GSK-3β overexpression.",
  "titleZh": "GSK-3β 过表达小鼠三突触环路中树突棘形态和神经支配的区域差异",
  "journal": "Cellular and molecular life sciences : CMLS",
  "date": "2026-09-22",
  "dateLabel": "ONLINE",
  "category": "Structure and computation",
  "species": [
   "Mouse (Mus musculus)"
  ],
  "regions": [
   "Hippocampal formation",
   "Entorhinal & parahippocampal regions"
  ],
  "behaviors": [],
  "methods": [
   "Histology and structural imaging",
   "Genetic and molecular methods"
  ],
  "circuit": "Entorhinal and hippocampal CA3/CA1 dendritic compartments",
  "circuitZh": "内嗅皮层与海马 CA3、CA1 神经元的不同树突区段",
  "methodsText": "分区测量顶树突与基底树突的棘密度和形态，比较兴奋性及抑制性末梢标记。",
  "finding": "CA1 两类树突棘密度均下降，所在层的 VGlut1 标记面积也减少；内嗅皮层未见显著的总棘密度差异。",
  "novelty": "区分了区域和树突区段的易感性；末梢标记不能直接说明突触传递强度。",
  "id": "43193653",
  "url": "https://pubmed.ncbi.nlm.nih.gov/43193653/",
  "source": "curated",
  "subregions": [],
  "reviewStatus": "full",
  "reviewLevel": "full",
  "verifiedOn": "2026-12-26",
  "reviewSource": "https://doi.org/10.1007/s00018-026-06304-z",
  "reviewNote": "正式正文：形态测量、分区比较与统计，主图1–4、补图1–6；统计工作簿待核。",
  "reviewSources": [
   {
    "label": "PubMed",
    "url": "https://pubmed.ncbi.nlm.nih.gov/43193653/"
   },
   {
    "label": "正式发表正文",
    "url": "https://doi.org/10.1007/s00018-026-06304-z"
   },
   {
    "label": "PMC",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13874035/"
   }
  ],
  "mainTextVerification": {
   "status": "targeted_reviewed",
   "source": "https://doi.org/10.1007/s00018-026-06304-z",
   "scope": "正式正文：形态测量、分区比较与统计，主图1–4、补图1–6；统计工作簿待核。",
   "checkedOn": "2026-12-26"
  },
  "supplementVerification": {
   "status": "pending",
   "note": "已读补图1–6；第7项统计工作簿未核完。",
   "files": [],
   "checkedOn": "2026-12-26"
  },
  "regionSystems": [
   "Hippocampal formation",
   "Entorhinal & parahippocampal regions"
  ],
  "editorialEn": {
   "reviewNote": "Morphometry, regional statistics, Figs 1–4 and supplementary Figs 1–6 reviewed; workbook pending.",
   "methodsText": "Apical and basal spines and terminal markers were quantified by region.",
   "finding": "CA1 spine density and VGlut1 coverage decreased in both compartments; entorhinal spine density showed no significant difference.",
   "novelty": "Regional structural vulnerability does not establish altered synaptic efficacy."
  }
 }
]);
   window.NOV23_ADDITIONS=(window.NOV23_PAPERS||[]).filter(p=>!window.CIRCUIT_PAPERS.some(q=>q.pmid===p.pmid||q.doi?.toLowerCase()===p.doi.toLowerCase()));
   window.CIRCUIT_PAPERS.push(...window.NOV23_ADDITIONS);
   for(const r of window.NOV23_STOCK||[]){
     const p=window.CIRCUIT_PAPERS.find(p=>p.pmid===r.pmid);
     Object.assign(p,{methodsText:r.methodsText,finding:r.finding,novelty:r.novelty,methods:r.methods,reviewLevel:'full',reviewStatus:'full',verifiedOn:'2026-11-23',reviewSource:r.url,reviewNote:'已定向核对正式正文结果、关键方法、统计与讨论；独立附件未逐项读完。',mainTextVerification:{status:'targeted_reviewed',source:r.url,checkedOn:'2026-11-23',scope:'结果、关键方法、统计与讨论；未独立复算。'},supplementVerification:{...p.supplementVerification,status:'pending',checkedOn:'2026-11-23',note:r.supplement},reviewSources:[...(p.reviewSources||[]),{label:'已定向核对的正式正文',url:r.url}]});
   }
   const supplement23=window.CIRCUIT_PAPERS.find(p=>p.pmid==='43027295');
   const supplementUrl23='https://mdpi-res.com/d_attachment/cells/cells-15-01937/article_deploy/cells-15-01937-s001.zip';
   supplement23.supplementVerification={status:'reviewed',checkedOn:'2026-11-23',note:'核对正文附件清单：唯一 ZIP 内仅一份5页PDF。实际阅读并查看图S1–S5全部页面及图注；未独立复算。',files:[{name:'cells-15-01937-s001.zip / cells-4580633-supplementary.pdf (5 pages; S1–S5)',url:supplementUrl23,status:'reviewed'}]};
   supplement23.novelty+=' 补充图S4的解剖分布比较仅2只动物，切片不等于独立动物重复。S5中两种光敏蛋白条件的衰减时间及变异系数存在显著差异，不能概括为全部突触指标等同；其他指标未显著也不证明等效。';
   supplement23.reviewNote='正式正文已定向核对；本轮实际读完唯一补充包内5页PDF及图S1–S5，未独立复算。';
   supplement23.reviewSources.push({label:'已完整查阅的唯一补充包（5页PDF）',url:supplementUrl23});
   const p=window.CIRCUIT_PAPERS.find(p=>p.pmid===auxiliary.pmid);
   if(!p) throw new Error('Missing auxiliary review PMID '+auxiliary.pmid);
   Object.assign(p,{reviewNote:auxiliary.note,methodsText:auxiliary.methodsText,finding:auxiliary.finding,novelty:auxiliary.novelty,
     reviewSources:[...(p.reviewSources||[]),{label:'PMC 作者稿（辅助核对）',url:auxiliary.source}]});
 }
})();
