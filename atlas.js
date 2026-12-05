(() => {
    const B = [
        {
            "name": "Şivrűa",
            "slug": "sivrua",
            "type": "Džungle",
            "color": "#65d6ac",
            "tribes": ["Eshavë", "Noruai", "Tëlyra"],
            "desc": "Hluboká džungle, husté koruny a nekonečná síť života.",
            "traits": "Srst; dlouhý ocas zakončený Kaeli; vysoké kotníky; netopýří uši; vlčí oči.",
            "status": "Potvrzený základ vzhledu",
            "img": "sivrua.webp",
            "index": 1
        },
        {
            "name": "Aqçuarïn",
            "slug": "aquarin",
            "type": "Oceán",
            "color": "#6cdce6",
            "tribes": ["Meïlë", "Oqîrra", "Uraqo"],
            "desc": "Oceánský biom, v němž je voda domovem i cestou.",
            "traits": "Šupiny; žábry; ploutve na předloktích; dlouhá ocasní ploutev s Kaeli; blány mezi prsty; rybí uši a žraločí oči.",
            "status": "Potvrzený základ vzhledu",
            "img": "aquarin.webp",
            "index": 2
        },
        {
            "name": "Shaqaar",
            "slug": "shaqaar",
            "type": "Poušť",
            "color": "#f6bb80",
            "tribes": ["Aşurë", "Khevai", "Atąro"],
            "desc": "Suché a sluncem prohřáté pláně i pásy dun.",
            "traits": "Krátká tvrdá srst; krátký ocas s Kaeli; šakalí uši a liščí oči.",
            "status": "Potvrzený základ vzhledu",
            "img": "shaqaar.webp",
            "index": 3
        },
        {
            "name": "Luravai",
            "slug": "luravai",
            "type": "Létající ostrovy",
            "color": "#c8b5f2",
            "tribes": ["Påmyrė", "Alqëri", "Awyarai"],
            "desc": "Ostrovy roztroušené vysoko nad zemí.",
            "traits": "Peří; hustá křídla; plachticí membrány mezi tělem a horními končetinami; dlouhý ocas s Kaeli; dlouhé ptačí nohy; orlí oči.",
            "status": "Potvrzený základ vzhledu",
            "img": "luravai.webp",
            "index": 4
        },
        {
            "name": "Muruven",
            "slug": "muruven",
            "type": "Mokřady",
            "color": "#83c8a9",
            "tribes": ["Evrashi", "Talumo", "Nqavë"],
            "desc": "Zatopené lesy, tůně, bažiny a mělká voda.",
            "traits": "Tvrdé šupiny; žábry; ploutve na předloktích; dlouhá ocasní ploutev s Kaeli; nohy s blánami; menší aligátoří oči a uši.",
            "status": "Potvrzený základ vzhledu",
            "img": "muruven.webp",
            "index": 5
        },
        {
            "name": "Vhalmir",
            "slug": "vhalmir",
            "type": "Led",
            "color": "#b6e5f6",
            "tribes": ["Qirnau", "Sëlyon", "Avrûq"],
            "desc": "Mrazivé krajiny a ledové plochy.",
            "traits": "Hustá srst a adaptace na chlad; podrobnější anatomické detaily budou doplněny po schválení.",
            "status": "Částečně potvrzeno",
            "img": "vhalmir.webp",
            "index": 6
        },
        {
            "name": "Møthaña",
            "slug": "mothana",
            "type": "Hory",
            "color": "#b5c1d1",
            "tribes": ["Ravësh", "Onqari", "Tëlqû"],
            "desc": "Horský biom vystavený výškám a prudkým změnám počasí.",
            "traits": "Původní podoba tohoto biomu byla určena k revizi; nové anatomické detaily nejsou schváleny.",
            "status": "Čeká na revizi",
            "img": "mothana.webp",
            "index": 7
        },
        {
            "name": "Velrahn",
            "slug": "velrahn",
            "type": "Jeskyně",
            "color": "#bc9ae6",
            "tribes": ["Umorë", "Qeïsha", "Varnu"],
            "desc": "Jeskynní soustavy a rozlehlé podzemní prostory.",
            "traits": "Detailní adaptace místních Ayru jsou zatím rozpracované.",
            "status": "Rozpracováno",
            "img": "velrahn.webp",
            "index": 8
        },
        {
            "name": "Ishvara",
            "slug": "ishvara",
            "type": "Tropické ostrovy",
            "color": "#81e3c6",
            "tribes": ["Lomai", "Eshqë", "Pavûra"],
            "desc": "Teplé ostrovní krajiny obklopené vodou.",
            "traits": "Detailní adaptace místních Ayru jsou zatím rozpracované.",
            "status": "Rozpracováno",
            "img": "ishvara.webp",
            "index": 9
        },
        {
            "name": "Dravari",
            "slug": "dravari",
            "type": "Planiny",
            "color": "#f2ce7d",
            "tribes": ["Sëranu", "Wertuû", "Pawmia"],
            "desc": "Otevřené travnaté pláně a obzor bez konce.",
            "traits": "Detailní adaptace místních Ayru jsou zatím rozpracované.",
            "status": "Rozpracováno",
            "img": "dravari.webp",
            "index": 10
        },
        {
            "name": "Tzhorin",
            "slug": "tzhorin",
            "type": "Vulkanismus",
            "color": "#f18d76",
            "tribes": ["Haoru", "Ishnëq", "Kavûri"],
            "desc": "Vulkanické útvary, krátery a rozžhavená krajina.",
            "traits": "Detailní adaptace místních Ayru jsou zatím rozpracované.",
            "status": "Rozpracováno",
            "img": "tzhorin.webp",
            "index": 11
        },
        {
            "name": "Veyran",
            "slug": "veyran",
            "type": "Větrné stepi",
            "color": "#b2d9ec",
            "tribes": ["Savaï", "Përona", "Yarqel"],
            "desc": "Otevřená step, kterou neustále tvaruje vítr.",
            "traits": "Detailní adaptace místních Ayru jsou zatím rozpracované.",
            "status": "Rozpracováno",
            "img": "veyran.webp",
            "index": 12
        }
    ];
    const bySlug = Object.fromEntries(B.map(x => [x.slug, x]));
    const svg = document.getElementById('atlasSvg'), world = document.getElementById('world'), detail = document.getElementById('atlasDetail');
    let z = 1, px = 0, py = 0, start = null, moved = false, selected = 'sivrua';
    const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
    const esc = s => s.replace(/[&<>"']/g, c => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[c]));
    function apply() {
        world.setAttribute('transform', `translate(${px} ${py}) scale(${z})`);
    }
    function zoom(change) {
        const nz = clamp(z * change, 1, 3);
        let cx = 500, cy = 300;
        px = cx - (cx - px) * nz / z;
        py = cy - (cy - py) * nz / z;
        z = nz;
        limit();
        apply();
    }
    function limit() {
        px = clamp(px, 1000 * (1 - z), 0);
        py = clamp(py, 600 * (1 - z), 0)
    }
    function choose(slug) {
        const b = bySlug[slug];
        if (!b) return;
        selected = slug;
        svg.querySelectorAll('.map-pin').forEach(p => p.classList.toggle('is-selected', p.dataset.biom === slug));
        document.querySelectorAll('[data-select]').forEach(p => p.setAttribute('aria-pressed', String(p.dataset.select === slug)));
        detail.innerHTML = `<img src="${b.img}" alt="Ilustrace biomu ${esc(b.name)}"><p class="eyebrow">${String(b.index).padStart(2, '0')} / 12 · ${esc(b.type)}</p><h2>${esc(b.name)}</h2><p>${esc(b.desc)}</p><h3>Tři místní kmeny</h3><p>${b.tribes.map(esc).join(' · ')}</p><a class="btn" href="${b.slug}.html">Otevřít profil →</a>`;
    }
    document.getElementById('zoomIn').addEventListener('click', () => zoom(1.35));
    document.getElementById('zoomOut').addEventListener('click', () => zoom(1 / 1.35));
    document.getElementById('zoomReset').addEventListener('click', () => {
        z = 1;
        px = 0;
        py = 0;
        apply()
    });
    const svgPoint = (clientX, clientY) => {
        let r = svg.getBoundingClientRect();
        return {
            x: (clientX - r.left) * 1000 / r.width,
            y: (clientY - r.top) * 600 / r.height
        };
    };
    svg.addEventListener('pointerdown', e => {
        if (e.button !== 0) return;
        let p = svgPoint(e.clientX, e.clientY);
        start = {
            x: p.x,
            y: p.y,
            px,
            py
        };
        moved = false;
        svg.setPointerCapture(e.pointerId)
    });
    svg.addEventListener('pointermove', e => {
        if (!start) return;
        let p = svgPoint(e.clientX, e.clientY), dx = p.x - start.x, dy = p.y - start.y;
        if (Math.hypot(dx, dy) > 5) moved = true;
        if (moved) {
            px = start.px + dx;
            py = start.py + dy;
            limit();
            apply()
        }
    });
    svg.addEventListener('pointerup', e => {
        if (!start) return;
        const wasMoved = moved;
        start = null;
        if (!wasMoved) {
            const pin = e.target.closest('.map-pin');
            if (pin) choose(pin.dataset.biom)
        }
    });
    svg.addEventListener('pointercancel', () => {
        start = null
    });
    svg.addEventListener('keydown', e => {
        const pin = e.target.closest('.map-pin');
        if (pin && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            choose(pin.dataset.biom)
        } else if (e.target === svg) {
            if (e.key === '+') zoom(1.2);
            if (e.key === '-') zoom(1 / 1.2)
        }
    });
    svg.addEventListener('wheel', e => {
        if (!e.ctrlKey) return;
        e.preventDefault();
        zoom(e.deltaY < 0 ? 1.12 : 1 / 1.12)
    }, { passive: false });
    document.getElementById('mapList').addEventListener('click', e => {
        const b = e.target.closest('[data-select]');
        if (b) choose(b.dataset.select)
    });
    const query = new URLSearchParams(location.search).get('biom');
    choose(query && bySlug[query] ? query : 'sivrua');
    apply();
})();
