/* Independent, read-only reference lookups. Never alter publication verification. */
(() => {
  "use strict";
  const {choose,bi,note,pair}=window.AtlasUI;
  const html = input => String(input).replace(/[&<>"']/g, c => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[c]);
  const count = n => n.toLocaleString("en-US");
  const link = (url, label) => '<a href="' + html(url) +
    '" target="_blank" rel="noopener noreferrer">' + bi(label) + '</a>';
  const iblTable = "https://github.com/int-brain-lab/paper-brain-wide-map/blob/b0c6406e26130f3e938d3f80de88d17a62c2db5e/brainwidemap/meta/region_info.csv";
  const metadata = "https://allen-brain-cell-atlas.s3.us-west-2.amazonaws.com/metadata/";
  const taxonomy = metadata + "WMB-taxonomy/20231215/views/";
  const transmitter = {
    Glut: "Glutamate", GABA: "GABA", Dopa: "Dopamine", "Glut-GABA": "Glutamate + GABA",
    Chol: "Acetylcholine", Hist: "Histamine", "GABA-Glyc": "GABA + glycine",
    Sero: "Serotonin", Nora: "Noradrenaline", Unassigned: "Unassigned"
  };

  let ibl, abc, pending;
  async function fetchReference(name) {
    const response = await fetch("./atlas/" + name + ".json");
    if (!response.ok) throw new Error(name + " reference unavailable");
    return response.json();
  }
  async function load() {
    if (!pending) {
      pending = Promise.allSettled([
        ibl ? ibl : fetchReference("ibl").then(data => { ibl = data; }),
        abc ? abc : fetchReference("abc").then(data => { abc = data; })
      ]).then(() => { if (!ibl || !abc) pending = null; });
    }
    return pending;
  }

  function brain(acronym) {
    const title = '<h3>'+bi('IBL Brain-Wide Map','IBL 全脑活动图谱')+'</h3>';
    if (!ibl) return title + '<p>'+note('Recording data could not be loaded.','无法载入记录数据。')+'</p>';
    const item = Object.hasOwn(ibl, acronym) ? ibl[acronym] : null;
    const cite = "<p><small>" + choose('Adapted from ','改编自 ') +
      link("https://doi.org/10.1038/s41586-025-09235-0", "International Brain Laboratory et al. (2025)") +
      " · " + link(iblTable, item ? choose('Regional data, row ','区域数据，行号 ') + item.row : "Regional data") +
      " · " + link("https://creativecommons.org/licenses/by/4.0/", "CC BY 4.0") + "</small></p>";
    if (!item) return title + '<p>'+note(
      `No exact match for ${acronym} among the ${Object.keys(ibl).length} sampled Beryl regions. Parent regions are not pooled.`,
      `在已采样的 ${Object.keys(ibl).length} 个 Beryl 脑区中，未精确匹配 ${acronym}。未向上级脑区汇总。`)+'</p>'+cite;
    const status = value => value === null ? "Not reported" :
      value ? "Significant" : "Not significant";
    const rows = [["Stimulus",item.stimulus],["Choice",item.choice],["Feedback",item.feedback]]
      .map(([k, v]) => "<tr><th scope=\"row\">" + bi(k) + "</th><td>" + bi(status(v)) + "</td></tr>").join("");
    return title + '<p>'+note(
      `Mouse decision task · ${count(item.recordings)} probe insertion${item.recordings===1?'':'s'} · ${count(item.good)} of ${count(item.neurons)} units passed quality checks.`,
      `小鼠决策任务，探针插入 ${count(item.recordings)} 次。在 ${count(item.neurons)} 个记录单元中，${count(item.good)} 个通过质控。`)+'</p>'+
      `<table aria-label="${choose('IBL task decoding','IBL 任务解码')}"><thead><tr><th>${bi('Variable')}</th><th>${bi('Reported decoding')}</th></tr></thead><tbody>${rows}</tbody></table>`+
      '<p><small>'+note('Sampling varies by region. Decoding measures association. A nonsignificant result cannot establish absence of a response.','各区采样量不同。解码衡量相关性，结果不显著无法证明没有反应。')+'</small></p>'+cite;
  }

  function cells(query = "") {
    const title = '<h3>'+bi('Allen Brain Cell Atlas','Allen 脑细胞图谱')+'</h3>';
    if (!abc) return title + '<p>'+note('Cell taxonomy could not be loaded.','无法载入细胞分类。')+'</p>';
    const tokens = String(query || "").trim().toLowerCase().split(/\s+/).filter(Boolean);
    const grouped = new Map();
    let total = 0;
    for (const x of abc) {
      const tags = Object.keys(x.transmitter);
      const search = [x.class, x.name, x.id, ...Object.values(x.genes),
        ...tags, ...tags.map(k => pair(transmitter[k]||k))].join(" ").toLowerCase();
      if (!tokens.every(s => search.includes(s))) continue;
      if (!grouped.has(x.class)) grouped.set(x.class, []);
      grouped.get(x.class).push(x);
      total++;
    }
    const citation = "<p><small>" +
      link("https://portal.brain-map.org/atlases-and-data/bkp/abc-atlas", "Allen Institute for Brain Science") +
      " · " + link("https://doi.org/10.1038/s41586-023-06812-z", "Yao et al. (2023)") +
      " · " + link(taxonomy + "cluster_to_cluster_annotation_membership_pivoted.csv", "Clusters") +
      " · " + link(taxonomy + "cluster_annotation_term_with_counts.csv", "Terms") +
      " · " + link(metadata + "WMB-10X/20241115/gene.csv", "Gene IDs") +
      " · " + link("https://alleninstitute.org/terms-of-use/", "Use terms") + "</small></p>";
    const groups = [...grouped].map(([name, items]) => {
      const rows = items.map(x => {
        const tx = Object.entries(x.transmitter)
          .map(([k, n]) => bi(transmitter[k] || k) + " (" + count(n) + ")").join(", ");
        const symbols = Object.entries(x.genes).map(([symbol, id]) =>
          link("https://www.ensembl.org/Mus_musculus/Gene/Summary?g=" + encodeURIComponent(id),symbol));
        return "<tr><td>" + html(x.name) + (symbols.length ? "<br><small>" +
          symbols.join(" · ") + "</small>" : "") + "</td><td>" + tx + "</td></tr>";
      }).join("");
      return "<details" + (total <= 12 || grouped.size === 1 ? " open" : "") + "><summary>" +
        html(name) + " · " + count(items.length) + "</summary>" +
        `<table><thead><tr><th>${bi('Subclass')}</th><th>${bi('Transmitter (clusters)')}</th></tr></thead>` +
        "<tbody>" + rows + "</tbody></table></details>";
    }).join("");
    const clusters=count(abc.reduce((n,x)=>n+x.clusters,0));
    return title + '<p>'+note(`${count(total)} of ${count(abc.length)} mouse subclasses · ${clusters} reference clusters`,
      `匹配 ${count(total)} 个小鼠细胞亚类，共 ${count(abc.length)} 个亚类、${clusters} 个参考簇。`)+'</p><p><small>'+
      note('Counts refer to taxonomic clusters. Gene links match subclass labels. Neither expression levels nor projection targets are inferred.','计数单位是分类簇。基因链接按亚类标签匹配，无法据此推断表达量或投射靶区。')+
      '</small></p>'+citation+(groups||'<p>'+note('No taxonomy labels match this search.','没有匹配的分类标签。')+'</p>');
  }
  window.References = Object.freeze({load, brain, cells});
})();
