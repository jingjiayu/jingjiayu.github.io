// User-defined region taxonomy. Classification uses anatomical descriptions, not typical functions.
window.REGION_TAXONOMY = ["Prefrontal cortex (PFC)", "Other cerebral cortex", "Hippocampal formation", "Entorhinal & parahippocampal regions", "Amygdala", "Basal ganglia / striatum", "Septal / basal forebrain", "Thalamus", "Hypothalamus", "Epithalamus", "Midbrain", "Pons / hindbrain", "Mammillary complex", "Cerebellum", "Spinal cord", "Olfactory system", "Other / distributed networks", "Peripheral nervous system"];
window.classifyRegions = p => {
 if(p.regionSystems) return p.regionSystems.filter(x=>window.REGION_TAXONOMY.includes(x));
 const text=[...(p.regions||[]),p.title,p.circuit].join(" ");
 if(/C\.? elegans|Caenorhabditis|Drosophila|Aedes|locust|insect|果蝇|线虫|蚊|蝗虫|蘑菇体/i.test(text)) return ["Other / distributed networks"];
 const rules=[
  ["Peripheral nervous system", /vagal|nodose|dorsal root gangli|sympathetic|parasympathetic|enteric|peripheral nerve|迷走|结状神经节|背根神经节|交感|副交感|肠神经/i],
  ["Prefrontal cortex (PFC)", /prefrontal|prelimbic|infralimbic|orbitofrontal|anterior cingulate|\b(?:mPFC|PFC|PrL|PL|IL|ACC|OFC)\b|前额叶|前边缘|下边缘|前扣带|眶额/i],
  ["Other cerebral cortex", /motor cortex|somatosensory|visual cortex|auditory cortex|retrosplenial|parietal cortex|insul|barrel cortex|\b(?:ALM|M1|M2|S1|S2|V1|V2|V2M|A1|RSC|RSP|PPC)\b|运动皮层|感觉皮层|视觉皮层|听觉皮层|压后|顶叶|岛叶|桶状|人皮层/i],
  ["Hippocampal formation", /hippocamp|dentate|(?<!pre)(?<!para)subicul|\b(?:DG|CA1|CA2|CA3|dSub|vSub)\b|海马|齿状回|(?<!前)(?<!旁)下托/i],
  ["Entorhinal & parahippocampal regions", /entorhinal|presubicul|parasubicul|postrhinal|perirhinal|\b(?:MEC|LEC|PrS|PaS|ENT)\b|内嗅|前下托|旁下托|嗅周|嗅后/i],
  ["Amygdala", /amygdal|\b(?:BLA|CeA|LA|MeA)\b|杏仁/i],
  ["Basal ganglia / striatum", /basal ganglia|striat|accumbens|globus pallid|subthalamic|substantia nigra pars reticulata|\b(?:DMS|DLS|NAc|GPe|GPi|EP|STN|SNr)\b|纹状体|伏隔|苍白球|丘脑底|黑质网状/i],
  ["Septal / basal forebrain", /medial sept|diagonal band|basal forebrain|nucleus basalis|substantia innominata|\b(?:MS|DBB|NBM|SI)\b|内侧隔|隔区|基底前脑|斜角带|无名质/i],
  ["Thalamus", /(?<!hypo)(?<!epi)(?<!sub)thalam|reuniens|\b(?:AD|AV|AM|MD|RE|NR|PVT|LGN|MGN|PO|VPL|VPM|ATN)\b|(?<!下)(?<!上)(?<!底)丘脑|联合核/i],
  ["Hypothalamus", /hypothalam|supramammill|\b(?:LH|VMH|DMH|ARC|PVN|PVH|POA|SCN|SuM)\b|下丘脑|乳头体上|视前/i],
  ["Epithalamus", /epithalam|habenul|\b(?:LHb|MHb)\b|缰核|上丘脑/i],
  ["Midbrain", /midbrain|ventral tegmental|substantia nigra pars compacta|periaqueductal|superior collicul|inferior collicul|midbrain reticular|red nucleus|magnocellular RN|\b(?:VTA|SNc|PAG|SC|IC|MRN)\b|红核|中脑|腹侧被盖|导水管|上丘|下丘|黑质致密/i],
  ["Pons / hindbrain", /brainstem|hindbrain|locus coeruleus|raphe|parabrachial|solitary tract|reticular formation|tegmental nucleus|\b(?:LC|DRN|PBN|NTS|DMV|RPa|VTg|DTg|RtTg)\b|脑干|脑桥|后脑|蓝斑|中缝|臂旁|孤束|网状|被盖核/i],
  ["Mammillary complex", /mammill|\b(?:MM|LM|SuM)\b|乳头体/i],
  ["Cerebellum", /cerebell|Purkinje|fastigial|interposed|dentate nucle|小脑|浦肯野/i],
  ["Spinal cord", /spinal cord|dorsal horn|ventral horn|脊髓|背角|腹角/i],
  ["Olfactory system", /olfactory bulb|anterior olfactory|piriform|\b(?:OB|AON)\b|嗅球|嗅前|梨状/i],
  ["Other / distributed networks", /claustr|zona incerta|bed nucleus|\b(?:ZI|BNST)\b|屏状|未定带|终纹|蘑菇体|central complex|mushroom body|retina|视网膜/i]
 ];
 const result=rules.filter(([,rx])=>rx.test(text)).map(([name])=>name);
 if(!result.length) result.push(/cortex|cortical|皮层/i.test(text)?"Other cerebral cortex":"Other / distributed networks");
 return result;
};
