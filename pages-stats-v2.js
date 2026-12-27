// See /privacy.html for data use and per-browser opt-out.
(() => {
 const site=document.currentScript.dataset.site;
 if(location.origin!=='https://jingjiayu.github.io'||!['home','circuit','organoid'].includes(site)||navigator.webdriver||navigator.doNotTrack==='1'||navigator.globalPrivacyControl||/headless|bot\b|crawler|spider|lighthouse|playwright|puppeteer|selenium|pagespeed/i.test(navigator.userAgent))return;
 function pageType(){
  if(site==='home')return 'home';
  const path=location.pathname.replace(/^\/neural-(circuit|organoid)-atlas\/(?:en\/|zh\/)?/,'').replace(/index\.html$/,'');
  const section=path.split('/')[0].replace(/\.html$/,'');
  if(!section)return 'library';
  if(section==='papers')return 'paper';
  if(section==='topics')return 'topic';
  if(path==='atlas/sources.html')return 'sources';
  if(section==='atlas'){
   const view=new URLSearchParams(location.search).get('view');
   return ['circuits','cells','functions','insights'].includes(view)?view:'atlas';
  }
  return ['inventory','datasets','interfaces','computing','industry','statistics','resources','about'].includes(section)?section:'other';
 }
 function source(){
  if(!document.referrer)return 'direct';
  try{
   const h=new URL(document.referrer).hostname;
   if(h===location.hostname)return 'internal';
   if(/^scholar\.google\.|^(pubmed|pmc)\.ncbi\.nlm\.nih\.gov$|(^|\.)researchgate\.net$/.test(h))return 'scholar';
   if(/(^|\.)google\.[a-z.]+$/.test(h))return 'google';
   for(const n of ['bing','baidu','github','chatgpt'])if(h===n+'.com'||h.endsWith('.'+n+'.com'))return n;
   if(/(^|\.)(linkedin|x|twitter|facebook|weibo|reddit|zhihu)\.com$|^t\.co$|weixin\.qq\.com$/.test(h))return 'social';
   return 'other'
  }catch{return 'unknown'}
 }
 function visit(){
  if(document.visibilityState!=='visible'||document.prerendering)return;
  document.removeEventListener('visibilitychange',visit);
  let id='';
  try{
   if(localStorage.getItem('jj.exclude')==='yes')return;
   const old=JSON.parse(localStorage.getItem('jj.visitor')||'null');
   if(old&&old.until>Date.now()&&/^[0-9a-f-]{36}$/.test(old.id))id=old.id;
   else{const value={id:crypto.randomUUID(),until:Date.now()+90*86400000};localStorage.setItem('jj.visitor',JSON.stringify(value));id=value.id}
  }catch{}
  fetch('https://jiayu-page-counts.wwwwhale.chatgpt.site/'+site,{method:'POST',body:JSON.stringify({v:2,id,src:source(),page:pageType()}),credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',redirect:'error',keepalive:true}).catch(()=>{})
 }
 document.addEventListener('visibilitychange',visit);visit()
})();
