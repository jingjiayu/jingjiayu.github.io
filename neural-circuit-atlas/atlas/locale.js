/* Display strings only. Keep native English facet values, IDs and evidence
   unchanged. Chinese names in ccf-zh.json are editorial search aids. */
(() => {
  'use strict';
  const both = () => document.documentElement.lang === 'zh-CN';
  const choose = (en,cn) => both() ? cn : en;
  const escape = s => String(s ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const words=new Map();
  function entries(map,lines) {
    for (const line of lines.trim().split('\n')) {
      const [name,zh]=line.split('|');
      if(!name||!zh||map.has(name))throw new Error('Check atlas translation: '+name);
      map.set(name,zh);
    }
  }
  entries(words,`Literature|文献
Atlas|图谱
Circuits|环路
Functions|功能
Cells|细胞
Insights|洞察
Cognition|认知
Affect and social behavior|情绪与社会行为
Perception and action|感知与行动
Internal state|内在状态
Affective and defensive behavior|情绪与防御行为
Decision-making and reward|决策与奖赏
Homeostatic and autonomic regulation|稳态与自主神经调节
Ingestive behavior|摄食与饮水行为
Learning and memory|学习与记忆
Motor behavior|运动行为
Sensory processing|感觉加工
Sleep and arousal|睡眠与觉醒
Social and reproductive behavior|社会与生殖行为
Spatial navigation|空间导航
Amygdala|杏仁核
Basal ganglia / striatum|基底节与纹状体
Cerebellum|小脑
Entorhinal & parahippocampal regions|内嗅皮层与海马旁区
Epithalamus|上丘脑
Hippocampal formation|海马结构
Hypothalamus|下丘脑
Mammillary complex|乳头体复合体
Midbrain|中脑
Olfactory system|嗅觉系统
Other / distributed networks|其他或分布式网络
Other cerebral cortex|其他大脑皮层区
Peripheral nervous system|周围神经系统
Pons / hindbrain|脑桥与后脑
Prefrontal cortex (PFC)|前额叶皮层
Septal / basal forebrain|隔区与基底前脑
Spinal cord|脊髓
Thalamus|丘脑
Behavioral assays|行为学测验
Chemogenetics|化学遗传学
Computational modeling and analysis|计算建模与分析
Electron microscopy and connectomics|电子显微镜与连接组学
Electrophysiological recording|电生理记录
Genetic and molecular methods|遗传与分子生物学方法
Histology and structural imaging|组织学与结构成像
MRI and functional neuroimaging|磁共振与功能神经成像
Neuroanatomical tract-tracing techniques|神经解剖学通路示踪
Optical recording of neural activity|神经活动光学记录
Optogenetics|光遗传学
Pharmacological perturbation|药理学干预
Physical stimulation|物理刺激
Association|相关
Change|改变
Decrease|降低
Excitation|兴奋
Facilitation|易化
Impairment|受损
Improvement|改善
Increase|升高
Mixed|混合结果
No change detected|未检测到变化
No decline detected|未检测到下降
No effect detected|未检测到效应
No significant effect|未见显著效应
Rebound firing|反跳放电
Response|响应
Astrocytes|星形胶质细胞
CRF neurons|CRF 神经元
Calbindin neurons|钙结合蛋白神经元
Cholinergic neurons|胆碱能神经元
Dopaminergic neurons|多巴胺能神经元
Excitatory neurons|兴奋性神经元
GABAergic neurons|GABA 能神经元
Glutamatergic neurons|谷氨酸能神经元
Granule cells|颗粒细胞
Grid cells|网格细胞
Head direction cells|头方向细胞
Inhibitory neurons|抑制性神经元
Interneurons|中间神经元
MCH neurons|MCH 神经元
Microglia|小胶质细胞
Mitral cells|僧帽细胞
Mossy cells|苔藓细胞
Motor neurons|运动神经元
Neurotensin neurons|神经降压素神经元
Noradrenergic neurons|去甲肾上腺素能神经元
Oligodendrocytes|少突胶质细胞
Orexin neurons|食欲素神经元
Oxytocin neurons|催产素神经元
Parvalbumin neurons|小清蛋白神经元
Place cells|位置细胞
Purkinje cells|浦肯野细胞
Pyramidal neurons|锥体神经元
Retinal ganglion cells|视网膜神经节细胞
Serotonergic neurons|5-羟色胺能神经元
Somatostatin neurons|生长抑素神经元
Spiny projection neurons|棘状投射神经元
VIP neurons|VIP 神经元
Vgat1-positive neurons|Vgat1 阳性神经元
Acetylcholine|乙酰胆碱
Dopamine|多巴胺
GABA|γ-氨基丁酸
Glutamate|谷氨酸
Glycine|甘氨酸
Histamine|组胺
Norepinephrine|去甲肾上腺素
Noradrenaline|去甲肾上腺素
Orexin|食欲素
Oxytocin|催产素
Serotonin|5-羟色胺
Glutamate + GABA|谷氨酸与 GABA
GABA + glycine|GABA 与甘氨酸
Unassigned|未归类
Action sequences|动作序列
Binge-like drinking|暴饮样饮酒
Context association|情境联结
Contextual fear|情境恐惧
Delay discounting|延迟折扣
Delayed alternation|延迟交替
Elevated plus maze|高架十字迷宫
Fear conditioning|恐惧条件化
Fear extinction|恐惧消退
Forced swim|强迫游泳
Go/no-go|执行或抑制反应
Locomotion|自主运动
Locomotor sensitization|运动敏化
Mechanical stimulation|机械刺激
Object location|物体位置
Object recognition|物体识别
Odor discrimination|气味辨别
Open field|旷场
Place aversion|位置厌恶
Place conditioning|位置条件化
Place preference|位置偏爱
Place–action learning|位置与动作联结学习
Real-time place preference|实时位置偏爱
Reversal learning|反转学习
Rotarod|转棒
Rule shifting|规则转换
Self-administration|自身给药
Sleep deprivation|睡眠剥夺
Social avoidance|社交回避
Social defeat|社会挫败
Social interaction|社会互动
Social preference|社交偏好
Spatial memory|空间记忆
Sucrose preference|蔗糖偏好
T maze|T 形迷宫
Tail suspension|悬尾
Trace conditioning|痕迹条件化
Water maze|水迷宫
Whisker detection|触须刺激检测
Whisker stimulation|触须刺激
Whisking|触须摆动
Working memory task|工作记忆任务
Y maze|Y 形迷宫
Abstinence|戒断期
Acquisition|习得
After stimulus|刺激后
Before decision|决策前
Consolidation|巩固
During exposure|暴露期间
Extinction|消退
Non-REM sleep|非快速眼动睡眠
Preconditioning|预条件化
REM sleep|快速眼动睡眠
Reinstatement|恢复
Retrieval|提取
Training|训练
Activation|激活
Bidirectional perturbation|双向干预
Blockade|阻断
Inactivation|失活
Inhibition|抑制
Knockdown|敲低
Knockout|敲除
Lesion|损毁
Perturbation|干预
RGSz1 reduction|降低 RGSz1 水平
Silencing|沉默
Stimulation|刺激
Calcium recording|钙信号记录
Input tracing|输入示踪
Optical recording|光学记录
Patch clamp|膜片钳
Projection mapping|投射图谱绘制
Projection tracing|投射示踪
Single-neuron reconstruction|单神经元重建
Female|雌性
Male|雄性
3, 6 and 9 months|3、6 和 9 月龄
Adolescent|青春期
Huntington’s disease|亨廷顿病
Temporal lobe epilepsy|颞叶癫痫
Type 2 diabetes|2 型糖尿病
Bilateral|双侧
Predominantly ipsilateral|以同侧为主
Affective behavior|情绪行为
Affective changes after nerve injury|神经损伤后情绪变化
Affective changes after stress|应激后情绪变化
After chronic alcohol exposure|慢性酒精暴露后
After injury|损伤后
Anxiety-like behavior|焦虑样行为
Anxiety-like behavior and mechanical sensitivity|焦虑样行为与机械敏感性
Anxiolytic-like effect|抗焦虑样效应
Attack biting|攻击性撕咬
Avoidance and withholding|回避与反应抑制
Brown fat thermogenesis|棕色脂肪产热
Chloroquine-evoked scratching|氯喹诱发的抓挠
Chronic stress|慢性应激
Communication dimensionality during ripples|涟漪波期间的信息交流维度
Control mice|对照小鼠
Currents in projection neurons after ethanol exposure|乙醇暴露后投射神经元的电流
Ethanol intake|乙醇摄入
Ex vivo|离体
Exposed mice only|仅限暴露组小鼠
Fear-induced analgesia|恐惧诱导的镇痛
Feeding|摄食
Healthy mice|健康小鼠
Histamine-evoked scratching|组胺诱发的抓挠
Incisional pain|切口痛
Increased neurogenesis|神经发生增加
Inflammatory pain|炎症性疼痛
Layer 2/3|第 2/3 层
Layer V excitation after stress|应激后第 5 层兴奋
Mechanical hypersensitivity|机械刺激超敏
Medial layer V pyramidal firing|内侧第 5 层锥体细胞放电
Neuropathic hypersensitivity|神经病理性高敏
Nociception|伤害性感受
Pain behavior in the inflammatory model|炎症模型中的疼痛行为
Pain threshold in naive mice|未经处理小鼠的痛阈
Projection-cell calcium response|投射细胞钙响应
Remote memory|远期记忆
Repetitive behavior after stress|应激后的重复行为
Repetitive behavior without prior stress|无先前应激时的重复行为
Second-phase formalin pain|福尔马林诱发的第二阶段疼痛
Separate LP-wide cell-type tracing|单独进行的 LP 全区细胞类型示踪
Septal GABA cell firing|隔区 GABA 能细胞放电
Spontaneous scratching in chronic itch|慢性瘙痒中的自发抓挠
Steady anesthesia|稳定麻醉
Sucrose intake|蔗糖摄入
Susceptible mice|易感小鼠
Thermogenesis|产热
Dentate theta peak frequency and gamma power|齿状回 θ 峰值频率和 γ 功率
Threat display|威胁展示
Uninjured mice|未受伤小鼠
Untreated mice|未处理小鼠
Whisking phase tuning|触须摆动相位调谐
White fat lipolysis|白色脂肪脂解
Withdrawal anxiety|戒断期焦虑`);
  // Source IDs and case-sensitive acronyms stay authoritative in both modes.
  // Build the index once per loaded hierarchy. Aliases are search aids only.
  const fold=s=>s.normalize('NFKC').toLowerCase().replace(/[\s,，、·._:：/\\()（）‐‑–—-]+/gu,'');
  const regionCN = r => r?.zh || '';
  const regionName = (r,showCN=both()) => r ? (showCN&&r.zh?r.zh+' · ':'')+r.name : '';
  const index=new WeakMap();
  function bindRegions(original,dictionary){
    const terms=new Map(dictionary.map(entry=>[entry[0],entry]));
    if(terms.size!==original.length || dictionary.length!==terms.size)throw Error('CCF term count mismatch');
    return original.map(source=>{
      const term=terms.get(source.id);
      if(!term||term[1]!==source.acronym||!term[2]||!Array.isArray(term[3]))throw Error('CCF label mismatch for '+source.id);
      const r={...source,zh:term[2]};
      const [abbr,english,chinese,...aliases]=[r.acronym,r.name,r.zh,...term[3]].map(fold);
      index.set(r,{abbr,english,chinese,aliases,name:r.name.normalize('NFKC'),zh:r.zh.normalize('NFKC'),keys:[abbr,english,chinese,...aliases]});
      return r;
    });
  }
  function query(text){
    const raw=text.normalize('NFKC').trim();
    const id=raw.match(/^(?:(?:allen|ccf)?\s*(?:id)?[\s:#：]*)?(\d+)$/i)?.[1];
    return {raw,id,phrase:fold(raw),tokens:raw.split(/[\s,，·]+/u).map(fold).filter(Boolean)};
  }
  function rank(r,{raw,id,phrase,tokens}){
    if(raw===r.acronym||id===String(r.id))return 0;
    if(!phrase)return raw?9:8;
    const {abbr,english,chinese,aliases,name,zh,keys}=index.get(r);
    if(raw===name||raw===zh)return 0;
    if(phrase===abbr||english===phrase||chinese===phrase)return 1;
    if(aliases.includes(phrase))return 2;
    if(abbr.startsWith(phrase))return 3;
    if(chinese.startsWith(phrase)||english.startsWith(phrase))return 4;
    if(keys.some(s=>s.includes(phrase)))return 5;
    return tokens.length>1&&tokens.every(token=>keys.some(s=>s.includes(token))||token===String(r.id))?6:9;
  }
  const regionHit=(r,text)=>rank(r,query(text));
  function regionMatches(regions,text,limit=40){
    const q=query(text),groups=Array.from({length:9},()=>[]);
    for(const r of regions){
      const score=rank(r,q);
      if(score<9)groups[score].push(r);
    }
    return groups.flat().slice(0,limit);
  }
  entries(words,`Region|脑区
Region group|脑区分组
Year|年份
Species|物种
Method|方法
Main text|正文
Supplements|补充材料
Filters|筛选
All|全部
Function|功能
Cell term|细胞术语
Paradigm|行为范式
Phase|实验阶段
Manipulation|干预方式
Outcome|结果
Evidence type|证据类型
Population|细胞群
Transmitter|神经递质
Molecular marker|分子标记
Genetic driver|遗传驱动
Projection target|投射靶区
Measure|统计维度
Order|排序
CCF term|CCF 脑区
Most indexed|收录最多
Least indexed|收录最少
Anatomy|解剖
Anatomical projection|解剖投射
Functional association|功能关联
Causal manipulation|因果干预
Allen tracing|Allen 示踪
Pending|待核验
Targeted review|期刊正文已核验
Author manuscript reviewed|作者手稿已核验
Awaiting evidence|待补证
PMC not yet open|PMC 尚未开放
Partial review|部分核验
Reviewed|已核验
Formal catalogue|正式收录
Saved|已收藏
Search|搜索
Clear all|全部清除
Explore|探索方式
Inputs and outputs|输入与输出
Upstream|上游
Downstream|下游
Two-step pathways|两步路径
Common inputs|共同输入
Common outputs|共同输出
Compare with|对比脑区
Destination|终点
All destinations|全部终点
Min. volume (mm³)|最小体积 (mm³)
Any positive|所有正值
Single injection structure|仅单一注射脑区
Export JSON|导出 JSON
Inputs|输入
Outputs|输出
Two-step walks|两步路径
Region pairs|脑区对
Supporting literature|相关文献
View all in Literature|查看全部文献
Explore connections|探索连接
Connectivity|连接概况
Inspect Allen tracing|查看 Allen 示踪
Cell terms|细胞术语
Mapped observations|已关联的实验观察
Inspect in Circuits|在环路中查看
Cell populations|细胞群
Behavioral domains|行为领域
Explore circuits|探索环路
Mouse region terms|小鼠脑区
Function terms|功能术语
Paradigms|行为范式
Cell-specific evidence|细胞类型相关证据
Find in ABC|检索 ABC
Targeted text reviews|正文定向核验
Supplement reviews|补充材料已核验
Method categories|方法类别
Directed pairs|有向脑区对
Evidence coverage|证据覆盖
Publication timeline|发表时间线
Methods in this selection|当前筛选中的研究方法
Projections without linked functional evidence|尚未关联功能证据的投射
Pairs reported in multiple papers|多篇论文报道的脑区对
Opposing outcome labels|结果方向相反的标签
Reported null outcomes|文献报告的阴性结果
Evidence network|证据网络
Open interactive network|打开交互网络
3D anatomy|三维解剖
Coronal|冠状面
Sagittal|矢状面
Horizontal|水平面
Reset view|重置视图
Zoom|缩放
Shell opacity|外壳不透明度
Center on selection|居中显示选区
Left hemisphere|左半球
Right hemisphere|右半球
Both hemispheres|双侧半球
Atlas matches|图谱关联
Mapped evidence|关联证据
Review coverage|核验概况
Atlas circuit and English finding|图谱中的环路与英文结论
Atlas circuit and original finding|图谱中的环路与原始结论
Full-text result and legend checked|已核对正文结果与图注
Atlas summary · unverified extraction|图谱摘要提取，尚未核验
Sources and methods|来源与方法
Data sources and interpretation|数据来源与解读
Methods, data rights and external resources|方法、数据使用条款与外部资源
Methods and sources|方法与来源
Stimulus|刺激
Choice|选择
Feedback|反馈
Significant|显著
Not significant|不显著
Not reported|未报告
Variable|变量
Reported decoding|解码结果
Subclass|细胞亚类
Transmitter (clusters)|递质（簇数）
Clusters|细胞簇
Terms|分类术语
Gene IDs|基因编号
Use terms|使用条款
Regional data|区域数据
Quick guide|使用指南
No matching records in this snapshot.|当前快照没有匹配记录。
No linked formal publications in this selection. Coverage is incomplete.|当前筛选中尚未关联正式文献。数据覆盖仍不完整。
No indexed matches.|未找到匹配的索引记录。
No linked experiment summaries for these filters. Publication matches may still be available.|当前条件尚未关联实验摘要。下方可能仍有匹配的论文。
No indexed pairs match this criterion.|没有符合此条件的已索引脑区对。`);
  const species=new Map();
  entries(species,`Mouse|小鼠
Rat|大鼠
Human|人
Macaque|猕猴
Fruit fly|果蝇
Nematode|线虫
Zebrafish|斑马鱼
Nonhuman primate|非人灵长类
Monkey|猴
Marmoset|狨猴
Common marmoset|普通狨猴
Squirrel monkey|松鼠猴
Vervet monkey|绿猴
Capuchin monkey|卷尾猴
Chimpanzee|黑猩猩
New World monkeys|新世界猴
Cat|猫
Dog|犬
Rodent|啮齿动物
Rodents|啮齿动物
Guinea pig|豚鼠
Rabbit|兔
Syrian hamster|叙利亚仓鼠
Hamster|仓鼠
Golden hamster|金黄仓鼠
Siberian hamster|西伯利亚仓鼠
Prairie vole|草原田鼠
Mandarin vole|棕色田鼠
Gerbil|沙鼠
Mongolian gerbil|长爪沙鼠
California mouse|加州鼠
Naked mole-rat|裸鼹鼠
Singing mouse|歌鼠
Ferret|雪貂
Tree shrew|树鼩
Chinese tree shrew|中缅树鼩
Chinchilla|毛丝鼠
Cricket|蟋蟀
Locust|蝗虫
Migratory locust|飞蝗
Desert locust|沙漠蝗虫
Mosquito|蚊
Honey bee|蜜蜂
Bumblebee|熊蜂
Butterfly|蝶类
Monarch butterfly|黑脉金斑蝶
Cockroach|蜚蠊
American cockroach|美洲大蠊
German cockroach|德国小蠊
Praying mantis|螳螂
Dragonfly|蜻蜓
Housefly|家蝇
Hawk moth|天蛾
Frogs and toads|无尾两栖类
Clawed frog|爪蟾
African clawed frog|非洲爪蟾
Western clawed frog|热带爪蟾
American bullfrog|牛蛙
Salamander|有尾两栖类
Turtle|龟
Goldfish|金鱼
Lamprey|七鳃鳗
Sea lamprey|海七鳃鳗
Electric fish|电鱼
Weakly electric fish|弱电鱼
Zebra finch|斑胸草雀
Pigeon|鸽
Chicken|鸡
Songbird|鸣禽
Bengalese finch|白腰文鸟
Barn owl|仓鸮
Bird|鸟类
Carrion crow|小嘴乌鸦
Pig|猪
Sheep|绵羊
Bat|蝙蝠
Crab|蟹
Crayfish|螯虾
Sea hare|海兔
Sea squirt|海鞘
Scorpion|蝎
Hydra|水螅
Snail|蜗牛
Medicinal leech|医蛭
Drosophila spp.|果蝇属
Marine ragworm|海生沙蚕
Jonah crab|约拿蟹
Red flour beetle|赤拟谷盗
Little skate|小鳐
Desert ant|沙漠蚁
Crocodilians|鳄目
American alligator|美洲短吻鳄
Senegal bichir|塞内加尔多鳍鱼
American locust|美洲蝗
Clonal raider ant|克隆掠夺蚁
African turquoise killifish|非洲绿松石鳉
Rice root-knot nematode|水稻根结线虫
Stick insect|竹节虫
Marine medaka|海水青鳉
Thirteen-lined ground squirrel|十三纹地松鼠
Cope's gray treefrog|科普灰树蛙
European grapevine moth|欧洲葡萄花翅小卷蛾
Great pond snail|大椎实螺
Hydrozoan jellyfish|水螅水母
Brown ghost knifefish|褐色幽灵刀鱼
Bostrychus sinensis|中华乌塘鳢
American lobster|美洲螯龙虾
Annelid|环节动物
Agouti|刺豚鼠
Mexican tetra|墨西哥脂鲤
Fall webworm|美国白蛾
Red-eared slider|红耳龟
Red palm weevil|红棕象甲
House crow|家鸦
Pond slider|彩龟
Western rat snake|西部鼠蛇
Bush-cricket|螽斯
Halictid bees|隧蜂
Tephritidae|实蝇科
Striped ambrosia beetle|条纹小蠹
Japanese carpenter ant|日本弓背蚁
Garden warbler|庭园林莺
Túngara frog|通加拉蛙
Degu|八齿鼠
Land snail|陆生蜗牛
Sea spider|海蜘蛛
Oriental armyworm|黏虫
Red-rumped agouti|红臀刺豚鼠
Northern leopard frog|北美豹蛙
Sea angel|海天使
American paddlefish|匙吻鲟
Lymnaea|椎实螺属
Cotton bollworm|棉铃虫
Hoverfly|食蚜蝇
Oriental tobacco budworm|烟青虫
Fat-tailed dunnart|肥尾袋鼩
Longfin inshore squid|长鳍近岸鱿
Lucerne weevil|苜蓿象甲
Eurasian blackcap|黑顶林莺`);
  const lookup = en => words.get(en) || (typeof en==='string' && species.get(en.split(' (')[0]));
  const t = en => both() && lookup(en) || en;
  const pair = en => t(en)===en ? en : t(en)+' · '+en;
  // Escape both fields, including original labels and catalogue text.
  function bi(en,cn=lookup(en),style='parallel'){
    if(!both()||!cn||cn===en)return escape(en);
    return `<span class="${style}"><span lang="zh-CN">${escape(cn)}</span> <span lang="en">${escape(en)}</span></span>`;
  }
  const note = (en,zh) => bi(en,zh,'parallel note-pair');
  function header() {
    if(!document.querySelector('.nca-nav'))return;
    for(const el of document.querySelectorAll('[data-zh]')){
      if(el.dataset.original==null)el.dataset.original=el.textContent;
      el.innerHTML=bi(el.dataset.original,el.dataset.zh,el.dataset.block?'parallel note-pair':'parallel');
    }
    const toggle=document.querySelector('.language');
    if(toggle){
      toggle.setAttribute('aria-label',choose('Language','语言 / Language'));
      toggle.querySelector('[data-lang=both]').setAttribute('aria-label','中文和英文 / Chinese and English');
    }
  }
  window.AtlasUI=Object.freeze({both,choose,t,pair,bi,note,regionName,regionCN,regionHit,bindRegions,regionMatches});
  if(typeof document!=='undefined'&&document.addEventListener&&document.querySelector){
    if (document.readyState==='loading' || !document.querySelector('.nca-nav')) {
      document.addEventListener('DOMContentLoaded',header,{once:true});
    } else header();
    window.addEventListener('atlas-language',header);
  }
})();
