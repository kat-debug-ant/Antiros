(() => {
    const q = document.getElementById('bestSearch'), cards = [...document.querySelectorAll('.creature-entry')];
    function show() {
        let n = 0;
        for (const c of cards) {
            c.hidden = !c.dataset.search.toLocaleLowerCase('cs').includes(q.value.trim().toLocaleLowerCase('cs'));
            if (!c.hidden) n++;
        }
        document.getElementById('bestEmpty').classList.toggle('hidden', n > 0)
    }
    q.addEventListener('input', show);
    show()
})();
