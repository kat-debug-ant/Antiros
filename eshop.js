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

    const storageKey = 'antiros-shop-demo-v2';

    let activeCategory = 'all', limit = 18, detailProduct = null, cart = [], toastTimer;

    const state = {
        query: '',
        collection: 'all',
        launch: 'all',
        sort: 'default'
    };

    const variants = p => {

        let v = [p.theme];

        if (p.motif === 'all') v = [p.theme, 'Antirōs', 'Piluin', 'Ayru', 'Thar’kael', ...biomeNames, ...tribeNames];

        if (p.motif === 'biomes') v = [...biomeNames];

        if (p.motif === 'tribes') v = [...tribeNames];

        if (p.motif === 'piluin') v = ['Piluin'];

        return [...new Set(v)];

    };

    const belongs = (p, theme) => theme === 'all' || p.theme === theme || variants(p).includes(theme);

    const filtered = () => {

        const query = normalize(state.query.trim());

        const list = products.filter(p => {

            if (activeCategory !== 'all' && p.category !== activeCategory) return false;

            if (!belongs(p, state.collection)) return false;

            if (state.launch === 'jan' && !p.january || state.launch === 'later' && p.january || state.launch === 'featured' && !featuredIds.has(p.id)) return false;

            return !query || normalize(window.AntI18n?.search([p.name, p.theme, catMap[p.category].name, p.description, ...variants(p)]) || [p.name, p.theme, catMap[p.category].name, p.description, ...variants(p)].join(' ')).includes(query);

        });

        if (state.sort === 'low') list.sort((a, b) => a.price - b.price);
        else if (state.sort === 'high') list.sort((a, b) => b.price - a.price);
        else if (state.sort === 'az') list.sort((a, b) => (window.AntI18n?.t(a.name) || a.name).localeCompare(window.AntI18n?.t(b.name) || b.name, window.AntI18n?.lang || 'cs'));
        else list.sort((a, b) => Number(b.january) - Number(a.january));

        return list;

    };

    const displayArt = (p, theme) => {

        const cat = catMap[p.category], biome = biomeMap[theme], image = p.image || (biome?.image) || (/piluin/i.test(theme+' '+p.name) ? 'piluin-guide.webp' : null);

        let visual, isImage = false;

        if (image) {
            visual = '<img src="' + esc(image) + '" alt="Ilustrace biomu ' + esc(biome?.name || p.theme) + '" loading="lazy">';
            isImage = true;
        }
        else if (art[p.id]) {
            visual = '<img style="object-fit:contain;max-width:90%" src="data:image/svg+xml;charset=utf-8,' + encodeURIComponent(art[p.id]).replace(/'/g, '%27') + '" alt="Ilustrace produktu">';
        }
        else visual = '<span class="product-rune" aria-hidden="true">' + esc(cat.symbol) + '</span>';

        return '<div class="shop-product-art' + (isImage ? ' has-image' : '') + '" style="--art-color:' + cat.color + '44;--art-accent:' + cat.color + '">' + visual +
            '<span class="art-stamp' + (p.january ? ' launch' : '') + '">' + (p.january ? 'PLÁN LEDEN 2027' : 'PŘIPRAVUJEME') + '</span><span class="art-caption">' + (isImage ? 'ILUSTRACE MOTIVU' : 'ILUSTRACE PRODUKTU') + '</span></div>';

    };

    const renderCategories = () => {
        $('categoryList').innerHTML = '<option value="all">Všechny kategorie</option>'+categories.map(c=>'<option value="'+esc(c.id)+'">'+esc(c.name)+'</option>').join('');
    };

    const render = () => {

        const rows = filtered(), shown = rows.slice(0, limit);

        $('shopResultCount').textContent = rows.length + ' plánovaných položek' + (shown.length < rows.length ? ' · Zobrazeno ' + shown.length : '');

        $('emptyShop').hidden = rows.length !== 0;

        $('loadMore').hidden = shown.length >= rows.length;

        $('productGrid').innerHTML = shown.map(p => {

            const theme = state.collection === 'all' ? p.theme : state.collection;

            return '<article class="shop-product">' + displayArt(p, theme) + '<div class="shop-product-body"><span class="shop-product-category">' + esc(catMap[p.category].name) + ' · ' + esc(theme) + '</span><h3>' + esc(p.name) + '</h3><p>' + esc(p.description) + '</p><div class="shop-product-bottom"><span class="shop-product-price">' + esc(money(p)) + '<small>Orientační cena</small></span><button type="button" class="shop-detail-btn" data-product="' + p.id + '" aria-label="Detail: ' + esc(p.name) + '">Detail →</button></div></div></article>';

        }).join('');

        $('categoryList').value = activeCategory;

    };

    const refresh = () => {
        limit = 18;
        render();
    };

    function scrollCatalog() {
        document.getElementById('katalog').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }

    function reset() {

        activeCategory = 'all';
        Object.assign(state, {
            query: '',
            collection: 'all',
            launch: 'all',
            sort: 'default'
        });

        $('shopSearch').value = '';
        $('collectionFilter').value = 'all';
        $('launchFilter').value = 'all';
        $('sortShop').value = 'default';
        refresh();

    }

    function selectCollection(theme) {
        reset();
        state.collection = theme;
        $('collectionFilter').value = theme;
        refresh();
        scrollCatalog();
    }

    function selectJanuary() {
        reset();
        state.launch = 'jan';
        $('launchFilter').value = 'jan';
        refresh();
        scrollCatalog();
    }

    const buildOptions = (arr, selected) => arr.map(v => '<option value="' + esc(v) + '"' + (selected === v ? ' selected' : '') + '>' + esc(v) + '</option>').join('');

    $('collectionFilter').innerHTML += '<optgroup label="Hlavní kolekce">' + buildOptions(themes.slice(0, 5)) + '</optgroup><optgroup label="Dvanáct biomů">' + buildOptions(biomeNames) + '</optgroup>' + biomes.map(b => '<optgroup label="Kmeny – ' + esc(b.name) + '">' + buildOptions(b.tribes) + '</optgroup>').join('');

    $('biomeCollections').innerHTML = biomes.map(b => '<button type="button" class="biome-tile" data-collection="' + esc(b.name) + '" style="--biome-img:url(' + b.image + ')"><strong>' + esc(b.name) + '</strong><small>' + esc(b.type) + '</small></button>').join('');

    if (art.piluin) $('piluinCollectionArt').innerHTML = art.piluin;

    $('heroProductCount').textContent = products.length;

    renderCategories();
    const tile = p => '<button type="button" class="annual-item" data-product="'+esc(p.id)+'">'+displayArt(p,p.theme)+'<span class="annual-item-text"><strong>'+esc(p.name)+'</strong><span>'+esc(money(p))+'</span><small>Orientační cena</small></span></button>';
    $('annualNew').innerHTML=products.filter(p=>p.january).map(tile).join('');
    $('annualFeatured').innerHTML=products.filter(p=>featuredIds.has(p.id)).map(tile).join('');
    const y = $('annualYear');
    y.addEventListener('change',()=>{$('annual2027').hidden=y.value!=='2027';$('annualEmpty').hidden=y.value==='2027';});
    document.querySelectorAll('[data-catalog-view]').forEach(button=>button.addEventListener('click',()=>{
        reset();state.launch=button.dataset.catalogView;$('launchFilter').value=state.launch;refresh();scrollCatalog();
    }));
    $('rocni-katalog').addEventListener('click',e=>{const btn=e.target.closest('[data-product]');if(btn)openProduct(btn.dataset.product);});
    render();

    // Local demo shopping cart; no order is submitted or sent anywhere.

    const isValidLine = l => l && productMap[l.id] && variants(productMap[l.id]).includes(l.variant) && Number.isInteger(l.qty) && l.qty > 0 && l.qty <= 99;

    try {

        const stored = localStorage.getItem(storageKey);

        if (stored) {
            const raw = JSON.parse(stored);
            if (Array.isArray(raw)) cart = raw.filter(isValidLine);
        }
        else {

            const legacy = JSON.parse(localStorage.getItem('antiros-demo-kosik-v1') || '{}');

            for (const [id, qty] of Object.entries(legacy)) if (productMap[id] && Number.isInteger(qty) && qty > 0) cart.push({
                id,
                variant: variants(productMap[id])[0],
                qty: Math.min(99, qty)
            });

        }

    } catch { }

    const saveCart = () => {
        try {
            localStorage.setItem(storageKey, JSON.stringify(cart));
        } catch { }
    };

    function notify(message) {

        $('shopToast').textContent = message;
        $('shopToast').hidden = false;
        clearTimeout(toastTimer);

        toastTimer = setTimeout(() => $('shopToast').hidden = true, 2400);

    }

    const renderCart = () => {

        $('shopCartCount').textContent = cart.reduce((n, l) => n + l.qty, 0);

        $('shopCartTotal').textContent = price(cart.reduce((n, l) => n + productMap[l.id].price * l.qty, 0));

        $('shopCartItems').innerHTML = cart.length ? cart.map((l, i) => {

            const p = productMap[l.id];

            return '<div class="cart-line"><div><strong>' + esc(p.name) + '</strong><p>Motiv: ' + esc(l.variant) + ' · ' + esc(money(p)) + '</p><div class="cart-line-controls"><button type="button" class="tiny-btn" data-line="' + i + '" data-delta="-1" aria-label="Ubrat kus">−</button><span>' + l.qty + '</span><button type="button" class="tiny-btn" data-line="' + i + '" data-delta="1" aria-label="Přidat kus">+</button><button type="button" class="text-link" data-remove="' + i + '">Odebrat</button></div></div><div class="cart-line-price">' + esc(price(p.price * l.qty)) + '</div></div>';

        }).join('') : '<div class="blank">V ukázkovém košíku zatím nic není.</div>';

    };

    function addToCart(p, variant, qty) {

        if (!variants(p).includes(variant)) return;

        qty = Math.min(99, Math.max(1, Math.floor(qty) || 1));

        const existing = cart.find(x => x.id === p.id && x.variant === variant);

        if (existing) existing.qty = Math.min(99, existing.qty + qty);
        else cart.push({
            id: p.id,
            variant,
            qty
        });

        saveCart();
        renderCart();
        notify('Přidáno do ukázkového košíku.');

    }

    function openProduct(id) {

        const p = productMap[id];
        if (!p) return;

        detailProduct = p;

        const vs = variants(p), selected = vs.includes(state.collection) ? state.collection : vs[0];

        $('productDetail').innerHTML = '<div class="detail-layout"><div id="detailArt">' + displayArt(p, selected) + '</div><div class="detail-content"><p class="shop-product-category">' + esc(catMap[p.category].name) + '</p><h2 id="productDialogTitle">' + esc(p.name) + '</h2><p>' + esc(p.description) + '</p><span class="detail-price">' + esc(money(p)) + '</span><p class="detail-notice">Orientační plánovaná cena · Nedostupné k objednání</p><form class="detail-form" id="detailForm"><label for="detailVariant" class="field-label">Motiv / kolekce</label><select class="field" id="detailVariant">' + buildOptions(vs, selected) + '</select><label class="field-label" for="detailQty">Počet (pouze ukázka)</label><div class="detail-quantity"><input class="field" id="detailQty" type="number" min="1" max="99" step="1" value="1" required></div><button class="btn" type="submit">Přidat do ukázkového košíku</button></form><p class="detail-notice">Žádná objednávka se nevytváří. </p><button class="btn" type="button" id="ant-interest">Uložit zájem</button><p class="detail-notice" id="ant-interest-status">Zájem se ukládá jen v tomto prohlížeči. Neodesílá se autorce.</p></div></div>';

        $('detailVariant').addEventListener('change', e => $('detailArt').innerHTML = displayArt(p, e.target.value));

        $('detailForm').addEventListener('submit', e => {
            e.preventDefault();
            addToCart(p, $('detailVariant').value, Number($('detailQty').value));
            $('productDialog').close();
        });

        const interestKey = 'ant-shop-interest-v1';
        const interest = $('ant-interest');
        const getInterest = () => {try {const value=JSON.parse(localStorage.getItem(interestKey)||'[]');return Array.isArray(value)?value:[]} catch(_) {return []}};
        const updateInterest = () => {const saved=getInterest().includes(id);interest.textContent=saved?'Odebrat zájem':'Uložit zájem';interest.setAttribute('aria-pressed',String(saved));};
        interest.addEventListener('click',()=>{try {const ids=getInterest();localStorage.setItem(interestKey,JSON.stringify(ids.includes(id)?ids.filter(x=>x!==id):[...ids,id]));updateInterest();}catch(_){$('ant-interest-status').textContent='Uložení se nezdařilo.';}});
        updateInterest();
        $('productDialog').showModal();

    }

    $('shopSearch').addEventListener('input', e => {
        state.query = e.target.value;
        refresh();
    });

    $('collectionFilter').addEventListener('change', e => {
        state.collection = e.target.value;
        refresh();
    });

    $('sortShop').addEventListener('change', e => {
        state.sort = e.target.value;
        refresh();
    });

    $('launchFilter').addEventListener('change', e => {
        state.launch = e.target.value;
        refresh();
    });

    $('resetShop').addEventListener('click', reset);

    $('loadMore').addEventListener('click', () => {
        limit += 18;
        render();
    });

    $('heroJanuary').addEventListener('click', selectJanuary);

    $('cardJanuary').addEventListener('click', selectJanuary);

    $('categoryList').addEventListener('change', e => {
        activeCategory = e.target.value;
        refresh();
    });

    document.querySelectorAll('[data-collection]').forEach(b => b.addEventListener('click', () => selectCollection(b.dataset.collection)));

    $('productGrid').addEventListener('click', e => {
        const b = e.target.closest('[data-product]');
        if (b) openProduct(b.dataset.product);
    });

    $('openShopCart').addEventListener('click', () => {
        $('shopCart').showModal();
    });

    document.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => $(b.dataset.close).close()));

    for (const d of document.querySelectorAll('.shop-dialog')) d.addEventListener('click', e => {
        if (e.target === d) {
            const r = d.getBoundingClientRect();
            if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close();
        }
    });

    $('shopCartItems').addEventListener('click', e => {

        const change = e.target.closest('[data-line]'), remove = e.target.closest('[data-remove]');

        if (change) {
            const idx = Number(change.dataset.line);
            if (!cart[idx]) return;
            cart[idx].qty = Math.min(99, cart[idx].qty + Number(change.dataset.delta));
            if (cart[idx].qty <= 0) cart.splice(idx, 1);
        }
        else if (remove) cart.splice(Number(remove.dataset.remove), 1); else return;

        saveCart();
        renderCart();

    });

    saveCart();
    renderCart();
    // Safe, narrowly scoped catalogue actions for the Piluin helper.

    window.ANTIROS_SHOP_GUIDE = {

        showCatalogue() {
            reset();
            scrollCatalog();
        },

        showJanuary: selectJanuary,

        showCollection(theme) {
            if (themes.includes(theme)) selectCollection(theme);
        },

        showCategory(id) {
            if (catMap[id]) {
                reset();
                activeCategory = id;
                refresh();
                scrollCatalog();
            }
        },

        search(query) {
            reset();
            state.query = String(query || '');
            $('shopSearch').value = state.query;
            refresh();
            scrollCatalog();
        },

        showProduct: openProduct,

        showCart() {
            if (!$('shopCart').open) $('shopCart').showModal();
        }

    };

    const params = new URLSearchParams(location.search);
    if (['2027','2028'].includes(params.get('rok'))) {y.value=params.get('rok');y.dispatchEvent(new Event('change'));}
    if (['jan','featured','later'].includes(params.get('vyber'))) {state.launch=params.get('vyber');$('launchFilter').value=state.launch;refresh();}
    if (themes.includes(params.get('kolekce'))) {state.collection=params.get('kolekce');$('collectionFilter').value=state.collection;refresh();}
    if (catMap[params.get('kategorie')]) {activeCategory=params.get('kategorie');refresh();}
    const initialProduct = params.get('produkt');

    if (initialProduct && productMap[initialProduct]) openProduct(initialProduct);
    else if (location.hash === '#kosik') $('shopCart').showModal();
})();
