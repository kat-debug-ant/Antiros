(() => {
    const a = [...document.querySelectorAll('.tribe-target')], q = document.getElementById('tribeSearch'), s = document.getElementById('tribeFilter'), n = document.getElementById('tribeCount'), empty = document.getElementById('emptyTribe');
    function apply() {
        let count = 0;
        for (const x of a) {
            const ok = x.dataset.name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').includes(q.value.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')) && (s.value === 'all' || x.dataset.biome === s.value);
            x.hidden = !ok;
            if (ok) count++;
        }
        n.textContent = count + ' / ' + a.length + ' kmenů';
        empty.classList.toggle('hidden', count !== 0)
    }
    q.addEventListener('input', apply);
    s.addEventListener('change', apply);
    apply()
})();
