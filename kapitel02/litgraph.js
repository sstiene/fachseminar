/* Kapitel 2 – Literaturgraph: Schneeballsuche rückwärts/vorwärts und ausgewogene Abdeckung (fiktive Papers).
 * Einbinden:  ::: {.nn-widget data-widget="litgraph"}
 *             :::
 */
(function () {
  const DE = (document.documentElement.lang || 'de').startsWith('de');
  const T = DE ? { back: '◀ rückwärts (Referenzen)', fwd: 'vorwärts (Zitationen) ▶', kw: '+ Stichwortsuche', reset: 'Neu starten',
                   sel: 'Ausgewählt', found: 'gefunden', hint: 'Klicken Sie auf ein gefundenes Paper (farbig) und erweitern Sie die Suche.',
                   warn: t => `Unausgewogen: Zu „${t}“ haben Sie noch fast nichts – suchen Sie dort gezielt mit Stichwörtern oder einem zweiten Startpaper.`,
                   good: 'Gut: Alle drei Themenstränge sind abgedeckt.', topics: ['Probabilistische Lokalisierung', 'Navigation in Feldrobotik', 'Deep-Learning-Wahrnehmung'] }
               : { back: '◀ backward (references)', fwd: 'forward (citations) ▶', kw: '+ keyword search', reset: 'Restart',
                   sel: 'Selected', found: 'found', hint: 'Click a found paper (coloured) and expand the search.',
                   warn: t => `Unbalanced: you have almost nothing on “${t}” yet – search there with keywords or a second seed paper.`,
                   good: 'Good: all three topic strands are covered.', topics: ['Probabilistic localisation', 'Field robot navigation', 'Deep learning perception'] };
  const COL = ['#2F6FDF', '#E67E22', '#8E44AD'], LIG = ['#E3EDFB', '#FCEBDC', '#EFE3F6'];
  // [Jahr, Thema, y-Versatz, zitiert…]
  const P = [
    [2005, 0, .2, []], [2008, 0, .7, [0]], [2010, 0, .4, [0, 1]], [2013, 0, .8, [2]], [2018, 0, .3, [2, 3]], [2022, 0, .6, [4]],
    [2009, 1, .5, [1]], [2012, 1, .2, [6, 2]], [2016, 1, .6, [7, 3]], [2019, 1, .3, [8, 4]], [2021, 1, .8, [8, 9]], [2024, 1, .45, [10, 5, 16]],
    [2014, 2, .5, []], [2017, 2, .2, [12]], [2019, 2, .8, [13]], [2021, 2, .4, [14, 13]], [2023, 2, .7, [15]], [2025, 2, .25, [16, 11]],
  ];
  const SEED = 8;
  const W = 600, H = 250, X = y => 40 + (y - 2004) / 22 * (W - 60), Y = (t, o) => 22 + t * 76 + o * 58;

  function litgraph(root) {
    root.innerHTML = `<div style="font-family:Arial,'Liberation Sans',sans-serif;max-width:${W + 260}px;margin:0 auto;display:flex;gap:14px;text-align:left">
      <svg viewBox="0 0 ${W} ${H + 18}" style="width:${W}px;max-width:100%;flex:none;background:#fbfcfd;border:1px solid #e3e8ee;border-radius:8px"></svg>
      <div style="flex:1;font-size:15px;min-width:220px">
        <input type="hidden" class="lg-state" value="${SEED}|${SEED}">
        <div class="lg-sel" style="font-weight:bold;margin-bottom:6px"></div>
        <div style="display:flex;flex-direction:column;gap:5px">
          <button class="lg-b">${T.back}</button><button class="lg-f">${T.fwd}</button>
          <button class="lg-k">${T.kw}</button><button class="lg-r" style="opacity:.75">${T.reset}</button></div>
        <div class="lg-bars" style="margin-top:10px"></div>
        <div class="lg-msg" style="margin-top:8px;line-height:1.3"></div></div></div>`;
    const svg = root.querySelector('svg'), st = root.querySelector('.lg-state');
    root.querySelectorAll('button').forEach(b => Object.assign(b.style, { font: '15px Arial,sans-serif', padding: '6px 10px', borderRadius: '7px', border: '1px solid #bfe5f6', background: '#f2fbfe', cursor: 'pointer', textAlign: 'left' }));
    const get = () => { const [f, s] = st.value.split('|'); return { found: new Set(f.split(',').filter(Boolean).map(Number)), sel: +s }; };
    const put = (found, sel) => { st.value = [...found].join(',') + '|' + sel; draw(); };
    const citedBy = i => P.map((p, j) => p[3].includes(i) ? j : -1).filter(j => j >= 0);
    function draw() {
      const { found, sel } = get();
      let s = '';
      T.topics.forEach((t, k) => { s += `<text x="8" y="${Y(k, 0) - 6}" font-size="11" fill="${COL[k]}" font-weight="bold">${t}</text>`; });
      P.forEach((p, i) => p[3].forEach(j => {
        const vis = found.has(i) && found.has(j);
        s += `<line x1="${X(p[0])}" y1="${Y(p[1], p[2])}" x2="${X(P[j][0])}" y2="${Y(P[j][1], P[j][2])}" stroke="${vis ? '#7a8794' : '#e6eaee'}" stroke-width="${vis ? 1.4 : 1}"/>`;
      }));
      P.forEach((p, i) => {
        const f = found.has(i);
        s += `<circle data-i="${i}" cx="${X(p[0])}" cy="${Y(p[1], p[2])}" r="${i === sel ? 10 : 7.5}" fill="${f ? LIG[p[1]] : '#f1f3f5'}" stroke="${f ? COL[p[1]] : '#cfd6dd'}" stroke-width="${i === sel ? 3.5 : 1.6}" style="cursor:${f ? 'pointer' : 'default'}"/>`;
      });
      for (let y = 2005; y <= 2025; y += 5) s += `<text x="${X(y)}" y="${H + 12}" font-size="10" fill="#8592a0" text-anchor="middle">${y}</text>`;
      svg.innerHTML = s;
      svg.querySelectorAll('circle').forEach(c => c.addEventListener('click', () => { const i = +c.dataset.i; if (found.has(i)) put(found, i); }));
      const cnt = [0, 1, 2].map(k => P.filter((p, i) => p[1] === k && found.has(i)).length), tot = [0, 1, 2].map(k => P.filter(p => p[1] === k).length);
      root.querySelector('.lg-sel').textContent = `${T.sel}: ${P[sel][0]} · ${T.topics[P[sel][1]]}`;
      root.querySelector('.lg-bars').innerHTML = cnt.map((c, k) => `<div style="display:flex;align-items:center;gap:6px;margin:3px 0">
        <span style="width:9em;font-size:12px;color:${COL[k]}">${T.topics[k]}</span>
        <span style="flex:1;height:10px;background:#eef2f6;border-radius:5px;overflow:hidden"><span style="display:block;height:100%;width:${100 * c / tot[k]}%;background:${COL[k]}"></span></span>
        <span style="font-size:12px;width:3em">${c}/${tot[k]}</span></div>`).join('');
      const gap = cnt.findIndex(c => c <= 1), msg = root.querySelector('.lg-msg');
      msg.innerHTML = found.size < 4 ? T.hint : gap >= 0 ? `<span style="color:#b9500f">${T.warn(T.topics[gap])}</span>` : `<span style="color:#1f9d6b">${T.good}</span>`;
      root.dataset.kiState = (DE ? 'Literaturgraph – gefunden je Thema: ' : 'Literature graph – found per topic: ') +
        T.topics.map((t, k) => `${t} ${cnt[k]}/${tot[k]}`).join(', ') + `; ${T.sel}: ${P[sel][0]} (${T.topics[P[sel][1]]})`;
    }
    root.querySelector('.lg-b').onclick = () => { const { found, sel } = get(); P[sel][3].forEach(j => found.add(j)); put(found, sel); };
    root.querySelector('.lg-f').onclick = () => { const { found, sel } = get(); citedBy(sel).forEach(j => found.add(j)); put(found, sel); };
    root.querySelector('.lg-k').onclick = () => {   // Stichwortsuche: findet ein noch unbekanntes Paper im schwächsten Thema
      const { found } = get();
      const cnt = [0, 1, 2].map(k => P.filter((p, i) => p[1] === k && found.has(i)).length);
      const k = cnt.indexOf(Math.min(...cnt)), cand = P.map((p, i) => i).filter(i => P[i][1] === k && !found.has(i));
      if (cand.length) { const i = cand[Math.floor(cand.length / 2)]; found.add(i); put(found, i); }
    };
    root.querySelector('.lg-r').onclick = () => put(new Set([SEED]), SEED);
    st.addEventListener('input', draw); st.addEventListener('change', draw);
    draw();
  }
  (window.NN_WIDGETS = window.NN_WIDGETS || {}).litgraph = litgraph;   // bei widgets.js anmelden
})();
