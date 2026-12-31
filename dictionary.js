(() => {
    let q = document.getElementById('wordSearch'), g = document.getElementById('wordGroup'), rs = [...document.querySelectorAll('.word-row')];
    function f() {
        let c = 0, v = q.value.trim().toLocaleLowerCase('cs');
        for (const r of rs) {
            let ok = (r.dataset.search + ' ' + r.textContent).toLocaleLowerCase('cs').includes(v) && (g.value === 'all' || g.value === r.dataset.group);
            r.hidden = !ok;
            if (ok) c++;
        }
        document.getElementById('wordCount').textContent = c + ' / ' + rs.length + ' hesel';
        document.getElementById('wordEmpty').classList.toggle('hidden', c > 0)
    }
    q.addEventListener('input', f);
    g.addEventListener('change', f);
    f();
})();
