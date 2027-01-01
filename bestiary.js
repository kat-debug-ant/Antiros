(() => {
    const q = document.getElementById('bestSearch'), cards = [...document.querySelectorAll('.creature-entry')];
    function show() {
        let n = 0;
        for (const c of cards) {
            c.hidden = !(c.dataset.search+' '+c.textContent).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().includes(q.value.trim().normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase());
            if (!c.hidden) n++;
        }
        document.getElementById('bestEmpty').classList.toggle('hidden', n > 0)
    }
    q.addEventListener('input', show);
    show()
})();
