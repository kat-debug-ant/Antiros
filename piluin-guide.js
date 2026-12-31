/* Piluin – lokální, pravidly řízený průvodce e-shopu. Bez odesílání zpráv nebo AI API. */
(() => {

    'use strict';

    const data = window.ANTIROS_SHOP;

    const guide = window.ANTIROS_SHOP_GUIDE;

    if (!data || !guide || document.querySelector('.piluin-widget')) return;

    const { products, categories, biomes } = data;

    const norm = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’'–-]/g, ' ').replace(/\s+/g, ' ').trim();

    const money = n => new Intl.NumberFormat('cs-CZ', {
        style: 'currency',
        currency: 'CZK',
        maximumFractionDigits: 0
    }).format(n);

    const el = (name, cls, text) => {
        const e = document.createElement(name);
        if (cls) e.className = cls;
        if (text !== undefined) e.textContent = text;
        return e;
    };

    const widget = el('div', 'piluin-widget');

    widget.innerHTML = `
    <section class="piluin-panel" id="piluinPanel" aria-labelledby="piluinTitle" role="dialog" aria-modal="false" hidden>
      <header class="piluin-head">
        <img class="piluin-avatar" src="piluin-guide.webp" alt="">
        <div class="piluin-heading"><strong id="piluinTitle">Piluin</strong><small><span class="piluin-online-dot"></span> Průvodce světem Antirōs</small></div>
        <button class="piluin-close" type="button" aria-label="Zavřít Piluina">×</button>
      </header>
      <div class="piluin-chat" role="log" aria-live="polite" aria-label="Rozhovor s Piluinem"></div>
      <div class="piluin-form-wrap">
        <form class="piluin-form">
          <input class="piluin-input" type="text" maxlength="160" aria-label="Napiš otázku pro Piluina" placeholder="Např. dárek do 300 Kč…">
          <button type="submit" class="piluin-send" aria-label="Odeslat otázku" disabled>➤</button>
        </form>
        <p class="piluin-disclaimer">Jednoduchý interaktivní průvodce · bez AI a odesílání zpráv.</p>
      </div>
    </section>
    <button class="piluin-launch" type="button" aria-label="Otevřít pomocníka Piluina" aria-controls="piluinPanel" aria-expanded="false">
      <span class="piluin-prompt" aria-hidden="true">Ahoj! Pomůžu ti najít poklad. ✨</span>
      <img src="piluin-guide.webp" alt="">
      <span class="piluin-launch-label">✦ Piluin · Pomocník</span>
    </button>`;

    document.body.append(widget);

    const panel = widget.querySelector('.piluin-panel'), launch = widget.querySelector('.piluin-launch'), closeButton = widget.querySelector('.piluin-close');

    const log = widget.querySelector('.piluin-chat'), input = widget.querySelector('.piluin-input'), form = widget.querySelector('.piluin-form'), send = widget.querySelector('.piluin-send');

    const scrollLog = () => {
        log.scrollTop = log.scrollHeight;
    };

    function message(text, from = 'piluin') {
        const n = el('div', 'piluin-message' + (from === 'user' ? ' user' : ''), text);
        log.append(n);
        scrollLog();
    }

    function buttons(items) {

        const row = el('div', 'piluin-quick');

        for (const [label, action] of items) {
            const b = el('button', 'piluin-action', label);
            b.type = 'button';
            b.addEventListener('click', action);
            row.append(b);
        }

        log.append(row);
        scrollLog();

    }

    function toggle(open, focus = true) {

        panel.hidden = !open;
        launch.setAttribute('aria-expanded', String(open));

        launch.setAttribute('aria-label', open ? 'Zavřít pomocníka Piluina' : 'Otevřít pomocníka Piluina');

        if (open) {
            if (!log.childNodes.length) welcome();
            requestAnimationFrame(() => {
                scrollLog();
                if (focus) closeButton.focus();
            });
        }
        else if (focus) launch.focus();

    }

    const action = (fn) => {
        toggle(false, false);
        fn();
    };

    function productSuggestions(matches, heading) {

        message(heading);

        const list = el('div', 'piluin-product-list');

        for (const p of matches.slice(0, 4)) {

            const b = el('button', 'piluin-product');
            b.type = 'button';

            b.append(el('span', '', p.name), el('span', '', p.priceLabel || money(p.price)));

            b.addEventListener('click', () => action(() => guide.showProduct(p.id)));
            list.append(b);

        }

        log.append(list);
        scrollLog();

    }

    function welcome() {

        message('Ahoj, poutníku! ✨ Jsem Piluin, malý průvodce Antirōsem. Rád ti pomůžu najít něco krásného v našem budoucím obchodě. Co spolu prozkoumáme?');

        mainMenu();

    }

    function mainMenu() {

        buttons([

            ['✦ Kolekce na leden', () => answer('Co chystáte v lednu?')],

            ['❋ Piluin kolekce', () => answer('Chci kolekci Piluin')],

            ['◈ Biomy a kmeny', () => answer('Jaké máte biomy a kmeny?')],

            ['🎁 Tip na dárek', () => answer('Doporuč mi dárek')],

            ['▱ Můj košík', () => answer('Ukaž mi košík')],

            ['ⓘ Dostupnost produktů', () => answer('Můžu už objednávat?')]

        ]);

    }

    const words = {

        digital: ['digital', 'tapet', 'emotik', 'discord', 'slovnik', 'overlay', 'online', 'stahnout'],

        papir: ['papir', 'samolep', 'zalozk', 'plakat', 'pohlednic', 'diar', 'zapisnik'],

        obleceni: ['oblec', 'trick', 'mikin', 'ponoz', 'teplak', 'bunda', 'cepice'],

        tasky: ['task', 'batoh', 'kabelk', 'penezenk', 'ledvink'],

        plys: ['plysak', 'plysov', 'plys', 'hrack'],

        sber: ['figurk', 'sberatel', 'klicenk', 'magnet', 'plack', 'odznak'],

        sperky: ['sperk', 'naram', 'prsten', 'nausnic', 'nahrdel', 'amulet'],

        domov: ['domac', 'polstar', 'deka', 'povlec', 'lamp', 'obraz', 'rucnik'],

        kuchyn: ['hrnek', 'hrnky', 'sklenic', 'nado', 'talir', 'miska', 'podtacek', 'termo'],

        tech: ['herni prislusen', 'podlozk', 'telefon', 'mobil', 'usb', 'sluchat'],

        knihy: ['knih', 'encyklop', 'besti', 'roman', 'komik', 'artbook', 'atlas'],

        hry: ['deskov', 'karetni hr', 'puzzle', 'pexeso', 'kostk', 'stolni hr'],

        vune: ['svick', 'difuze', 'vosk', 'bytov vune'],

        kosmetika: ['kosmetik', 'parfem', 'balzam', 'krem', 'sampon', 'peeling', 'mydlo'],

        jidlo: ['potrav', 'napoj', 'caj', 'kav', 'cokolad', 'med'],

        cosplay: ['cosplay', 'kostym', 'usi ayru', 'ocas ayru', 'maska'],

        limit: ['limitovan', 'darkov', 'advent', 'mystery'],

        media: ['videoh', 'pc hra', 'mobilni hra', 'album', 'audioknih', 'rpg hra']

    };

    function answer(raw) {

        const q = norm(raw);
        if (!q) return;

        message(raw, 'user');

        const budgetMatch = q.match(/(?:do|max(?:imalne)?|pod|rozpocet|under|up to|budget)\s*(\d[\d\s]*)\s*(?:kc|korun|czk)?/);

        const budget = budgetMatch ? Number(budgetMatch[1].replace(/\s/g, '')) : null;

        const exactTheme = [...biomes.map(b => b.name), ...biomes.flatMap(b => b.tribes), 'Nyvarë', 'Thar’kael', 'Ayru'].find(t => new RegExp('(?:^|\\s)' + norm(t).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?:$|\\s|[?.!,])').test(q));

        const cat = categories.find(c => q.includes(norm(c.name)) || q.includes(norm(window.AntI18n?.t(c.name) || c.name))) || categories.find(c => (words[c.id] || []).some(w => q.includes(w)));

        if (/(dostup|objedn|platb|zaplat|koupit|nakoup|skladem|doruc|doprav|odesl|vracen|availab|order|payment|buy|shipping|delivery|return)/.test(q) && !(/kosik|cart/.test(q))) {

            message('Zatím připravujeme všechny produkty a nelze je objednat. Ceny jsou orientační, doprava ani platby ještě nejsou propojené. Ukázkový košík si ale můžeš bezpečně vyzkoušet.');

            buttons([
                ['▱ Otevřít ukázkový košík', () => action(guide.showCart)],
                ['✦ Plán na leden', () => action(guide.showJanuary)]
            ]);
            return;

        }

        if (/kosik|cart/.test(q)) {
            message('Tudy do ukázkového košíku. Nic se skutečně neobjedná ani nezaplatí.');
            buttons([['▱ Otevřít košík', () => action(guide.showCart)]]);
            return;
        }

        if (/leden|ledn|2027|prvni.*produkt|january/.test(q)) {
            message('Na leden 2027 plánujeme první digitální kolekci: emotikony Piluina, tapety, slovník Nyvarë, kartu Ayru a členství. Dostupnost zatím nepotvrzena.');
            buttons([['✦ Zobrazit lednový plán', () => action(guide.showJanuary)]]);
            return;
        }

        if (/biom|kmen|tribe/.test(q) && !exactTheme && !cat && budget === null) {
            message('Antirōs má 12 biomů a 36 kmenů. Každý bude mít své motivy. Vyber si biomek nebo napiš název konkrétního kmene.');
            buttons(biomes.map(b => [b.name, () => action(() => guide.showCollection(b.name))]));
            return;
        }

        if (budget !== null || /darek|dark|doporuc|nejlevn|tip na|gift|recommend|cheapest/.test(q)) {

            let choices = products.filter(p => !p.priceLabel && (!cat || p.category === cat.id) && (!budgetMatch || p.price <= budget));

            if (exactTheme) choices = choices.filter(p => p.theme === exactTheme || p.motif === 'all' || (biomes.some(b => b.name === exactTheme) && p.motif === 'biomes') || (biomes.some(b => b.tribes.includes(exactTheme)) && p.motif === 'tribes'));

            if (q.includes('piluin')) choices = choices.filter(p => p.theme === 'Piluin' || /Piluin/.test(p.name));

            if (!choices.length) {
                message('Takový plánovaný produkt jsem nenašel. Zkus jiné vyhledávání nebo vyšší rozpočet.');
                buttons([['Celý katalog', () => action(guide.showCatalogue)]]);
                return;
            }

            if (/nejlevn|cheapest/.test(q)) choices.sort((a, b) => a.price - b.price);
            else choices.sort((a, b) => Number(b.january) - Number(a.january) || Math.abs(a.price - (budget === null ? 199 : budget * .7)) - Math.abs(b.price - (budget === null ? 199 : budget * .7)));

            productSuggestions(choices, budget !== null ? 'Tady jsou moje tipy do ' + money(budget) + '. Ceny jsou stále jen návrhy.' : 'Mám několik tipů! Všechno teprve připravujeme, ale můžeš si prohlédnout detail.');

            return;

        }

        if (exactTheme) {
            message('Tady je kolekce nebo motiv ' + exactTheme + '! ✧');
            buttons([['Otevřít ' + exactTheme, () => action(() => guide.showCollection(exactTheme))]]);
            return;
        }

        if (/piluin/.test(q) && !cat) {
            message('Jé! Hledáš moje poklady? Najdeš je v Piluinově kolekci. Plánujeme třeba emotikony, plyšáky a lampičku.');
            buttons([['❋ Otevřít Piluin kolekci', () => action(() => guide.showCollection('Piluin'))]]);
            return;
        }
        // A concrete product name is matched before falling back to an entire category.

        const direct = products.filter(p => [p.name,window.AntI18n?.t(p.name)||p.name].some(n => norm(n)===q || norm(n).includes(q) || (norm(n).length>=5 && q.includes(norm(n)))));

        if (direct.length) {
            productSuggestions(direct, 'Našel jsem tyto připravované produkty:');
            return;
        }

        if (cat) {
            message('V kategorii „' + cat.name + '“ máme připravený seznam budoucích produktů.');
            buttons([['Otevřít kategorii →', () => action(() => guide.showCategory(cat.id))]]);
            return;
        }

        if (/mapa|atlas sveta|svet antir|besti(ar|ar)|map|bestiary/.test(q)) {

            message('Antirōs můžeš objevovat i mimo obchod.');
            buttons([
                ['Atlas Antirōsu', () => {
                    window.location.href = 'atlas.html';
                }],
                ['Bestiář', () => {
                    window.location.href = 'bestiar.html';
                }]
            ]);
            return;

        }

        if (/^(ahoj|cau|dobry den|nazdar|hello|hi)/.test(q)) {
            message('Ahooooj! 💚 Rád tě vidím. Pojďme najít nějaký poklad!');
            mainMenu();
            return;
        }

        if (/^(dekuji|diky|dik|thank)/.test(q)) {
            message('Vždycky rád pomůžu, poutníku! ✨');
            return;
        }

        message('Na tuhle otázku ještě neumím odpovědět. Jsem zatím jednoduchý průvodce katalogem, ne živá AI. Zkus název produktu, kategorii, biom nebo třeba „dárek do 300 Kč“.');

        buttons([
            ['Prohlédnout celý katalog', () => action(guide.showCatalogue)],
            ['Zobrazit možnosti', () => mainMenu()]
        ]);

    }

    launch.addEventListener('click', () => toggle(panel.hidden));

    closeButton.addEventListener('click', () => toggle(false));

    input.addEventListener('input', () => {
        send.disabled = !input.value.trim();
    });

    form.addEventListener('submit', e => {
        e.preventDefault();
        const text = input.value.trim();
        if (!text) return;
        input.value = '';
        send.disabled = true;
        answer(text);
    });

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && !panel.hidden && !document.querySelector('dialog[open]')) toggle(false);
    });
    // Exposed only for lightweight tests and future local extensions; nothing leaves the device.

    window.ANTIROS_PILUIN = {
        open: () => toggle(true),
        close: () => toggle(false),
        ask: answer
    };
})();
