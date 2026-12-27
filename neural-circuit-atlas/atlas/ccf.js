/* Allen Common Coordinate Framework, 2017 annotation at 50 µm.
   Terms, provenance, display conventions and regeneration in CCF.md. */
(() => {
  'use strict';
  const {choose,t,bi,pair,regionName,regionMatches}=window.AtlasUI;
  let rememberSelection,activePlane=0,showPlane=true,expanded=false;
  let cachedRegion;
  const dims = [264, 160, 228], stride = [1, 264, 42240], mid = 114;
  const sections = [
    {title: 'Coronal', axis: 0, x: 2, y: 1, edges: 'LRDV'},
    {title: 'Sagittal', axis: 2, x: 0, y: 1, edges: 'APDV'},
    {title: 'Horizontal', axis: 1, x: 2, y: 0, edges: 'LRAP'}
  ];
  const camera = {yaw: -0.28, pitch: 0.38, scale: 1, alpha: .51, side: 'both'};
  const defaults = {...camera};
  const initialSlice = [132, 80, 143];
  let volumeTask, cachedShell, cachedSide, dispose, focus;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const mm = n => (n * .05).toFixed(2);
  const pointAt = index => [index % 264, Math.floor(index / 264) % 160, Math.floor(index / 42240)];
  const visible = (z, side) => side === 'both' || (side === 'left' ? z < mid : z > mid);
  const read = async () => {
    const response = await (window.takeAtlasResponse?.('atlas/ccf.bin') || fetch('./atlas/ccf.bin'));
    if (!response.ok) throw Error('Annotation unavailable');
    const body = await response.arrayBuffer();
    const data = new Uint8Array(body);
    const raw = data[0] === 31 && data[1] === 139
      ? await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
      : body;
    if (raw.byteLength !== 2 * 228 * 42240) throw Error('Invalid CCF dimensions');
    return new Uint16Array(raw);
  };
  const load = () => volumeTask ||= read().catch(err => {volumeTask = null; throw err;});

  function subtree(regions, start) {
    const selected = new Uint8Array(regions.length + 1);
    const ids = new Set([regions[start-1].id]);
    regions.forEach((r,i) => {
      if (ids.has(r.parent) || ids.has(r.id)) {
        selected[i+1] = 1;
        ids.add(r.id);
      }
    });
    return selected;
  }

  // Keep every six-neighborhood surface voxel. Estimate normals on a wider
  // stencil to soften the voxel staircase without shifting the boundaries.
  function surface(volume, include, side) {
    const mask = new Uint8Array(volume.length);
    let minZ = side === 'right' ? mid + 1 : 0;
    let maxZ = side === 'left' ? mid - 1 : 227;
    let count = 0, center = [0,0,0], n = 0;
    for (let z=minZ; z<=maxZ; z++) {
      let i=z*42240;
      for (let y=0; y<160; y++) {
        for (let x=0; x<264; x++,i++) {
          if (include ? include[volume[i]] : volume[i]) {
            mask[i] = 1;
            count++;
            if (include && (side !== 'both' || z > mid)) {
              center[0]+=x; center[1]+=y; center[2]+=z; n++;
            }
          }
        }
      }
    }
    center = n ? center.map(v=>v/n) : [132,80,114];
    let best = Infinity, nearest = null, size = 0;
    const samples = [];
    for (let z=-3;z<=3;z++) for (let y=-3;y<=3;y++) for (let x=-3;x<=3;x++) {
      const dist=x*x+y*y+z*z;
      if (dist>0 && dist<=12) samples.push([x,y,z,x+264*y+42240*z,Math.exp(-dist/10)]);
    }
    let indices = new Uint32Array(Math.min(count,210000));
    for (let z=minZ;z<=maxZ;z++) {
      let i=z*42240;
      for (let y=0;y<160;y++) for (let x=0;x<264;x++,i++) {
        if (!mask[i]) continue;
        if (include && (!n || side!=='both' || z>mid)) {
          const gap = (center[0]-x)**2 + (center[1]-y)**2 + (center[2]-z)**2;
          if (gap < best) { best=gap; nearest=[x,y,z]; }
        }
        if (x && x<263 && y && y<159 && mask[i-1] && mask[i+1] && mask[i-264] &&
            mask[i+264] && mask[i-42240] && mask[i+42240]) continue;
        if (size===indices.length) {
          const more = new Uint32Array(size * 2);
          more.set(indices);
          indices = more;
        }
        indices[size++] = i;
      }
    }
    const xyz = new Float32Array(size * 6);
    for (let n=0; n<size; n++) {
      const i=indices[n], x=i%264, y=Math.floor(i/264)%160, z=Math.floor(i/42240);
      let u=0, v=0, w=0;
      for (let k=0; k<samples.length; k++) {
        const s=samples[k];
        if (x+s[0]>=0 && x+s[0]<264 && y+s[1]>=0 && y+s[1]<160 && mask[i+s[3]]) {
          u-=s[0]*s[4]; v-=s[1]*s[4]; w-=s[2]*s[4];
        }
      }
      const len = Math.sqrt(u*u+v*v+w*w) || 1, j=n*6;
      xyz[j]=x-132; xyz[j+1]=y-80; xyz[j+2]=z-114;
      xyz[j+3]=u/len; xyz[j+4]=v/len; xyz[j+5]=w/len;
    }
    return {count, xyz, nearest, indices: indices.subarray(0,size)};
  }

  function axes({pitch,yaw}) {
    const c=Math.cos(yaw),s=Math.sin(yaw),a=Math.cos(pitch),b=Math.sin(pitch);
    return [[c,0,s],[-s*b,a,c*b],[-s*a,-b,c*a]];
  }

  // Orthographic point renderer with independent depth buffers for the
  // selected region and context shell. Keeps working without a WebGL device.
  function project(cloud, basis, k, w, h, palette, volume, emphasis, tx=0, ty=0, buffer=null) {
    const recycle = buffer && buffer.depth.length===w*h;
    const depth = recycle ? buffer.depth : new Float32Array(w*h);
    const picks = recycle ? buffer.picks : new Int32Array(w*h);
    const pixels = recycle ? buffer.pixels : new Uint8ClampedArray(w*h*4);
    depth.fill(-1000);
    picks.fill(-1);
    if (recycle) pixels.fill(0);
    const [u,v,d]=basis, p=cloud.xyz;
    const l0 = -.35*u[0]-.61*v[0]+.70*d[0];
    const l1 = -.35*u[1]-.61*v[1]+.70*d[1];
    const l2 = -.35*u[2]-.61*v[2]+.70*d[2];
    const r=Math.max(.82,k*.79);
    for (let j=0,n=0;j<p.length;j+=6,n++) {
      const x=p[j],y=p[j+1],z=p[j+2];
      const cx=w*.5+tx+(x*u[0]+z*u[2])*k, cy=h*.5+ty+(x*v[0]+y*v[1]+z*v[2])*k;
      if (cx< -r || cx>=w+r || cy< -r || cy>=h+r) continue;
      const distance=x*d[0]+y*d[1]+z*d[2];
      const nx=p[j+3],ny=p[j+4],nz=p[j+5];
      const lit=Math.max(0,nx*l0+ny*l1+nz*l2);
      const face=Math.abs(nx*d[0]+ny*d[1]+nz*d[2]);
      const i=cloud.indices[n], color=emphasis || palette[volume[i]];
      const light=.47+.42*lit+.1*face+.00058*distance;
      const glint=(lit**14)*30;
      const red=color[0]*light+glint, green=color[1]*light+glint, blue=color[2]*light+glint;
      const x0=Math.max(0,Math.ceil(cx-r)), x1=Math.min(w-1,Math.floor(cx+r));
      const y0=Math.max(0,Math.ceil(cy-r)), y1=Math.min(h-1,Math.floor(cy+r));
      for (let py=y0;py<=y1;py++) for (let at=py*w+x0,end=py*w+x1;at<=end;at++) {
        if (distance < depth[at]) continue;
        depth[at]=distance;
        picks[at]=i;
        pixels[at*4]=red; pixels[at*4+1]=green; pixels[at*4+2]=blue; pixels[at*4+3]=255;
      }
    }
    return {pixels, depth, picks};
  }

  function compose(shell, region, alpha) {
    const {pixels,picks}=shell;
    for (let i=0;i<picks.length;i++) {
      if (region.picks[i]<0) {
        if (picks[i]>=0) {
          pixels[i*4+3]=Math.round(alpha*255);
          if (!alpha) picks[i]=-1;
        }
        continue;
      }
      const amount=region.depth[i]+.02>=shell.depth[i] ? 0 : alpha;
      const offset=i*4;
      for (let c=0;c<3;c++) pixels[offset+c]=Math.round(amount*pixels[offset+c]+(1-amount)*region.pixels[offset+c]);
      pixels[offset+3]=255;
      if (amount<.65) picks[i]=region.picks[i];
    }
    return {pixels,picks};
  }
  // Invert the two projected voxel axes of a cut, sampling its actual label
  // raster at each screen pixel. The model's pick buffers stay untouched.
  function tintSection(out,w,h,p,origin,basis,k,shell,region,alpha) {
    if(!p.im || !alpha)return;
    const {x,y}=p, a=basis[0][x]*k,b=basis[0][y]*k;
    const c=basis[1][x]*k,d=basis[1][y]*k,det=a*d-b*c;
    // Avoid magnifying a single-voxel line when the plane is edge-on.
    if(Math.abs(det)<.035*k*k)return;
    const {width:W,height:H,data}=p.im;
    const [ox,oy,oz]=origin;
    const left=Math.max(0,Math.floor(ox+Math.min(0,a*W)+Math.min(0,b*H)));
    const right=Math.min(w,Math.ceil(ox+Math.max(0,a*W)+Math.max(0,b*H)));
    const top=Math.max(0,Math.floor(oy+Math.min(0,c*W)+Math.min(0,d*H)));
    const bottom=Math.min(h,Math.ceil(oy+Math.max(0,c*W)+Math.max(0,d*H)));
    const dx=d/det,dy=-c/det;
    for(let j=top;j<bottom;j++){
      let u=((left-ox)*d-(j-oy)*b)/det;
      let v=((j-oy)*a-(left-ox)*c)/det;
      for(let i=left,n=j*w+i;i<right;i++,n++,u+=dx,v+=dy){
        if(u<0||v<0||u>=W||v>=H)continue;
        const idx=4*(Math.floor(v)*W+Math.floor(u));
        if(!data[idx+3]||!out[4*n+3])continue;
        const depth=oz+u*basis[2][x]+v*basis[2][y];
        // The selected region in front of the plane occludes it. An overlying
        // translucent shell attenuates the cut by its current opacity.
        if(region.depth[n]>depth+.85)continue;
        const transmittance=shell.depth[n]>depth+.85?1-alpha:1;
        const strength=(data[idx+3]===255 ? .95 : .81)*transmittance*Math.min(1,alpha*4);
        for(let channel=0;channel<3;channel++){
          const at=4*n+channel;
          out[at]+=strength*(data[idx+channel]-out[at]);
        }
      }
    }
  }


  const color = hex => [1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
  const channels = (rgb,mix,weight) => rgb.map((n,i)=>n*(1-weight)+mix[i]*weight);
  const escape = str => String(str).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
  const option = r => '<option value="'+escape(r.acronym)+'">'+escape(r.acronym)+' · '+escape(regionName(r))+(r.voxels?'':choose(' (unmapped)','（未标注）'))+'</option>';

  function template(regions, region) {
    const branch=[];
    let current = region;
    while (current) {
      branch.unshift(current);
      current=regions.find(r=>r.id===current.parent);
    }
    const children = regions.filter(r=>r.parent===region.id);
    return `
      <div class="ccf-tools">
        <div class="ccf-lookup">
          <input type="search" aria-label="${choose('Find an Allen structure','按脑区名称或 Allen 编号检索')}" placeholder="${choose('Region name, acronym or Allen ID','中英文脑区名、缩写或 Allen ID')}" autocomplete="off" role="combobox" aria-autocomplete="list" spellcheck="false" enterkeyhint="search" aria-controls="ccf-matches" aria-expanded="false">
          <div id="ccf-matches" role="listbox" hidden></div>
        </div>

        <label class="ccf-select ccf-hemi"><select class="ccf-side" aria-label="${choose('Hemisphere','半球')}"><option value="both">${pair('Both hemispheres')}</option><option value="left">${pair('Left hemisphere')}</option><option value="right">${pair('Right hemisphere')}</option></select></label>
      </div>
      <div class="ccf-tree" aria-label="${choose('Anatomical hierarchy','解剖层级')}">
        ${branch.map((r,i)=>i===branch.length-1 ? `<strong>${escape(regionName(r))} (${escape(r.acronym)})</strong>` : `<button type="button" data-area="${escape(r.acronym)}" title="${escape(regionName(r))}">${escape(r.acronym)}</button><span>/</span>`).join('')}
        ${children.length?`<label class="ccf-select"><select class="ccf-child" aria-label="${choose('Substructures','下级脑区')}"><option value="">${children.length}${choose(children.length===1?' substructure':' substructures',' 个下级脑区')}</option>${children.map(option).join('')}</select></label>`:''}
      </div>
      <div class="ccf-grid" aria-busy="true" data-plane="${activePlane}">
        <section class="ccf-scene">
          <div class="ccf-caption">
            <b>${bi('3D anatomy')}</b>
            <div class="ccf-actions">
              <button type="button" class="ccf-intersect" aria-pressed="${showPlane}" title="${choose('Show or hide the active slice in 3D','显示或隐藏三维模型中的当前切面')}">
                <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m3 8 9-5 9 5-9 5zM3 12l9 5 9-5M3 16l9 5 9-5"/></svg>${choose('Slice','切面')}
              </button>
              <button type="button" class="ccf-reset">${t('Reset view')}</button>
              <button type="button" class="ccf-expand" aria-label="${choose('Expand viewer','展开全屏视图')}" title="${choose('Expand viewer','展开全屏视图')}">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/></svg>
              </button>
            </div>
          </div>
          <div class="ccf-stage">
            <canvas class="ccf-model" tabindex="0" aria-label="${choose('3D anatomy. Drag or use arrow keys to rotate. Select a point to inspect the exposed region.','三维解剖。拖动或用方向键旋转，点选可见的脑区查看详情。')}"></canvas>
            <svg class="ccf-guide" aria-hidden="true" preserveAspectRatio="none"><polygon/><path/><path class="ccf-near"/></svg>
            <i class="ccf-marker" aria-hidden="true" hidden></i>
            <span class="ccf-loading" role="status">${window.atlasLoader || 'Loading'}</span>
          </div>
          <div class="ccf-readout"></div>
          <div class="ccf-sliders">
            <label>${t('Zoom')} <input type="range" min="60" max="320" value="${Math.round(camera.scale*100)}" class="ccf-zoom"></label>
            <label>${t('Shell opacity')} <input type="range" min="0" max="100" value="${Math.round(camera.alpha*100)}" class="ccf-alpha"></label>
          </div>
        </section>
        <div class="ccf-tabs" role="group" aria-label="${choose('Slice orientation','选择切面')}">
          ${sections.map(({title},i)=>`<button type="button" class="ccf-tab-${i}" aria-pressed="${activePlane===i}">${bi(title)}</button>`).join('')}
        </div>
        ${sections.map(({title,axis,edges},i)=>`<section class="ccf-plane" data-face="${i}" data-active="${activePlane===i}">
          <div class="ccf-caption"><button type="button" class="ccf-pick-plane" aria-pressed="${activePlane===i}" title="${choose('Locate this section in 3D','在三维视图中定位此切面')}">${bi(title)}</button><output></output></div>
          <div class="ccf-map">
            <canvas tabindex="0" width="460" height="252" aria-label="${choose(title+' section. Tap to select. Drag the crosshair or use arrow keys to move and Enter to select.',t(title)+'切片。点按选区，拖动十字线或用方向键定位，按回车选中。')}"></canvas>
            ${[...edges].map((x,j)=>`<span class="ccf-edge-${j}">${x}</span>`).join('')}
          </div>
          <div class="ccf-scrub">
            <button type="button" class="ccf-prev" aria-label="${choose('Previous '+title.toLowerCase()+' slice',t(title)+'上一层')}">−</button>
            <input type="range" aria-label="${choose(title+' position',t(title)+'位置')}" min="0" max="${dims[axis]-1}" value="${initialSlice[axis]}">
            <button type="button" class="ccf-next" aria-label="${choose('Next '+title.toLowerCase()+' slice',t(title)+'下一层')}">+</button>
          </div>
        </section>`).join('')}
        <section class="ccf-position">
          <div class="ccf-caption"><b>CCFv3</b><span>50 µm</span></div>
          <div class="ccf-id"><i></i>${escape(region.acronym)} · ID ${region.id}</div>
          <div class="ccf-volume"></div>
          <div class="ccf-coord"></div>
          <div class="ccf-nav"><button type="button" class="ccf-center">${t('Center on selection')}</button><button type="button" class="ccf-point" hidden></button></div>
        </section>
      </div>
      <dialog class="ccf-dialog ccf-view" aria-label="${choose('Enlarged atlas viewer','图谱放大视图')}">
        <div class="ccf-modal-head"><strong>${escape(region.acronym)} · ${escape(regionName(region))}</strong><button type="button" class="ccf-exit">${choose('Close','关闭')}</button></div>
      </dialog>
      <div class="ccf-source">Allen Institute for Brain Science · <a href="https://atlas.brain-map.org/" target="_blank" rel="noopener">Allen Reference Atlas – Mouse Brain</a> · <a href="https://download.alleninstitute.org/informatics-archive/current-release/mouse_ccf/annotation/ccf_2017/annotation_50.nrrd">${choose('2017 annotation','2017 年标注')}</a> · <a href="https://api.brain-map.org/api/v2/structure_graph_download/1.json" target="_blank" rel="noopener">${choose('Hierarchy','结构层级')}</a> · <a href="https://doi.org/10.1016/j.cell.2020.04.007" target="_blank" rel="noopener">Wang et al., 2020</a> · <a href="https://alleninstitute.org/legal/terms-use/" target="_blank" rel="noopener">${choose('Noncommercial use','非商业使用')}</a></div>
    `;
  }

  function mount(container, {regions, region='MB', onSelect}) {
    if (dispose) dispose();
    const active = regions.find(r=>r.acronym===region);
    if (!active) {
      container.textContent=choose('This term has no matching entry in the Allen structure graph.','Allen 解剖层级中未找到此术语。');
      return ()=>{};
    }
    const include=subtree(regions, regions.indexOf(active)+1);
    const el=document.createElement('div');
    el.className='ccf-view';
    el.innerHTML=template(regions,active);
    container.replaceChildren(el);
    const get=q=>el.querySelector(q);
    const model=get('.ccf-model'), ctx=model.getContext('2d');
    const scene=get('.ccf-stage'), message=get('.ccf-loading');
    const planes=Array.from(el.querySelectorAll('.ccf-plane'),(node,i)=>{
      const canvas=node.querySelector('canvas');
      const source=document.createElement('canvas');
      const section=sections[i];
      source.width=dims[section.x]; source.height=dims[section.y];
      return {...section, source, canvas, node, slider:node.querySelector('input'), out:node.querySelector('output'),
        heading:node.querySelector('.ccf-pick-plane'),tab:get('.ccf-tab-'+i),
        prev:node.querySelector('.ccf-prev'),next:node.querySelector('.ccf-next')};
    });
    const palette=[null,...regions.map(r=>color(r.color))];
    const shellColors=palette.map(rgb=>rgb && channels(rgb,[170,200,234],.79));
    const mainColor=color(active.color);
    const nightPalette=palette.map(rgb=>rgb&&channels(rgb,[120,153,185],.30));
    const dayPalette=palette.map(rgb=>rgb&&channels(rgb,[211,229,248],.34));
    const outlineColor=[33,28,60];
    const emphasis=channels(mainColor,[255,133,92],.12).map(c=>Math.min(255,c*1.14));
    get('.ccf-id i').style.background=active.color;
    const side=get('.ccf-side');
    side.value=camera.side;
    let volume, selection, shell, picks, raf, done=false, dragged, pointer;
    let pos=initialSlice.slice(), overlay, background, highlighted, tinted;
    rememberSelection=()=>{if(volume&&!done)focus={area:region,p:pos.slice()}};
    const sliceAt = p => p[0]+264*p[1]+42240*p[2];
    const readout = get('.ccf-readout');
    const grid=get('.ccf-grid'),guide=get('.ccf-guide'),crossPoint=get('.ccf-point');
    const overlayToggle=get('.ccf-intersect');
    const modal=get('.ccf-dialog'),expand=get('.ccf-expand');
    function enlarge(){
      if(modal.open)return;
      el.style.minHeight=el.offsetHeight+'px';
      modal.append(grid);
      modal.showModal();
      expanded=true;
      get('.ccf-exit').focus({preventScroll:true});
      if(volume){drawPlanes();invalidate()}
    }
    function shrink(){
      expanded=false;
      modal.close();
      el.insertBefore(grid,modal);
      el.style.minHeight='';
      expand.focus({preventScroll:true});
      if(volume){drawPlanes();invalidate()}
    }
    expand.onclick=enlarge;
    get('.ccf-exit').onclick=shrink;
    modal.oncancel=e=>{e.preventDefault();shrink()};
    if(expanded)enlarge();
    function activate(idx,force=false){
      if(activePlane===idx&&!force)return;
      activePlane=idx;
      grid.dataset.plane=String(idx);
      planes.forEach((p,i)=>{
        const yes=String(idx===i);
        p.node.dataset.active=yes;
        p.tab.setAttribute('aria-pressed',yes);
        p.heading.setAttribute('aria-pressed',yes);
      });
    }
    overlayToggle.onclick=()=>{
      showPlane=!showPlane;
      overlayToggle.setAttribute('aria-pressed',String(showPlane));
      overlay?.();
    };
    function describe(index=-1){
      if(!volume)return;
      const hover=index>=0&&volume[index];
      if(!hover&&selection&&!selection.count){
        readout.textContent=choose('No labeled voxels for ','当前视图无已标注体素 · ')+region;
        readout.title=readout.textContent;
        return;
      }
      const r=regions[(hover?volume[index]:volume[sliceAt(pos)])-1];
      const location=hover?choose('Pointer','指向'):choose('Crosshair','十字线');
      const text=r ? r.acronym+' · '+regionName(r) : choose('Outside labeled tissue','当前无标注');
      const full=location+' · '+text;
      if(readout.textContent!==full){readout.textContent=full;readout.title=full}
    }
    crossPoint.onclick=()=>inspect(sliceAt(pos));
    function render() {
      raf=null;
      if (done || !volume || !scene.clientWidth || !scene.clientHeight) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 1.7, 850/scene.clientWidth);
      const w=Math.max(1, Math.floor(scene.clientWidth*ratio)), h=Math.max(1, Math.floor(scene.clientHeight*ratio));
      if (model.width!==w || model.height!==h) {model.width=w;model.height=h;}
      const k=Math.min(w/303,h/231)*camera.scale;
      const basis=axes(camera);
      const offset = (p,axis) => (p[0]-132)*axis[0]+(p[1]-80)*axis[1]+(p[2]-114)*axis[2];
      const zoomOffset = selection.nearest ? -k*Math.max(0,1-1/camera.scale) : 0;
      const tx=zoomOffset && zoomOffset*offset(selection.nearest,basis[0]);
      const ty=zoomOffset && zoomOffset*offset(selection.nearest,basis[1]);
      // Project the exact voxel grid into the model's camera. The guide and
      // marker can move on their own without re-rendering either surface.
      const marker=get('.ccf-marker');
      guide.setAttribute('viewBox',`0 0 ${w} ${h}`);
      const xy=p=>[w*.5+tx+k*offset(p,basis[0]),h*.5+ty+k*offset(p,basis[1])];
      const point=p=>xy(p).map(x=>x.toFixed(2)).join(',');
      background=project(shell,basis,k,w,h,shellColors,volume,null,tx,ty,background);
      highlighted=project(selection,basis,k,w,h,palette,volume,emphasis,tx,ty,highlighted);
      const frame=compose(background,highlighted,camera.alpha);
      picks=frame.picks;
      let lastSection, lastRaster;
      overlay = () => {
        const p=planes[activePlane];
        const enabled=showPlane&&!!selection.count;
        const slice=enabled?activePlane+':'+pos[p.axis]:'off';
        const raster=p.raster;
        if(lastSection!==slice||lastRaster!==raster){
          lastSection=slice;lastRaster=raster;
          if(enabled){
            if(tinted?.length!==frame.pixels.length)tinted=new Uint8ClampedArray(frame.pixels.length);
            tinted.set(frame.pixels);
            const origin=pos.slice();
            origin[p.x]=origin[p.y]=-.5;
            tintSection(tinted,w,h,p,[...xy(origin),offset(origin,basis[2])],basis,k,background,highlighted,camera.alpha);
          }
          ctx.putImageData(new ImageData(enabled?tinted:frame.pixels,w,h),0,0);
          drawAxes();
        }
        const [cx,cy]=xy(pos);
        const inView=selection.count&&cx>=0&&cx<w&&cy>=0&&cy<h;
        marker.hidden=!inView;
        marker.dataset.labeled=String(!!volume[sliceAt(pos)]);
        marker.style.left=cx/w*100+'%';
        marker.style.top=cy/h*100+'%';
        guide.style.display=showPlane&&selection.count?'':'none';
        if(!showPlane||!selection.count)return;
        const {x,y}=planes[activePlane];
        const lo=axis=>axis===2&&camera.side==='right'?mid+.5:-.5;
        const hi=axis=>axis===2&&camera.side==='left'?mid-0.5:dims[axis]-.5;
        const corner=(i,j)=>{
          const p=pos.slice();p[x]=i;p[y]=j;
          return point(p);
        };
        guide.querySelector('polygon').setAttribute('points',
          [corner(lo(x),lo(y)),corner(hi(x),lo(y)),corner(hi(x),hi(y)),corner(lo(x),hi(y))].join(' '));
        guide.querySelector('path').setAttribute('d',
          `M${corner(pos[x],lo(y))} L${corner(pos[x],hi(y))} M${corner(lo(x),pos[y])} L${corner(hi(x),pos[y])}`);
        // The two boundaries nearest the camera are solid. The two far
        // boundaries stay dashed, including after rotations or a side change.
        const nearX=basis[2][x]>=0?hi(x):lo(x),nearY=basis[2][y]>=0?hi(y):lo(y);
        guide.querySelector('.ccf-near').setAttribute('d',
          `M${corner(lo(x),nearY)} L${corner(hi(x),nearY)} M${corner(nearX,lo(y))} L${corner(nearX,hi(y))}`);
      };
      overlay();
      function drawAxes(){
        const ink=getComputedStyle(el).getPropertyValue('--muted').trim()||'#42577b';
        ctx.save();
        ctx.scale(ratio,ratio);
        ctx.translate(40,scene.clientHeight-40);
        ctx.font='bold 12px system-ui,sans-serif';
        ctx.textAlign='center';
        ctx.textBaseline='middle';
        for (let axis=0;axis<3;axis++) {
          const dir=basis[2][axis]>0 ? 1 : -1;
          const label=(dir===1 ? 'PVR':'ADL')[axis];
          const dx=basis[0][axis]*dir,dy=basis[1][axis]*dir;
          if (Math.hypot(dx,dy)<.24) continue;
          ctx.strokeStyle=ink;
          ctx.fillStyle=ink;
          ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(dx*23,dy*23);ctx.stroke();
          ctx.fillText(label,dx*33,dy*33);
        }
        ctx.restore();
      }
    }

    function invalidate() {
      if (!done && !raf) raf=requestAnimationFrame(render);
    }

    function drawPlanes() {
      if (!volume || done) return;
      const dark=document.documentElement.dataset.theme==='night';
      const swatches=dark?nightPalette:dayPalette;
      const hit=regions[volume[sliceAt(pos)]-1];
      crossPoint.hidden=!hit||hit===active||!selection?.count;
      if(hit&&hit!==active){
        crossPoint.textContent=choose('Select ','选中 ')+hit.acronym;
        crossPoint.title=regionName(hit);
      }
      describe();
      for (const p of planes) {
        const {axis,x,y,source,canvas}=p, W=source.width,H=source.height;
        p.slider.min=axis===2 && camera.side==='right'?mid+1:0;
        p.slider.max=axis===2 && camera.side==='left'?mid-1:dims[axis]-1;
        p.slider.value=pos[axis];
        p.prev.disabled=pos[axis]<=Number(p.slider.min);
        p.next.disabled=pos[axis]>=Number(p.slider.max);
        p.out.textContent=mm(pos[axis])+' mm';
        p.slider.setAttribute('aria-valuetext',p.out.textContent);
        const w=Math.floor(canvas.clientWidth*2),h=Math.floor(canvas.clientHeight*2);
        if (!w || !h) continue;
        // While the cursor moves in a plane, only the perpendicular images
        // have different tissue. Reuse all other rasters and redraw the cursor.
        const key=[pos[axis],dark,camera.side].join('/');
        if(key!==p.raster){
          const src=source.getContext('2d');
          const im=p.im ||= src.createImageData(W,H);
          im.data.fill(0);
          for (let v=0;v<H;v++) {
            const base=pos[axis]*stride[axis]+v*stride[y];
            for (let u=0;u<W;u++) {
              if (!visible(x===2?u:pos[2],camera.side)) continue;
              const i=base+u*stride[x], id=volume[i];
              if (!id) continue;
              const selected=include[id];
              const edge = (u && volume[i-stride[x]]!==id) || (v && volume[i-stride[y]]!==id);
              const outline=selected && (!u || !v || u===W-1 || v===H-1 || !include[volume[i-stride[x]]] || !include[volume[i+stride[x]]] || !include[volume[i-stride[y]]] || !include[volume[i+stride[y]]]);
              const rgb=outline?outlineColor:selected?emphasis:swatches[id];
              // Tone down surrounding tissue while preserving region colors
              // and the original spatial boundaries in both display themes.
              const j=(W*v+u)*4, shade=selected ? (outline ? 1 : .90) : (dark ? .78 : .82)*(edge ? .73 : 1);
              for (let q=0;q<3;q++) im.data[j+q]=rgb[q]*shade;
              im.data[j+3]=selected?255:222;
            }
          }
          src.putImageData(im,0,0);
          p.raster=key;
        }
        if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
        const k=Math.min(w/W,h/H), ox=(w-W*k)/2,oy=(h-H*k)/2;
        p.bounds={ox,oy,k};
        const target=canvas.getContext('2d');
        target.clearRect(0,0,w,h);
        target.imageSmoothingEnabled=false;
        target.drawImage(source,ox,oy,W*k,H*k);
        // For unmapped ontology terms the sections are general context.
        // Never place a crosshair at an arbitrary fallback location.
        if(!selection?.count)continue;
        const px=ox+(pos[x]+.5)*k,py=oy+(pos[y]+.5)*k;
        target.beginPath();
        if(py-oy>9){target.moveTo(px,oy);target.lineTo(px,py-9)}
        if(oy+H*k-py>9){target.moveTo(px,py+9);target.lineTo(px,oy+H*k)}
        if(px-ox>9){target.moveTo(ox,py);target.lineTo(px-9,py)}
        if(ox+W*k-px>9){target.moveTo(px+9,py);target.lineTo(ox+W*k,py)}
        target.moveTo(px+7,py);target.arc(px,py,7,0,2*Math.PI);
        target.lineWidth=4;target.strokeStyle='rgba(255,255,255,.8)';target.stroke();
        target.lineWidth=2;target.strokeStyle='rgba(15,33,69,.92)';target.stroke();
      }
      overlay?.();
      const coords=pos.map((v,i)=>['AP','DV','ML'][i]+' '+mm(v)).join(' · ')+' mm';
      get('.ccf-coord').textContent=selection?.count?coords:
        choose('Reference sections only','仅显示参考切片');
      get('.ccf-coord').title=choose('Distance from the annotation grid origin. Bregma coordinates are not used.','相对于标注网格原点的距离。此处不采用前囟坐标。');
    }
    let moveFrame;
    function schedulePlanes(){
      if(!moveFrame)moveFrame=requestAnimationFrame(()=>{moveFrame=null;drawPlanes()});
    }
    function recenter() {
      if (!selection) return;
      if (selection.nearest) pos=selection.nearest.slice();
      else pos=[132,80,camera.side==='left'?85:143];
      drawPlanes();
    }

    function updateSelection() {
      if (!volume) return;
      if (!cachedShell || cachedSide!==camera.side) {
        cachedShell=surface(volume,null,camera.side);
        cachedSide=camera.side;
      }
      shell=cachedShell;
      if(cachedRegion?.area!==region||cachedRegion.side!==camera.side){
        cachedRegion={area:region,side:camera.side,model:surface(volume,include,camera.side)};
      }
      selection=cachedRegion.model;
      const amount=selection.count;
      get('.ccf-volume').textContent=amount ?
        (amount*.000125).toLocaleString('en-US',{maximumSignificantDigits:4})+choose(' mm³ incl. descendants',' mm³（含下级脑区）') :
        choose('No labeled voxels in this view','当前视图中无已标注体素');
      get('.ccf-center').disabled=!amount;
      overlayToggle.disabled=!amount;
      grid.dataset.mapped=String(!!amount);
      if (focus && focus.area===region && visible(focus.p[2],camera.side)) {
        pos=focus.p.slice();
        drawPlanes();
      } else recenter();
      focus=null;
      invalidate();
    }

    function inspect(i) {
      if (!volume || i<0 || !volume[i]) return;
      const area=regions[volume[i]-1].acronym;
      const p=pointAt(i);
      if (!visible(p[2],camera.side)) return;
      if (area===region) {pos=p;drawPlanes();return;}
      focus={area,p};
      onSelect(area);
    }

    // Hierarchy and searchable structure list.
    const lookup=get('.ccf-lookup'), input=get('.ccf-lookup input'), list=get('#ccf-matches');
    let cursor=0;
    function close() {
      list.hidden=true; input.setAttribute('aria-expanded','false');
      input.removeAttribute('aria-activedescendant');
    }
    function move(index) {
      cursor=clamp(index,0,list.children.length-1);
      for (const row of list.children) row.setAttribute('aria-selected',row===list.children[cursor]?'true':'false');
      const current=list.children[cursor];
      if (current) {
        input.setAttribute('aria-activedescendant',current.id);
        list.scrollTop=Math.max(0,current.offsetTop-list.clientHeight/2);
      }
    }
    function match() {
      const term=input.value.trim();
      const hits=regionMatches(regions,term);
      const displayCN=/[\u3400-\u9fff]/.test(term)||window.AtlasUI.both();
      list.innerHTML=hits.map(r=>`<button type="button" tabindex="-1" id="ccf-hit-${r.id}" role="option" data-area="${escape(r.acronym)}"><b>${escape(r.acronym)}</b> ${escape(regionName(r,displayCN))}<small> · ${r.id}${r.voxels?'':choose(' · Unmapped',' · 未标注')}</small></button>`).join('') || choose('No matching structure. Try the English name, Chinese name or ID.','未找到匹配脑区，请尝试中文名、英文名、缩写或编号。');
      list.hidden=false;
      input.setAttribute('aria-expanded','true');
      move(0);
    }
    input.onfocus=input.oninput=match;
    input.onclick=()=>{if(list.hidden)match()};
    lookup.onfocusout=e=>{if(!lookup.contains(e.relatedTarget)) close();};
    input.onkeydown=e=>{
      if(e.isComposing||e.keyCode===229)return;
      if (e.key==='Escape') {close();return;}
      if (e.key==='Enter') {
        e.preventDefault();
        if (!list.hidden) list.children[cursor]?.click();
      }
      if (['ArrowUp','ArrowDown'].includes(e.key)) {
        e.preventDefault();
        if (list.hidden) match();
        else move(cursor+(e.key==='ArrowDown'?1:-1));
      }
    };
    list.onmousedown=e=>e.preventDefault();
    el.onclick=e=>{
      const button=e.target.closest('[data-area]');
      if (button) {
        close();input.value='';
        if (button.dataset.area===region) recenter();
        else onSelect(button.dataset.area);
      }
    };
    const child=get('.ccf-child');
    if (child) child.onchange=()=>{if(child.value)onSelect(child.value);};
    side.onchange=()=>{camera.side=side.value;updateSelection();};
    const zoom=get('.ccf-zoom'), alpha=get('.ccf-alpha');
    zoom.oninput=()=>{camera.scale=Number(zoom.value)/100;invalidate();};
    alpha.oninput=()=>{camera.alpha=Number(alpha.value)/100;invalidate();};
    get('.ccf-reset').onclick=()=>{
      const sideChanged=camera.side!==defaults.side;
      Object.assign(camera,defaults);
      activate(0);
      showPlane=true;
      overlayToggle.setAttribute('aria-pressed','true');
      zoom.value=100;alpha.value=camera.alpha*100;side.value=camera.side;
      if (sideChanged) updateSelection();
      else {recenter();invalidate();}
    };
    get('.ccf-center').onclick=recenter;
    function locate(canvas,e) {
      const box=canvas.getBoundingClientRect();
      return [(e.clientX-box.left)/box.width*canvas.width,(e.clientY-box.top)/box.height*canvas.height];
    }
    for (const [i,p] of planes.entries()) {
      const {axis,canvas,slider,x,y}=p;
      const locateVoxel=e=>{
        if (!p.bounds || !volume) return -1;
        const {ox,oy,k}=p.bounds;
        const [xx,yy]=locate(canvas,e);
        const xyz=pos.slice();
        xyz[x]=Math.floor((xx-ox)/k);xyz[y]=Math.floor((yy-oy)/k);
        return visible(xyz[2],camera.side) && xyz.every((v,j)=>v>=0&&v<dims[j]) ? sliceAt(xyz) : -1;
      };
      function choosePlane(){
        activate(i);
        showPlane=true;
        overlayToggle.setAttribute('aria-pressed','true');
        drawPlanes();
      }
      p.heading.onclick=p.tab.onclick=choosePlane;
      let drag;
      canvas.onpointerdown=e=>{
        if(!volume||e.button!==0||drag||e.isPrimary===false)return;
        activate(i);
        canvas.setPointerCapture(e.pointerId);
        drag={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false};
        drawPlanes();
      };
      canvas.onpointermove=e=>{
        if(!drag){describe(locateVoxel(e));return}
        if(drag.id!==e.pointerId)return;
        if(!drag.moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<4)return;
        drag.moved=true;
        const value=locateVoxel(e);
        if(value>=0){pos=pointAt(value);schedulePlanes()}
      };
      canvas.onpointerup=e=>{
        if(!drag||drag.id!==e.pointerId)return;
        const value=locateVoxel(e);
        const moved=drag.moved;
        drag=null;
        if(value<0)return;
        if(!moved&&volume[value])inspect(value);
        else {pos=pointAt(value);drawPlanes()}
      };
      canvas.onpointercancel=canvas.onlostpointercapture=()=>{drag=null};
      canvas.onpointerleave=()=>describe();
      function change(axis,value){
        if(!volume)return;
        activate(i);
        const min=axis===2&&camera.side==='right'?mid+1:0;
        const max=axis===2&&camera.side==='left'?mid-1:dims[axis]-1;
        pos[axis]=clamp(value,min,max);
        drawPlanes();
      }
      canvas.onkeydown=e=>{
        if(e.key==='Enter'&&selection?.count)return inspect(sliceAt(pos));
        if(['PageUp','PageDown'].includes(e.key)){
          e.preventDefault();change(axis,pos[axis]+(e.key==='PageUp'?1:-1));return;
        }
        if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key))return;
        e.preventDefault();
        const dim=['ArrowLeft','ArrowRight'].includes(e.key)?x:y;
        change(dim,pos[dim]+(['ArrowLeft','ArrowUp'].includes(e.key)?-1:1));
      };
      p.prev.onclick=()=>change(axis,pos[axis]-1);
      p.next.onclick=()=>change(axis,pos[axis]+1);
      slider.oninput=()=>change(axis,Number(slider.value));
    }
    function pick(e) {
      const [x,y]=locate(model,e);
      if(x<0||y<0||x>=model.width||y>=model.height)return -1;
      return picks?.[Math.floor(x)+model.width*Math.floor(y)]??-1;
    }
    const touches=new Map();
    let pinch;
    function separation(){
      const [[ax,ay],[bx,by]]=touches.values();
      return Math.max(1,Math.hypot(ax-bx,ay-by));
    }
    function setZoom(amount){
      camera.scale=clamp(amount,.6,3.2);
      zoom.value=Math.round(camera.scale*100);
      invalidate();
    }
    model.onpointerdown=e=>{
      if (e.button!==0||touches.size>=2)return;
      model.setPointerCapture(e.pointerId);
      touches.set(e.pointerId,[e.clientX,e.clientY]);
      if(touches.size===2){
        pinch={distance:separation(),scale:camera.scale};
        dragged=true;pointer=null;return;
      }
      pointer={id:e.pointerId,x:e.clientX,y:e.clientY,a:camera.yaw,b:camera.pitch};
      dragged=false;
    };
    model.onpointermove=e=>{
      if(!touches.has(e.pointerId)){if(!touches.size)describe(pick(e));return}
      touches.set(e.pointerId,[e.clientX,e.clientY]);
      if(pinch){setZoom(pinch.scale*separation()/pinch.distance);return}
      if(pointer?.id!==e.pointerId)return;
      const dx=e.clientX-pointer.x,dy=e.clientY-pointer.y;
      if(Math.hypot(dx,dy)>4)dragged=true;
      if(!dragged)return;
      camera.yaw=pointer.a+dx*.011;
      camera.pitch=clamp(pointer.b+dy*.011,-1.57,1.57);
      invalidate();
    };
    model.onpointerleave=()=>describe();
    function release(e,select){
      if(!touches.delete(e.pointerId))return;
      const tap=select&&!pinch&&!dragged&&pointer?.id===e.pointerId;
      pinch=pointer=null;
      if(touches.size){
        const [[id,[x,y]]]=touches;
        pointer={id,x,y,a:camera.yaw,b:camera.pitch};dragged=true;
      }
      if(tap)inspect(pick(e));
    }
    model.onpointerup=e=>release(e,true);
    model.onlostpointercapture=model.onpointercancel=e=>release(e,false);
    model.onkeydown=e=>{
      if(['+','=','-'].includes(e.key)){
        e.preventDefault();setZoom(camera.scale*(e.key==='-'?.9:1.1));return;
      }
      if (!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)) return;
      e.preventDefault();
      camera.yaw+=(e.key==='ArrowRight' ? .15:e.key==='ArrowLeft'?-.15:0);
      camera.pitch=clamp(camera.pitch+(e.key==='ArrowDown' ? .15:e.key==='ArrowUp'?-.15:0),-1.57,1.57);
      invalidate();
    };
    model.addEventListener('wheel',e=>{
      if(e.ctrlKey || e.metaKey || !model.matches(':focus'))return;
      e.preventDefault();
      setZoom(camera.scale*Math.exp(-.0018*e.deltaY));
    },{passive:false});
    const fullPlaceholder=input.placeholder;
    let compact;
    const resize=new ResizeObserver(()=>{
      if(done)return;
      const narrow=el.clientWidth<=42*parseFloat(getComputedStyle(document.documentElement).fontSize);
      if(narrow!==compact){
        compact=narrow;
        input.placeholder=narrow?choose('Name, acronym or ID','脑区名、缩写或 ID'):fullPlaceholder;
        const captions=narrow ?
          [choose('Both','双侧'),choose('Left','左侧'),choose('Right','右侧')] :
          ['Both hemispheres','Left hemisphere','Right hemisphere'].map(s=>pair(s));
        captions.forEach((text,i)=>side.options[i].textContent=text);
        if(child){
          const count=child.options.length-1;
          child.options[0].textContent=count+(narrow?choose(count===1?' child':' children',' 个子区'):
            choose(count===1?' substructure':' substructures',' 个下级脑区'));
        }
      }
      invalidate();drawPlanes();
    });
    resize.observe(scene);
    resize.observe(el);
    const theme=new MutationObserver(()=>{if(!done){invalidate();drawPlanes();}});
    theme.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
    load().then(data=>{
      if (done) return;
      volume=data;
      updateSelection();
      message.hidden=true;
      get('.ccf-grid').setAttribute('aria-busy','false');
    }).catch(err=>{
      if (done) return;
      console.error('CCFv3 viewer',err);
      message.textContent=choose('Annotation unavailable. Reload in a current browser to retry.','无法加载标注，请使用新版浏览器刷新重试。');
      get('.ccf-grid').setAttribute('aria-busy','false');
    });
    dispose=()=>{
      if(volume&&!focus)focus={area:region,p:pos.slice()};
      done=true;rememberSelection=null;
      resize.disconnect();theme.disconnect();cancelAnimationFrame(raf);
      if(moveFrame)cancelAnimationFrame(moveFrame);
      if(modal.open)modal.close();
      if (el.parentNode===container) el.remove();
      if (dispose===cleanup) dispose=null;
    };
    const cleanup=dispose;
    return cleanup;
  }
  window.CCF=Object.freeze({mount,remember:()=>rememberSelection?.()});
})();
