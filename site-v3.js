(() => {
    const b = document.getElementById('navSwitch'), n = document.getElementById('siteNav');
    if (b && n) {
        b.addEventListener('click', () => {
            const on = n.classList.toggle('is-open');
            b.setAttribute('aria-expanded', String(on));
        });
        n.addEventListener('click', e => {
            if (e.target.closest('a')) {
                n.classList.remove('is-open');
                b.setAttribute('aria-expanded', 'false');
            }
        });
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape') {
                n.classList.remove('is-open');
                b.setAttribute('aria-expanded', 'false');
            }
        });
    }
})();
;
(() => {
    const s = document.createElement('script');
    s.src = 'favorites.js?v=1';
    s.defer = true;
    document.head.append(s);
})();

;(() => {
    const s = document.createElement('script');
    s.src = 'ant-background-v2.js?v=2';
    document.head.appendChild(s);
})();
