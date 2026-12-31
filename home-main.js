/* Antirōs — encyclopedia and home interactions. The background is handled by ant-background-v2.js. */
(() => {
    'use strict';
    const details=document.getElementById('solarDetails');
    details?.addEventListener('toggle',()=>{
        const host=document.getElementById('solarHost');
        if(details.open && !host.querySelector('iframe')){
            const f=document.createElement('iframe');f.src='tharkael-animace.html';
            f.title='Soustava Thar’kael';f.loading='lazy';host.append(f);
        } else if(!details.open) host.replaceChildren();
    });
    // ===== Atlas, encyclopedia and 36 tribe detail pages =====

    const loreBiomes = [
        {
            "name": "Şivrűa",
            "type": "Džungle",
            "tribes": ["Eshavë", "Noruai", "Tëlyra"],
            "desc": "Lesy a spleť živých korun, kde Ayru mají srst, netopýří uši, vlčí oči a dlouhý ocas s Kaeli.",
            "glyph": "🌿",
            "color": "#8fcda2"
        },
        {
            "name": "Aqçuarïn",
            "type": "Oceán",
            "tribes": ["Meïlë", "Oqîrra", "Uraqo"],
            "desc": "Podmořský svět, jehož Ayru nesou šupiny, žábry, ploutve a dlouhou ocasní ploutev s Kaeli.",
            "glyph": "≈",
            "color": "#82dcdf"
        },
        {
            "name": "Shaqaar",
            "type": "Poušť",
            "tribes": ["Aşurë", "Khevai", "Atąro"],
            "desc": "Pouštní oblast. Zdejší Ayru mají krátkou tvrdou srst, šakalí uši, liščí oči a krátký ocas s Kaeli.",
            "glyph": "☀",
            "color": "#f0c390"
        },
        {
            "name": "Luravai",
            "type": "Létající ostrovy",
            "tribes": ["Påmyrė", "Alqëri", "Awyarai"],
            "desc": "Krajina zavěšená ve výšinách. Ayru mají peří, křídla, plachticí membrány a dlouhý ocas s Kaeli.",
            "glyph": "✧",
            "color": "#cab7f1"
        },
        {
            "name": "Muruven",
            "type": "Mokřady",
            "tribes": ["Evrashi", "Talumo", "Nqavë"],
            "desc": "Mokřady a bažiny; Ayru zde mají tvrdé šupiny, žábry, ploutve a dlouhé nohy s blánami.",
            "glyph": "♒",
            "color": "#8dc6ac"
        },
        {
            "name": "Vhalmir",
            "type": "Ledová krajina",
            "tribes": ["Qirnau", "Sëlyon", "Avrûq"],
            "desc": "Ledová země. Místní Ayru jsou přizpůsobeni chladu a nesou hustou srst.",
            "glyph": "❄",
            "color": "#b5deef"
        },
        {
            "name": "Møthaña",
            "type": "Hory",
            "tribes": ["Ravësh", "Onqari", "Tëlqû"],
            "desc": "Horský biom vystavený výškám a prudkým změnám počasí.",
            "glyph": "△",
            "color": "#b7bed5"
        },
        {
            "name": "Velrahn",
            "type": "Jeskyně",
            "tribes": ["Umorë", "Qeïsha", "Varnu"],
            "desc": "Jeskynní biom tajemných hlubin.",
            "glyph": "◇",
            "color": "#c2a0df"
        },
        {
            "name": "Ishvara",
            "type": "Tropické ostrovy",
            "tribes": ["Lomai", "Eshqë", "Pavûra"],
            "desc": "Tropické ostrovy Antirōsu.",
            "glyph": "❀",
            "color": "#88dcbe"
        },
        {
            "name": "Dravari",
            "type": "Planiny",
            "tribes": ["Sëranu", "Wertuû", "Pawmia"],
            "desc": "Široké planiny Antirōsu.",
            "glyph": "✺",
            "color": "#d4d29a"
        },
        {
            "name": "Tzhorin",
            "type": "Vulkanická krajina",
            "tribes": ["Haoru", "Ishnëq", "Kavûri"],
            "desc": "Vulkanický biom.",
            "glyph": "♨",
            "color": "#e7aa85"
        },
        {
            "name": "Veyran",
            "type": "Větrné stepi",
            "tribes": ["Savaï", "Përona", "Yarqel"],
            "desc": "Větrné stepi Antirōsu.",
            "glyph": "〰",
            "color": "#a3cee0"
        }
    ];

    const loreCreatures = [{
        "name": "Piluin",
        "kind": "Posvátný tvor",
        "status": "Záznam kánonu",
        "desc": "Roztomilý tvor s modrozelenou srstí a listy, špičatými oušky a dvěma tykadly se zářícími kuličkami. Bez ocasu.",
        "home": "Şivrűa",
        "glyph": "✦",
        "group": "canon"
    }];

    const tribeEntries = loreBiomes.flatMap((biome, biomeIndex) => biome.tribes.map((name, index) => ({
        name,
        biomeIndex,
        index
    })))

    const loreDialog = document.getElementById('loreDialog');

    const loreContent = document.getElementById('loreContent');

    let loreReturn = '#biomy';

    let selectedBiome = 0;

    const esc = s => String(s).replace(/[&<>"']/g, c => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[c]));

    const normal = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('cs');

    const tribeByName = name => tribeEntries.find(t => t.name === name);

    const biomeByName = name => loreBiomes.findIndex(b => b.name === name);

    function chooseBiome(index) {

        if (!Number.isInteger(index) || index < 0 || index >= loreBiomes.length) return;

        selectedBiome = index;
        const b = loreBiomes[index];

        if (!document.getElementById('mapNum')) return;

        document.getElementById('mapNum').textContent = `BIOM ${String(index + 1).padStart(2, '0')} / 12`;

        document.getElementById('mapName').textContent = b.name;

        document.getElementById('mapType').textContent = b.type;

        document.getElementById('mapDescription').textContent = b.desc;

        const tribeBox = document.getElementById('mapTribes');
        tribeBox.replaceChildren();

        b.tribes.forEach(name => {
            const el = document.createElement('button');
            el.type = 'button';
            el.textContent = name;
            el.addEventListener('click', () => openLore('kmen', name));
            tribeBox.append(el)
        });

        document.querySelectorAll('.map-pin').forEach(pin => {
            const active = Number(pin.dataset.biome) === index;
            pin.classList.toggle('is-active', active);
            pin.setAttribute('aria-pressed', String(active));
        });

    }

    document.querySelectorAll('.map-pin').forEach(btn => btn.addEventListener('click', () => chooseBiome(Number(btn.dataset.biome))));

    document.querySelectorAll('.biome-card').forEach(btn => btn.addEventListener('click', () => openLore('biom', loreBiomes[Number(btn.dataset.biome)].name)));

    document.getElementById('openBiomeDetail')?.addEventListener('click', () => openLore('biom', loreBiomes[selectedBiome].name));

    chooseBiome(0);
    // Render and filter 36 canonical tribe names.

    const tribeGrid = document.getElementById('tribesGrid'), tribeSelect = document.getElementById('tribeBiome'), tribeSearch = document.getElementById('tribeSearch');

    loreBiomes.forEach((b, i) => {
        const opt = document.createElement('option');
        opt.value = String(i);
        opt.textContent = `${b.name} · ${b.type}`;
        tribeSelect.append(opt)
    });

    tribeGrid.innerHTML = tribeEntries.map((t, i) => {
        const b = loreBiomes[t.biomeIndex];
        return `<button type="button" class="tribe-card" data-tribe="${esc(t.name)}" style="--tribe-color:${b.color}"><span class="tribe-number">KMEN ${String(i + 1).padStart(2, '0')} / 36</span><span class="tribe-glyph" aria-hidden="true">${esc(b.glyph)}</span><strong>${esc(t.name)}</strong><span class="tribe-home">${esc(b.name)} · ${esc(b.type)}</span><span class="tribe-go" aria-hidden="true">↗</span></button>`
    }).join('');

    tribeGrid.addEventListener('click', e => {
        const btn = e.target.closest('[data-tribe]');
        if (btn) openLore('kmen', btn.dataset.tribe)
    });

    function filterTribes() {
        const q = normal(tribeSearch.value.trim());
        const selected = tribeSelect.value;
        let visible = 0;
        tribeGrid.querySelectorAll('[data-tribe]').forEach(btn => {
            const t = tribeByName(btn.dataset.tribe), b = loreBiomes[t.biomeIndex];
            const show = (selected === 'all' || Number(selected) === t.biomeIndex) && (!q || normal(`${t.name} ${b.name} ${b.type}`).includes(q));
            btn.hidden = !show;
            if (show) visible++
        });
        document.getElementById('tribeCount').textContent = `${visible} / 36`;
        document.getElementById('tribeEmpty').hidden = visible !== 0;
    }

    tribeSearch.addEventListener('input', filterTribes);
    tribeSelect.addEventListener('change', filterTribes);
    // Creature records: the Piluin is canon; other entries are explicitly unapproved concepts.

    const creatureGrid = document.getElementById('creaturesGrid');

    const creatureColors = ['#89e5c4', '#9bcaa5', '#c6b3ed', '#80d3d6', '#c4b9ed', '#edc39a'];

    creatureGrid.innerHTML = loreCreatures.map((c, i) => `<button type="button" class="creature-card" data-creature="${i}" data-group="${c.group}" style="--creature-color:${creatureColors[i]};--creature-glow:${creatureColors[i]}50"><span class="creature-art"><span class="creature-symbol" aria-hidden="true">${esc(c.glyph)}</span></span><span class="creature-body"><span class="creature-sub">${esc(c.home)} · ${esc(c.kind)}</span><h3>${esc(c.name)}</h3><p>${esc(c.desc)}</p><span class="creature-link">Otevřít záznam ↗</span></span></button>`).join('');
    // Preserve the original Piluin bestiary illustration independently of the shop.

    const pilArt = creatureGrid.querySelector('[data-creature="0"] .creature-symbol');

    if (pilArt) pilArt.outerHTML = `<svg viewBox="0 0 260 220" role="img" aria-label="Piluin s dvěma tykadly a zářícími kuličkami"><defs><radialGradient id="bestPilBody"><stop stop-color="#b1f1c9"/><stop offset=".65" stop-color="#75c5b4"/><stop offset="1" stop-color="#3b8f96"/></radialGradient><filter id="bestSoftGlow"><feGaussianBlur stdDeviation="5"/></filter></defs><ellipse cx="130" cy="199" rx="73" ry="12" fill="#030c14" opacity=".33"/><path d="M96 70Q82 36 83 23M163 70q18-35 14-47" stroke="#5bcbb9" stroke-width="9" stroke-linecap="round"/><circle cx="83" cy="20" r="12" fill="#aaffdb" filter="url(#bestSoftGlow)" opacity=".7"/><circle cx="177" cy="20" r="12" fill="#b4fff0" filter="url(#bestSoftGlow)" opacity=".7"/><circle cx="83" cy="20" r="8" fill="#dcfff0"/><circle cx="177" cy="20" r="8" fill="#dcfff0"/><path d="M70 104 40 50l60 22M190 104l30-54-60 22" fill="#58b4a3" stroke="#7fe0bd" stroke-width="4"/><path d="M77 89 54 64l42 21m89 4 21-25-42 21" fill="#badbb8"/><ellipse cx="130" cy="131" rx="78" ry="69" fill="url(#bestPilBody)" stroke="#89ddc1" stroke-width="3"/><path d="M77 162q-36 2-37 22c2 18 27 13 44 0m99-22q35 0 38 20c-1 16-25 14-45 1" fill="#63bca9" stroke="#4ba692" stroke-width="3"/><ellipse cx="98" cy="132" rx="8" ry="11" fill="#102c3a"/><ellipse cx="161" cy="132" rx="8" ry="11" fill="#102c3a"/><circle cx="101" cy="128" r="2.7" fill="#fff"/><circle cx="164" cy="128" r="2.7" fill="#fff"/><path d="M122 149q8 9 16 0" stroke="#246766" stroke-width="3" stroke-linecap="round"/><ellipse cx="81" cy="150" rx="13" ry="6" fill="#f7b4af" opacity=".43"/><ellipse cx="177" cy="150" rx="13" ry="6" fill="#f7b4af" opacity=".43"/><path d="M92 190q-10 16-23 8m99-8q10 16 23 8" stroke="#8cdec2" stroke-width="9" stroke-linecap="round"/><path d="M128 69q-12 30-30 24l-6-19m44-1q26 21 39 13l-5-18" fill="#56ac89" opacity=".7"/></svg>`;

    creatureGrid.addEventListener('click', e => {
        const btn = e.target.closest('[data-creature]');
        if (btn) openLore('tvor', loreCreatures[Number(btn.dataset.creature)].name)
    });

    document.querySelectorAll('[data-bestiary]').forEach(btn => btn.addEventListener('click', () => {
        document.querySelectorAll('[data-bestiary]').forEach(x => x.setAttribute('aria-pressed', String(x === btn)));
        creatureGrid.querySelectorAll('[data-group]').forEach(card => card.hidden = btn.dataset.bestiary !== 'all' && btn.dataset.bestiary !== card.dataset.group)
    }));

    function loreMarkup(kind, name) {

        if (kind === 'biom') {

            const i = biomeByName(name);
            if (i < 0) return null;
            const b = loreBiomes[i];

            return `<div class="lore-rune" aria-hidden="true">${esc(b.glyph)}</div><p class="lore-subtitle">Atlas Antirōsu / biom ${String(i + 1).padStart(2, '0')} z 12</p><h2 id="loreTitle">${esc(b.name)}</h2><p class="map-type">${esc(b.type)}</p><p>${esc(b.desc)}</p><h3>Tři místní kmeny</h3><div class="lore-chiprow">${b.tribes.map(n => `<button type="button" class="lore-chip" data-lore-tribe="${esc(n)}">${esc(n)} ↗</button>`).join('')}</div>`;

        }

        if (kind === 'kmen') {

            const t = tribeByName(name);
            if (!t) return null;
            const b = loreBiomes[t.biomeIndex];

            return `<div class="lore-rune" aria-hidden="true">${esc(b.glyph)}</div><p class="lore-subtitle">Kronika Ayru / kmen ${String(tribeEntries.indexOf(t) + 1).padStart(2, '0')} z 36</p><h2 id="loreTitle">${esc(t.name)}</h2><p class="map-type">${esc(b.name)} · ${esc(b.type)}</p><p>Kmen <strong>${esc(t.name)}</strong> patří mezi tři kmeny biomu ${esc(b.name)}. Ayru tohoto biomu sdílejí přírodní prostředí a základní biologické adaptace popsané v atlasu.</p><h3>Domovský biom</h3><p>${esc(b.desc)}</p><button class="lore-chip" type="button" data-lore-biome="${esc(b.name)}">Otevřít biom ${esc(b.name)} ↗</button>`;

        }

        if (kind === 'tvor') {

            const c = loreCreatures.find(x => x.name === name);
            if (!c) return null;

            return `<div class="lore-rune" aria-hidden="true">${esc(c.glyph)}</div><p class="lore-subtitle">Bestiář Antirōsu</p><h2 id="loreTitle">${esc(c.name)}</h2><p class="map-type">${esc(c.kind)} · ${esc(c.home)}</p><p>${esc(c.desc)}</p>`;

        }

        return null;

    }

    function openLore(kind, name, fromHash = false) {

        const html = loreMarkup(kind, name);
        if (!html) return;

        loreReturn = kind === 'kmen' ? '#kmeny' : kind === 'tvor' ? '#bestiar' : '#biomy';

        loreContent.innerHTML = html;

        if (!loreDialog.open) loreDialog.showModal();

        loreContent.scrollTop = 0;

        if (!fromHash) {
            const key = `${kind}/${encodeURIComponent(name)}`;
            if (location.hash.slice(1) !== key) history.pushState(null, '', `#${key}`)
        }

    }

    loreContent.addEventListener('click', e => {
        const t = e.target.closest('[data-lore-tribe]'), b = e.target.closest('[data-lore-biome]');
        if (t) openLore('kmen', t.dataset.loreTribe); else if (b) openLore('biom', b.dataset.loreBiome)
    });

    document.getElementById('loreClose').addEventListener('click', () => loreDialog.close());

    loreDialog.addEventListener('click', e => {
        if (e.target === loreDialog) loreDialog.close()
    });

    loreDialog.addEventListener('close', () => {
        if (/^(biom|kmen|tvor)\//.test(location.hash.slice(1))) history.replaceState(null, '', loreReturn)
    });

    function handleDeepLink() {
        const raw = decodeURIComponent(location.hash.slice(1));
        const match = raw.match(/^(biom|kmen|tvor)\/(.+)$/);
        if (match) openLore(match[1], match[2], true); else if (loreDialog.open) loreDialog.close();
    }

    window.addEventListener('hashchange', handleDeepLink);

    handleDeepLink();

})();
