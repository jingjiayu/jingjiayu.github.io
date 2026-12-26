// Keep the underlying study records and filter values in their original form.
(() => {
  const root=document.documentElement;
  if(!root)return;
  const english=window.atlasEnglish=()=>root.lang==='en';
  const dictionary=window.atlasDictionary;
  const originals=new WeakMap();
  const han=/[\u3400-\u9fff]/;
  const translate=window.atlasTranslate=value=>{
    if(!value||!han.test(value))return value;
    const key=value.trim();
    let result=dictionary[key];
    if(!result && key.startsWith('检索截止 ')){
      const [date,...counts]=key.match(/\d{4}-\d{2}-\d{2}|[\d,]+/g);
      result='Through '+date+' · '+counts[0]+' hits · '+counts[1]+' unique records. Pending: '+counts[2]+'. Previously included: '+counts[3]+'. Excluded: '+counts[4]+'. Full-text review pending: '+counts[5]+'. Source needed: '+counts[6]+'. Screening is ongoing.';
    }
    if(!result && key.startsWith('本年匹配 ')){
      const [total,shown]=key.match(/[\d,]+/g);
      result='Showing '+shown+' of '+total+' matching records for this year.';
    }
    if(!result && key.startsWith('判断依据：'))result='Evidence: '+key.slice(5).replaceAll('_',' ');
    if(!result && key.startsWith('补充材料清单与状态'))result='Supplementary files ('+key.match(/\d+/)?.[0]+')';
    if(!result && key.startsWith('正式索引 ')){
      const numbers=key.match(/\d+/g);
      result=numbers[0]+' indexed studies · '+numbers[1]+' full texts checked · '+numbers[2]+' supported by preprints · '+numbers[3]+' supported by secondary sources · '+numbers[4]+' based on abstracts.';
    }
    if(!result && key.startsWith('查看移出 /'))result='Exclusions and reasons ('+key.match(/\d+/)?.[0]+')';
    if(!result && key.startsWith('检索式：'))result='Query: '+key.slice(4);
    if(!result)result=key.replace(/^(索引月份|索引首次发表|首次发表)（online *未确认）/,'Indexed date (online date unconfirmed)').replace('判断依据：','Evidence: ');
    if(han.test(result))result='English translation pending. See the linked source for details.';
    return value.replace(key,()=>result);
  };
  function update(node,attr){
    const current=attr?node.getAttribute(attr):node.nodeValue;
    if(!current)return;
    const saved=originals.get(node)||{};
    if(english()){
      if(!han.test(current))return;
      saved[attr]=current;
      originals.set(node,saved);
    }else if(!saved[attr])return;
    const value=english()?translate(current):saved[attr];
    if(attr)node.setAttribute(attr,value);
    else node.nodeValue=value;
  }
  const localize=window.atlasLocalize=container=>{
    const tree=document.createTreeWalker(container,NodeFilter.SHOW_TEXT);
    while(tree.nextNode()){
      const n=tree.currentNode;
      if(n.parentElement?.closest('.nca-nav,.nca-links,.nca-tag,#nca-active,[data-zh]'))continue;
      if(!['SCRIPT','STYLE'].includes(n.parentNode.nodeName))update(n,'');
    }
    container.querySelectorAll('[title],[placeholder],[aria-label],meta[name=description]').forEach(el=>{
      if(el.closest('.nca-nav,.nca-links,.nca-tag,#nca-active,.language,.page-jumps,.site-footer,[data-zh]'))return;
      for(const key of ['title','placeholder','aria-label','content'])update(el,key);
    });
  };
  window.atlasEvidence=(p,esc)=>{
    const text=p.abstract||window.atlasExcerpts[p.pmid];
    return '<div class="evidence-en">'+(text?'<strong>'+(p.abstract?'Source abstract':'From the PubMed abstract')+'</strong><p>'+esc(text)+'</p><a class="source-link" href="'+window.PUBMED_RULES.articleUrl(p.pmid)+'" target="_blank" rel="noopener noreferrer">PubMed · '+esc(p.pmid)+' ↗</a>':'')+
      '<span class="translation-note">The abstract describes the authors’ findings. Review labels indicate which materials the atlas editors checked.</span></div>';
  };
  function sync(){
    document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.lang==='en')===english())));
    localize(document);
    document.querySelectorAll('a[href^="./index.html"],a[href^="./inventory.html"]').forEach(a=>{
      const url=new URL(a.href);
      if(english())url.searchParams.set('lang','en');else url.searchParams.set('lang','both');
      a.setAttribute('href','./'+url.pathname.split('/').pop()+url.search+url.hash);
    });
  }
  document.addEventListener('DOMContentLoaded',()=>{
    const criteria=document.querySelector('.bilingual-criteria [lang=en] .scope');
    if(criteria){
      const more=document.createElement('p');
      more.className='criteria-en';
      more.textContent='Studies identify a neuronal population, local circuit or pathway, including connections between the central and peripheral nervous systems. Evidence comes from recordings, tracing, connectomics, selective interventions or biologically constrained models.';
      criteria.append(more);
    }
    const section=document.querySelector('#screening-title');
    if(section){
      const note=document.createElement('p');
      note.className='translation-note criteria-en';
      note.textContent='Editorial notes and screening reasons include machine-assisted translations. Refer to the linked sources for exact wording.';
      section.closest('.section-heading').after(note);
    }
    document.querySelectorAll('[data-lang]').forEach(button=>button.addEventListener('click',()=>{
      const lang=button.dataset.lang;
      if((lang==='en')===english())return;
      root.lang=lang==='en'?'en':'zh-CN';
      try{localStorage.setItem('atlas-language',lang)}catch{}
      const url=new URL(location.href);
      if(url.protocol.startsWith('http')){
        if(lang==='en')url.searchParams.set('lang',lang);else url.searchParams.set('lang','both');
        try{history.replaceState(null,'',url)}catch{}
      }
      window.dispatchEvent(new Event('atlas-language'));
      sync();
    }));
    const download=document.querySelector('a[download][href$="all-hits.csv"]');
    download?.addEventListener('click',async event=>{
      if(!english())return;
      event.preventDefault();
      const href=download.href;
      try{
        const response=await fetch(href);
        if(!response.ok)throw Error();
        const csv=(await response.text()).replace(/("(?:[^"]|"")*"|[^,\r\n]+)/g,field=>{
          if(!han.test(field))return field;
          const raw=field.startsWith('"')?field.slice(1,-1).replaceAll('""','"'):field;
          return '"'+translate(raw).replaceAll('"','""')+'"';
        });
        const link=document.createElement('a');
        link.download='all-hits-en.csv';
        link.href=URL.createObjectURL(new Blob(['\uFEFF',csv],{type:'text/csv;charset=utf-8'}));
        link.click();
        setTimeout(()=>URL.revokeObjectURL(link.href),30000);
      }catch{alert('Could not download the inventory. Please try again.')}
    });
    sync();
  });
})();
