(() => {

    'use strict';

    const form = document.getElementById('quiz'), res = document.getElementById('quizResult'), notice = document.getElementById('quizNotice');

    let busy = false;

    form.addEventListener('submit', async e => {

        e.preventDefault();
        if (busy) return;

        const fd = new FormData(form), choices = Array.from({ length: 6 }, (_, i) => fd.get('q' + i));

        let result;

        try {
            result = window.antAyru.calculate(choices);
        } catch (_) {
            notice.textContent = 'Odpověz na všech šest otázek.';
            return;
        }

        const { biome: b, tribe: t } = result;

        res.innerHTML = `<div class="result-card"><img src="${b.img}" alt="Ilustrace biomu ${b.name}"><div><p class="eyebrow">Tvůj Ayru</p><h2 style="color:${b.color}">${t.name}</h2><p class="lead">Biom ${b.name} · ${b.type}</p><p>${b.desc}</p><p id="ayru-save-status" role="status">Ověřuji účet…</p><div class="button-row"><a class="btn" href="${t.slug}.html">Prohlédnout kmen →</a><a class="btn alt" href="${b.slug}.html">Poznat biom</a><a id="ayru-profile-link" class="btn alt hidden" href="profil.html">Můj profil</a></div></div></div>`;

        res.classList.remove('hidden');
        res.focus();
        res.scrollIntoView({
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
            block: 'center'
        });

        const status = document.getElementById('ayru-save-status'), link = document.getElementById('ayru-profile-link');

        const controls = [...form.querySelectorAll('button,input')];
        const disabled = controls.map(c => c.disabled);

        busy = true;
        controls.forEach(c => c.disabled = true);

        try {

            const client = window.antClient;

            if (!client) throw new Error('Služba nedostupná');

            const { data, error } = await client.auth.getSession();
            if (error) throw error;

            if (!data.session) {
                status.textContent = 'Chceš si výsledek uložit? Přihlas se a poté test vyplň znovu.';
                link.href = 'ucet.html';
                link.textContent = 'Přihlásit se';
                link.classList.remove('hidden');
                return;
            }

            try {
                if (sessionStorage.getItem('ant-recovery-v1') === '1') {
                    status.textContent = 'Nejdříve dokonči obnovení hesla.';
                    link.href = 'ucet.html';
                    link.textContent = 'Obnovit heslo';
                    link.classList.remove('hidden');
                    return;
                }
            } catch (_) { }

            const { data: saved, error: saveError } = await client.rpc('save_ayru_result', { p_choices: choices });

            if (saveError || saved?.biome !== b.slug || saved?.tribe !== t.slug) throw saveError || new Error('Neshoda výsledku');

            status.textContent = 'Tvůj biom a kmen byly uloženy do profilu.';
            link.classList.remove('hidden');

        } catch (_) {
            status.textContent = 'Výsledek se nepodařilo potvrdit v účtu. Zkus test znovu.';
        }
        finally {
            busy = false;
            controls.forEach((c, i) => c.disabled = disabled[i]);
        }

    });

    form.addEventListener('reset', e => {
        if (busy) {
            e.preventDefault();
            return;
        }
        res.classList.add('hidden');
        notice.textContent = 'Vyber u každé otázky jednu odpověď.';
    });
})();
