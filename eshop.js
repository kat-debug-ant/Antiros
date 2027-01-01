/* Antirōs – interaktivní katalog. Bez objednávek, bez plateb, bez serveru. */
(() => {

    'use strict';

    const { categories, biomes, products, art } = window.ANTIROS_SHOP;

    const $ = id => document.getElementById(id);

    const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[c]));

    const normalize = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

    const price = n => new Intl.NumberFormat(window.AntI18n?.lang === 'en' ? 'en-GB' : 'cs-CZ', {
        style: 'currency',
        currency: 'CZK',
        maximumFractionDigits: 0
    }).format(n);

    const money = p => p.priceLabel || price(p.price);
    const featuredIds = new Set(['plys-02','piluin','domov-12','limit-01','emotikony-anim','karta-ayru']);

    const catMap = Object.fromEntries(categories.map(c => [c.id, c]));

    const productMap = Object.fromEntries(products.map(p => [p.id, p]));

    const biomeMap = Object.fromEntries(biomes.map(b => [b.name, b]));

    const tribeNames = biomes.flatMap(b => b.tribes);

    const biomeNames = biomes.map(b => b.name);

    const themes = ['Antirōs', 'Piluin', 'Ayru', 'Thar’kael', 'Nyvarë', ...biomeNames, ...tribeNames];

    const storageKey = 'ant-shop-interest-v1';

    let activeCategory = 'all', activeGroup = 'all', limit = 24, onlySaved = false;
    let saved = new Set();
    try {const ids=JSON.parse(localStorage.getItem(storageKey)||'[]');if(Array.isArray(ids))saved=new Set(ids.filter(id=>productMap[id]));}catch(_){}

    const state = {
        query: '',
        collection: 'all',
        launch: 'all',
        sort: 'default', max: ''
    };

    const variants = p => {

        let v = [p.theme];

        if (p.motif === 'all') v = [p.theme, 'Antirōs', 'Piluin', 'Ayru', 'Thar’kael', ...biomeNames, ...tribeNames];

        if (p.motif === 'biomes') v = [...biomeNames];

        if (p.motif === 'tribes') v = [...tribeNames];

        if (p.motif === 'piluin') v = ['Piluin'];

        return [...new Set(v)];

    };

    const groups = [
        ['all','Vše',categories.map(c=>c.id)],
        ['digital','Digitální a technologie',['digital','tech','media']],
        ['books','Knihy a papírnictví',['knihy','papir']],
        ['fashion','Oblečení a doplňky',['obleceni','tasky','sperky','cosplay']],
        ['collect','Plyšáci a sběratelství',['plys','sber','limit']],
        ['home','Domov a kuchyně',['domov','kuchyn','vune']],
        ['games','Hry',['hry']],
        ['beauty','Kosmetika a potraviny',['kosmetika','jidlo']]
    ];
    const groupMap = Object.fromEntries(groups.map(g=>[g[0],g]));
    const groupFor = id=>groups.find(g=>g[0]!=='all'&&g[2].includes(id))?.[0]||'all';
    const t = s=>window.AntI18n?.t(s)||s;
    const belongs = (p, theme) => theme==='all'||p.theme===theme||variants(p).includes(theme);
    const options=(value,label)=>'<option value="'+esc(value)+'">'+esc(label)+'</option>';
    const themeOptions=(arr)=>arr.map(v=>options(v,v)).join('');
    $('collectionFilter').innerHTML=options('all','Všechny kolekce')+'<optgroup label="Hlavní kolekce">'+themeOptions(themes.slice(0,5))+'</optgroup><optgroup label="Dvanáct biomů">'+themeOptions(biomeNames)+'</optgroup>'+biomes.map(b=>'<optgroup label="'+esc(b.name)+'">'+themeOptions(b.tribes)+'</optgroup>').join('');
    $('categoryGroups').innerHTML=groups.map(([id,label,ids])=>'<button type="button" class="simple-category" data-group="'+id+'" aria-pressed="false"><span>'+esc(label)+'</span><small>'+products.filter(p=>ids.includes(p.category)).length+'</small></button>').join('');
    const filtered=()=>{
        const words=normalize(state.query.trim()).split(/\s+/).filter(Boolean);
        const list=products.filter(p=>{
            if(!groupMap[activeGroup][2].includes(p.category))return false;
            if(activeCategory!=='all'&&p.category!==activeCategory)return false;
            if(onlySaved&&!saved.has(p.id))return false;
            if(!belongs(p,state.collection))return false;
            if(state.launch==='jan'&&!p.january||state.launch==='later'&&p.january||state.launch==='featured'&&!featuredIds.has(p.id))return false;
            if(state.max!==''&&p.price>Number(state.max))return false;
            const hay=normalize(window.AntI18n?.search([p.name,p.theme,catMap[p.category].name,p.description,...variants(p)])||[p.name,p.theme,catMap[p.category].name,p.description,...variants(p)].join(' '));
            return words.every(w=>hay.includes(w));
        });
        if(state.sort==='low')list.sort((a,b)=>a.price-b.price);
        else if(state.sort==='high')list.sort((a,b)=>b.price-a.price);
        else if(state.sort==='az')list.sort((a,b)=>t(a.name).localeCompare(t(b.name),window.AntI18n?.lang||'cs'));
        else list.sort((a,b)=>Number(b.january)-Number(a.january));
        return list;
    };
    function displayArt(p,theme){
        const cat=catMap[p.category], biome=biomeMap[theme], image=p.image||biome?.image||(/piluin/i.test(theme+' '+p.name)?'piluin-guide.webp':null);
        const visual=art[p.id]?'<img src="data:image/svg+xml;charset=utf-8,'+encodeURIComponent(art[p.id]).replace(/'/g,'%27')+'" alt="" loading="lazy">':image?'<img src="'+esc(image)+'" alt="" loading="lazy">':'<span class="product-rune" aria-hidden="true">'+esc(cat.symbol)+'</span>';
        return '<div class="simple-art" style="--art-color:'+cat.color+'44;--art-accent:'+cat.color+'">'+visual+'</div>';
    }
    function syncCategories(){
        $('categoryList').innerHTML=options('all','Všechny podkategorie')+categories.filter(c=>groupMap[activeGroup][2].includes(c.id)).map(c=>options(c.id,c.name)).join('');
        $('categoryList').value=activeCategory;
        document.querySelectorAll('[data-group]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.group===activeGroup)));
    }
    function render(){
        const rows=filtered(),shown=rows.slice(0,limit);
        $('shopResultCount').textContent=window.AntI18n?.lang==='en'?rows.length+' products'+(shown.length<rows.length?' · Showing '+shown.length:''):rows.length+' produktů'+(shown.length<rows.length?' · Zobrazeno '+shown.length:'');
        $('savedCount').textContent=saved.size;
        $('savedFilter').setAttribute('aria-pressed',String(onlySaved));
        $('emptyShop').hidden=rows.length!==0;
        $('emptyShop').textContent=onlySaved&&!saved.size?'Zatím tu nemáš žádné uložené produkty.':'Žádné produkty neodpovídají výběru.';
        $('loadMore').hidden=shown.length>=rows.length;
        $('productGrid').innerHTML=shown.map(p=>{
            const theme=state.collection==='all'?p.theme:state.collection;
            return '<article class="simple-product"><button type="button" class="simple-product-open" data-product="'+esc(p.id)+'">'+displayArt(p,theme)+'<span class="simple-product-info"><small>'+esc(catMap[p.category].name)+'</small><strong>'+esc(p.name)+'</strong><span class="simple-price">'+esc(money(p))+'</span></span></button><button type="button" class="simple-heart" data-save="'+esc(p.id)+'" aria-label="'+esc(saved.has(p.id)?'Odebrat z uložených':'Uložit produkt')+'" aria-pressed="'+saved.has(p.id)+'">'+(saved.has(p.id)?'♥':'♡')+'</button></article>';
        }).join('');
        document.querySelectorAll('[data-quick]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.quick===state.collection||b.dataset.quick===state.launch)));
        $('resetShop').hidden=!(activeGroup!=='all'||activeCategory!=='all'||onlySaved||state.query||state.collection!=='all'||state.launch!=='all'||state.sort!=='default'||state.max!=='');
    }
    function refresh(){limit=24;render();}
    function reset(){
        activeGroup='all';activeCategory='all';onlySaved=false;
        Object.assign(state,{query:'',collection:'all',launch:'all',sort:'default',max:''});
        $('shopSearch').value='';$('collectionFilter').value='all';$('launchFilter').value='all';$('sortShop').value='default';$('priceMax').value='';syncCategories();refresh();
    }
    function setGroup(id){if(!groupMap[id])return;activeGroup=id;activeCategory='all';syncCategories();refresh();}
    function scrollCatalog(){$('katalog').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}
    function setTheme(theme){state.collection=theme;$('collectionFilter').value=theme;refresh();}
    function setLaunch(value){state.launch=value;$('launchFilter').value=value;refresh();}
    function toggleSaved(id){
        const next=new Set(saved);next.has(id)?next.delete(id):next.add(id);
        try{localStorage.setItem(storageKey,JSON.stringify([...next]));saved=next;render();return true;}catch(_){return false;}
    }
    function openProduct(id){
        const p=productMap[id];if(!p)return;
        const vs=variants(p),theme=vs.includes(state.collection)?state.collection:vs[0];
        $('productDetail').innerHTML='<div class="detail-layout simple-detail"><div id="detailArt">'+displayArt(p,theme)+'<p class="simple-art-label">Ilustrační náhled</p></div><div class="detail-content"><p class="shop-product-category">'+esc(catMap[p.category].name)+'</p><h2 id="productDialogTitle">'+esc(p.name)+'</h2><p>'+esc(p.description)+'</p><span class="detail-price">'+esc(money(p))+'</span><small class="simple-art-label">Orientační cena</small>'+(vs.length>1?'<label for="detailVariant" class="field-label">Motiv / kolekce</label><select class="field" id="detailVariant">'+vs.map(v=>'<option value="'+esc(v)+'"'+(v===theme?' selected':'')+'>'+esc(v)+'</option>').join('')+'</select>':'<p class="simple-art-label">'+esc(theme)+'</p>')+'<button type="button" class="btn" id="detailSave"></button><small id="detailStatus" class="simple-art-label" role="status">Uloženo v tomto prohlížeči</small></div></div>';
        const btn=$('detailSave'),status=$('detailStatus');
        function update(){btn.textContent=saved.has(id)?'Odebrat z uložených':'Uložit produkt';btn.setAttribute('aria-pressed',String(saved.has(id)));status.hidden=!saved.has(id);}
        $('detailVariant')?.addEventListener('change',e=>{$('detailArt').innerHTML=displayArt(p,e.target.value)+'<p class="simple-art-label">Ilustrační náhled</p>';});
        btn.addEventListener('click',()=>{if(toggleSaved(id))update();else{status.hidden=false;status.textContent='Uložení se nezdařilo.';}});
        update();if(!$('productDialog').open)$('productDialog').showModal();
    }
    $('categoryGroups').addEventListener('click',e=>{const b=e.target.closest('[data-group]');if(b)setGroup(b.dataset.group);});
    document.querySelectorAll('[data-quick]').forEach(b=>b.addEventListener('click',()=>{
        const q=b.dataset.quick;if(['jan','featured'].includes(q))setLaunch(state.launch===q?'all':q);else setTheme(state.collection===q?'all':q);
    }));
    $('shopSearch').addEventListener('input',e=>{state.query=e.target.value;refresh();});
    $('categoryList').addEventListener('change',e=>{activeCategory=e.target.value;refresh();});
    for(const [id,key] of [['collectionFilter','collection'],['launchFilter','launch'],['sortShop','sort'],['priceMax','max']])$(id).addEventListener(id==='priceMax'?'input':'change',e=>{state[key]=e.target.value;refresh();});
    $('savedFilter').addEventListener('click',()=>{onlySaved=!onlySaved;refresh();});
    $('resetShop').addEventListener('click',reset);
    $('loadMore').addEventListener('click',()=>{limit+=24;render();});
    $('productGrid').addEventListener('click',e=>{const b=e.target.closest('[data-save]');if(b){const id=b.dataset.save;if(toggleSaved(id))$('productGrid').querySelector('[data-save="'+CSS.escape(id)+'"]')?.focus({preventScroll:true});else{b.setAttribute('aria-label',t('Uložení se nezdařilo.'));}return;}const product=e.target.closest('[data-product]');if(product)openProduct(product.dataset.product);});
    $('closeProduct').addEventListener('click',()=>$('productDialog').close());
    $('productDialog').addEventListener('click',e=>{if(e.target===e.currentTarget){const r=e.currentTarget.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.currentTarget.close();}});
    window.ANTIROS_SHOP_GUIDE={
        showCatalogue(){reset();scrollCatalog();},showJanuary(){reset();setLaunch('jan');scrollCatalog();},
        showCollection(theme){if(themes.includes(theme)){reset();setTheme(theme);scrollCatalog();}},
        showCategory(id){if(catMap[id]){reset();activeGroup=groupFor(id);activeCategory=id;syncCategories();refresh();scrollCatalog();}},
        search(query){reset();state.query=String(query||'');$('shopSearch').value=state.query;refresh();scrollCatalog();},
        showProduct:openProduct,showCart(){reset();onlySaved=true;refresh();scrollCatalog();}
    };
    const params=new URLSearchParams(location.search);
    if(['jan','featured','later'].includes(params.get('vyber')))setLaunch(params.get('vyber'));
    if(themes.includes(params.get('kolekce')))setTheme(params.get('kolekce'));
    if(Object.hasOwn(catMap,params.get('kategorie'))){activeCategory=params.get('kategorie');activeGroup=groupFor(activeCategory);}
    if(params.get('ulozene')==='1'||location.hash==='#kosik')onlySaved=true;
    syncCategories();refresh();
    if(Object.hasOwn(productMap,params.get('produkt')))openProduct(params.get('produkt'));
})();
