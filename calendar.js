(() => {
    const input = document.getElementById('dayInput'), range = document.getElementById('dayRange'), result = document.getElementById('calendarResult');
    function update(n) {
        const d = Math.max(1, Math.min(480, Math.round(Number(n) || 1)));
        input.value = range.value = d;
        result.innerHTML = '<h3>Den ' + d + ' / 480</h3><p>Od začátku roku uplynulo ' + ((d - 1) * 1.5).toLocaleString('cs-CZ') + ' pozemských dnů (' + ((d - 1) * 36).toLocaleString('cs-CZ') + ' hodin).</p>';
    }
    input.addEventListener('change', () => update(input.value));
    range.addEventListener('input', () => update(range.value));
    update(1)
})();
