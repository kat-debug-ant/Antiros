(() => {

    'use strict';

    const $ = id => document.getElementById(id);

    let revision = 0, items = [], challengeRevision = 0, clientRef, day, busy = false;

    const symbols = {
        first_steps: '✦',
        my_identity: '◇',
        find_tribe: '✧'
    };

    const colors = {
        'Běžný': '#aeb7c5',
        'Neobvyklý': '#7bce8b',
        'Vzácný': '#82baff',
        'Velmi vzácný': '#6ed3df',
        'Epický': '#c6a0fa',
        'Legendární': '#e5c48d',
        'Mytický': '#ff91a2',
        'Nebeský': '#a0e8ff',
        'Božský': '#f6df92',
        'Prvotní': '#e5b3fa'
    };

    const ranks = [
        [1, 'Novorozený'],
        [10, 'Učedník'],
        [25, 'Zvěd'],
        [50, 'Průzkumník'],
        [100, 'Poutník'],
        [150, 'Dobrodruh'],
        [250, 'Lovec tajemství'],
        [400, 'Znalec Antirōsu'],
        [600, 'Strážce kmene'],
        [800, 'Strážce biomu'],
        [1000, 'Velmistr'],
        [1500, 'Šampion Antirōsu'],
        [2000, 'Legenda'],
        [3000, 'Strážce Sae’vorynu'],
        [5000, 'Dítě hvězd'],
        [7500, 'Nebeský ochránce']
    ];

    const fmt = n => Number(n).toLocaleString('cs-CZ');

    function rank(l) {
        return l >= 10000 ? 'Věčný ' + fmt(1 + Math.floor((l - 10000) / 1000)) : ranks.reduce((a, r) => l >= r[0] ? r[1] : a, ranks[0][1]);
    }

    function el(tag, text, cls) {
        const node = document.createElement(tag);
        if (text !== undefined) node.textContent = text;
        if (cls) node.className = cls;
        return node;
    }

    function renderItems() {

        const filter = $('achievement-filter').value;

        const cards = items.filter(a => filter === 'all' || (filter === 'earned' ? Boolean(a.earned_at) : !a.earned_at)).map(a => {

            const earned = Boolean(a.earned_at), card = el('article', undefined, 'achievement-item' + (earned ? ' is-earned' : ''));

            card.style.setProperty('--rarity-color', colors[a.rarity] || colors['Běžný']);

            const icon = el('span', earned ? (symbols[a.code] || '✦') : '○', 'achievement-symbol');
            icon.setAttribute('aria-hidden', 'true');

            const info = el('div');
            info.append(el('h3', a.title), el('p', a.description), el('small', a.rarity || 'Běžný', 'achievement-rarity'));

            const xp = el('div', '+' + fmt(a.xp) + ' XP', 'achievement-xp');
            xp.append(el('small', earned ? 'Získáno' : 'Nezískáno'));
            card.append(icon, info, xp);
            return card;

        });

        $('achievement-list').replaceChildren(...(cards.length ? cards : [el('p', 'V této skupině zatím nemáš žádné úspěchy.', 'muted')]));

    }

    function render(d) {

        if (!d || !Array.isArray(d.items) || ![d.xp, d.level, d.level_xp, d.level_target, d.earned, d.total].every(Number.isSafeInteger) || d.level < 1 || d.level_target < 1 || d.level_xp < 0 || d.level_xp >= d.level_target) throw Error('Invalid progress');

        items = d.items;
        $('progress-level').textContent = fmt(d.level);
        $('progress-rank').textContent = rank(d.level);
        $('progress-xp').textContent = fmt(d.xp);
        $('progress-earned').textContent = `${fmt(d.earned)} / ${fmt(d.total)}`;

        $('progress-next').textContent = `${fmt(d.level_xp)} / ${fmt(d.level_target)} XP`;
        $('progress-bar').max = d.level_target;
        $('progress-bar').value = d.level_xp;

        $('daily-count').textContent = `Dokonalé zkoušky: ${fmt(d.perfect_days || 0)}`;
        renderItems();

    }

    function challengeMessage(text) {
        $('daily-status').textContent = text;
    }

    function showResult(d) {

        if (!d || !d.done || !Number.isInteger(d.score) || d.score < 0 || d.score > 12) throw Error('Invalid result');

        $('daily-form').hidden = true;
        $('daily-start').hidden = false;
        $('daily-start').textContent = 'Zkontrolovat dnešní zkoušku';

        challengeMessage(`Dnešní výsledek: ${d.score}/12. ${d.score === 12 ? 'Dokonalá zkouška! +' + fmt(d.xp) + ' XP.' : 'Tentokrát bez XP.'} Další zkouška je dostupná od nového dne (UTC).`);

    }

    async function start() {

        if (busy || !clientRef) return;
        busy = true;
        const rev = ++challengeRevision;
        $('daily-start').disabled = true;
        challengeMessage('Načítání zkoušky…');

        try {

            const { data: d, error } = await clientRef.rpc('ant_daily_tribe_start');
            if (rev !== challengeRevision) return;
            if (error) throw error;

            if (d.done) {
                showResult(d);
                return;
            }

            if (!d || !Array.isArray(d.questions) || d.questions.length !== 12 || typeof d.day !== 'string') throw Error('Invalid questions');
            day = d.day;

            const qs = d.questions.map((q, i) => {

                if (typeof q.tribe !== 'string' || !Array.isArray(q.options) || q.options.length !== 12) throw Error('Invalid question');

                const box = el('div'), label = el('label', `${i + 1}. ${q.tribe}`), select = el('select');
                select.id = `daily-q-${i}`;
                label.htmlFor = select.id;
                select.required = true;

                const placeholder = el('option', 'Vyber biom');
                placeholder.value = '';
                placeholder.disabled = true;
                placeholder.selected = true;
                select.append(placeholder);

                for (const v of q.options) {
                    const opt = el('option', v);
                    opt.value = v;
                    select.append(opt);
                }
                box.append(label, select);
                return box;

            });

            $('daily-questions').replaceChildren(...qs);
            $('daily-form').hidden = false;
            $('daily-start').hidden = true;
            challengeMessage('Vyber správný biom pro každý kmen.');

        } catch (_) {
            challengeMessage('Zkoušku se nepodařilo načíst. Zkus to znovu.');
        } finally {
            busy = false;
            $('daily-start').disabled = false;
        }

    }

    async function submit(e) {

        e.preventDefault();
        if (busy || !clientRef) return;
        const answers = Array.from($('daily-questions').querySelectorAll('select'), s => s.value);
        if (answers.length !== 12 || answers.some(x => !x)) return;

        busy = true;
        $('daily-submit').disabled = true;
        challengeMessage('Vyhodnocování…');

        try {

            const { data, error } = await clientRef.rpc('ant_daily_tribe_submit', {
                p_day: day,
                p_answers: answers
            });
            if (error) throw error;
            showResult(data);
            await load(clientRef);

        } catch (_) {
            challengeMessage('Výsledek se nepodařilo ověřit. Zkus odevzdat znovu, nebo načti novou zkoušku.');
            $('daily-start').hidden = false;
            $('daily-start').textContent = 'Znovu načíst zkoušku';
        } finally {
            busy = false;
            $('daily-submit').disabled = false;
        }

    }

    async function load(client) {

        if (!$('progress-content')) return;
        clientRef = client;
        const request = ++revision;

        $('progress-status').textContent = 'Načítání úspěchů…';
        $('progress-status').hidden = false;
        $('progress-retry').hidden = true;
        $('progress-retry').onclick = () => load(client);

        $('achievement-filter').onchange = renderItems;
        $('daily-start').onclick = start;
        $('daily-form').onsubmit = submit;

        try {
            const { data, error } = await client.rpc('ant_get_progress');
            if (request !== revision) return;
            if (error) throw error;
            render(data);
            $('progress-content').hidden = false;
            $('progress-status').hidden = true;
        }
        catch (_) {
            if (request !== revision) return;
            $('progress-content').hidden = true;
            $('progress-status').textContent = 'Úspěchy se nepodařilo načíst. Zkus to znovu.';
            $('progress-retry').hidden = false;
        }

    }

    window.antProgress = { load };
})();
