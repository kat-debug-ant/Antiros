/* Local-only discovery and customization. No account or network changes. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const get = (key, fallback) => {try {return JSON.parse(localStorage.getItem(key)) ?? fallback;}catch(_){return fallback;}};
  const put = (key,value) => {try {localStorage.setItem(key,JSON.stringify(value));return true;}catch(_){return false;}};
  const page = location.pathname.split('/').pop() || 'index.html';
  const main = $('main');
  if (main && !['index.html','profil.html','ucet.html','404.html'].includes(page) && !document.documentElement.classList.contains('embedded')) {
    const title = document.querySelector('main h1 [lang="'+(document.documentElement.lang==='en'?'en':'cs')+'"]')?.textContent?.trim() || document.querySelector('main h1')?.textContent?.trim() || document.title.split('|')[0].trim();
    const nav = document.createElement('nav');nav.className='ant-breadcrumb';nav.setAttribute('aria-label','Breadcrumb');
    const home = document.createElement('a');home.href='index.html';home.textContent='Domů';
    const current=document.createElement('span');current.textContent=title;current.setAttribute('aria-current','page');
    nav.append(home,document.createTextNode(' / '),current);main.prepend(nav);
    const key='ant-recent-v1', enabled=get('ant-history-choice-v1',false)===true, raw=enabled?get(key,[]):[], history=Array.isArray(raw)?raw.filter(x=>x && /^[\w-]+\.html$/.test(x.page)&&typeof x.title==='string'&&x.page!==page):[];
    if (history.length) {
      const details=document.createElement('details');details.className='ant-recent';
      const summary=document.createElement('summary');summary.textContent='Nedávno navštívené';details.append(summary);
      history.slice(0,5).forEach(item=>{const a=document.createElement('a');a.href=item.page;a.textContent=item.title;details.append(a);});
      const clear=document.createElement('button');clear.type='button';clear.textContent='Vymazat historii';clear.onclick=()=>{try{localStorage.removeItem(key);}catch(_){}details.remove();};details.append(clear);
      main.append(details);
    }
    if(enabled)put(key,[{page,title},...history].slice(0,8));
    else {try {localStorage.removeItem(key);}catch(_){}}
  }
  const historyChoice=$('legal-history');
  if(historyChoice){
    const status=$('legal-settings-status');
    let message=null;
    const messages={saved:['Nastavení uloženo.','Settings saved.'],cleared:['Historie vymazána.','History cleared.'],failed:['Změna se nezdařila.','The change could not be saved.']};
    const show=(key)=>{message=key;status.textContent=messages[key][document.documentElement.lang==='en'?1:0];};
    historyChoice.checked=get('ant-history-choice-v1',false)===true;
    function clearHistory(){try{localStorage.removeItem('ant-recent-v1');document.querySelector('.ant-recent')?.remove();return true;}catch(_){return false;}}
    historyChoice.addEventListener('change',()=>{
      if(!put('ant-history-choice-v1',historyChoice.checked)){historyChoice.checked=!historyChoice.checked;show('failed');return;}
      if(!historyChoice.checked&&!clearHistory()){show('failed');return;}
      show('saved');
    });
    $('legal-history-clear').addEventListener('click',()=>show(clearHistory()?'cleared':'failed'));
    const updateLanguage=()=>{if(message)show(message);document.querySelector('.legal-toc')?.setAttribute('aria-label',document.documentElement.lang==='en'?'Page contents':'Obsah stránky');};
    new MutationObserver(updateLanguage).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});updateLanguage();
  }
  const night=$('ant-map-night');
  if(night){
    const map=$('map');
    const toggle=active=>{map?.classList.toggle('ant-night-map',active);night.setAttribute('aria-pressed',String(active));};
    toggle(get('ant-map-night',false)===true);
    night.addEventListener('click',()=>{const active=night.getAttribute('aria-pressed')!=='true';toggle(active);put('ant-map-night',active);});
    night.title='Zobrazení noci je pouze vizuální.';
  }
  const journal=$('ant-journal');
  if(journal){
    const key='ant-journal-local-v1', saved=get(key,'');journal.value=typeof saved==='string'?saved:'';
    $('ant-journal-save').onclick=()=>{$('ant-journal-status').textContent=put(key,journal.value)?'Uloženo.':'Uložení se nezdařilo.';};
    $('ant-journal-clear').onclick=()=>{if(put(key,'')){journal.value='';$('ant-journal-status').textContent='Smazáno.';}};
    const name=$('ant-pet-name'),glow=$('ant-pet-glow'),preview=$('ant-pet-preview');
    const config=get('ant-pet-local-v1',{});
    name.value=typeof config?.name==='string'?config.name:'';
    glow.value=['gold','teal','violet'].includes(config?.glow)?config.glow:'teal';
    const display=()=>{preview.dataset.glow=glow.value;};display();glow.onchange=display;
    $('ant-pet-save').onclick=()=>{$('ant-pet-status').textContent=put('ant-pet-local-v1',{name:name.value,glow:glow.value})?'Uloženo.':'Uložení se nezdařilo.';};
  }
})();
