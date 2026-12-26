/* One visible instruction with two expandable notes per module. */
(() => {
  'use strict';
  const {bi,note}=window.AtlasUI;
  const pages={
    atlas:[
      ['Tap to select. Drag a slice to move the crosshair.','点按选区，拖动切片同步定位。'],
      ['Find a structure by Chinese or English name, acronym or Allen ID. Drag the model to rotate and pinch to zoom.','输入中英文名称、缩写或 Allen ID 检索。拖动模型旋转，双指捏合缩放。'],
      ['Choose a plane to locate it in 3D. Use + or − to move 50 µm. Coordinates start at the CCF grid origin.','点切面名查看三维位置，用 + 或 − 逐层移动 50 µm。坐标以 CCF 网格原点为准。']
    ],
    circuits:[
      ['Select a line for evidence or a neighboring node to change the focus.','点连线查看证据，点相邻节点切换中心脑区。'],
      ['Inputs appear on the left and outputs on the right. Use Explore to compare two regions or follow a two-step path.','左侧是输入，右侧是输出。在「探索方式」中比较两个脑区，或查看两步路径。'],
      ['Toggle evidence layers separately. Dashed lines show Allen tracing. Select a PMID to check the source. Export JSON includes all matching pairs.','分别勾选证据图层。虚线表示 Allen 示踪。点 PMID 核对出处。导出的 JSON 包含全部匹配脑区对。']
    ],
    functions:[
      ['Choose a behavior, then narrow the results by task or phase.','选择行为类别，再按实验范式或阶段缩小范围。'],
      ['Use the outcome and evidence filters to find specific observations. Expand a row for the intervention and source.','用结果和证据类型定位实验观察，展开条目查看干预方式与出处。'],
      ['Select a region to open Atlas. A paper may mention a behavior without a mapped experiment.','点脑区进入图谱。文献提到了某种行为，也可能尚未关联具体实验。']
    ],
    cells:[
      ['Choose a cell population or marker, then select a projection target.','选择细胞群或分子标记，再指定投射靶区。'],
      ['Expand cell-specific evidence to see the reported projection. Tags in one paper can describe different cells.','展开细胞类型相关证据查看投射。同一论文中的标签可能涉及不同细胞。'],
      ['Search the separate Allen Brain Cell Atlas (ABC) below by gene, subclass or transmitter. Gene links identify labels only.','在下方独立的 Allen 脑细胞图谱（ABC）中按基因、亚类或递质检索。基因链接仅用于核对标识符。']
    ],
    insights:[
      ['Choose a measure and select a colored cell to open its papers.','选择统计维度，点热图中的色块查看对应文献。'],
      ['Select a year to filter the page or sort by Least indexed to see low-count terms. A zero means no indexed match here.','点年份筛选整页，或按「收录最少」排序。零只表示当前索引中没有匹配记录。'],
      ['Open a region pair to compare sources, interventions and endpoints. Multiple PMIDs alone cannot establish replication.','点脑区对比较出处、干预和测量指标。多篇文献涉及同一脑区对，并不能确立独立重复验证。']
    ]
  };
  window.AtlasGuide=(view,open)=>{
    const [lead,first,second]=pages[view];
    return `<details class="atlas-guide"${open?' open':''}>
      <summary><span class="guide-label"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8.4"/><path d="M7.4 7.3a2.6 2.6 0 1 1 4.2 2C10.4 10.1 10 10.6 10 11.5M10 14h.01"/></svg>${bi('Quick guide')}<i aria-hidden="true"></i></span>${note(...lead)}</summary>
      <div class="guide-more"><ul><li>${note(...first)}</li><li>${note(...second)}</li></ul></div>
    </details>`;
  };
})();
