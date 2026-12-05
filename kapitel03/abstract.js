/* Kapitel 3 – Abstract-Baukasten: Sätze eines (fiktiven) Abstracts ihrer Funktion zuordnen.
 * Einbinden:  ::: {.nn-widget data-widget="abstract"}
 *             :::
 */
(function () {
  const DE = (document.documentElement.lang || 'de').startsWith('de');
  const R = DE ? { k: 'Kontext', l: 'Lücke', a: 'Ansatz', e: 'Ergebnis', b: 'Bedeutung' }
               : { k: 'context', l: 'gap', a: 'approach', e: 'result', b: 'significance' };
  const T = DE ? { choose: '– Funktion wählen –', check: 'Prüfen', order: 'In richtiger Reihenfolge lesen', ok: 'richtig zugeordnet',
                   note: 'Fiktiver Abstract mit erfundenen Zahlen – nur zur Übung.' }
               : { choose: '– choose role –', check: 'Check', order: 'Read in the right order', ok: 'assigned correctly',
                   note: 'Fictional abstract with invented numbers – for practice only.' };
  // [Satz, Rolle, Position im fertigen Abstract]
  const S = DE ? [
    ['In Feldversuchen auf drei Betrieben erkannte das System 94 % der Kulturpflanzen korrekt – elf Prozentpunkte mehr als der beste Vergleichsansatz.', 'e', 5],
    ['Mechanische Unkrautregulierung kann den Einsatz von Herbiziden im Gemüsebau verringern.', 'k', 1],
    ['Damit wird Hacken in der Reihe auch bei hohem Unkrautdruck möglich.', 'b', 6],
    ['Wir stellen ein Verfahren vor, das RGB- und Tiefenbilder kombiniert und jede Pflanze einzeln segmentiert.', 'a', 3],
    ['Bisherige Hackroboter erkennen Kulturpflanzen jedoch unzuverlässig, sobald sich Unkraut und Kultur überlappen.', 'l', 2],
    ['Das Modell läuft in Echtzeit auf einem eingebetteten Rechner am Roboter.', 'a', 4],
  ] : [
    ['In field trials on three farms, the system correctly detected 94% of crop plants – eleven percentage points more than the best baseline.', 'e', 5],
    ['Mechanical weed control can reduce the use of herbicides in vegetable production.', 'k', 1],
    ['This makes in-row hoeing possible even under high weed pressure.', 'b', 6],
    ['We present a method that combines RGB and depth images and segments every plant individually.', 'a', 3],
    ['However, existing hoeing robots detect crops unreliably as soon as weeds and crops overlap.', 'l', 2],
    ['The model runs in real time on an embedded computer on the robot.', 'a', 4],
  ];

  function abstract(root) {
    root.innerHTML = `<div style="font-family:Arial,'Liberation Sans',sans-serif;max-width:1000px;margin:0 auto;text-align:left">
      <div style="font-size:14px;color:#8592a0;margin-bottom:4px">${T.note}</div>
      ${S.map((s, i) => `<div style="display:flex;gap:10px;align-items:center;border-top:1px solid #e3e8ee;padding:6px 0">
        <select class="ab-s" style="font:15px Arial,sans-serif;padding:3px;width:10.5em;flex:none"><option value="">${T.choose}</option>
        ${Object.entries(R).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select>
        <span class="ab-m" style="width:1.1em;font-weight:bold;flex:none"></span>
        <span style="font-size:17px;line-height:1.3">${s[0]}</span></div>`).join('')}
      <div style="margin-top:8px;display:flex;gap:8px;align-items:center">
        <button class="ab-c">${T.check}</button><button class="ab-o">${T.order}</button><span class="ab-r" style="font-size:15px"></span></div>
      <div class="ab-t" style="display:none;margin-top:8px;padding:8px 12px;background:#f4f8fb;border-radius:8px;font-size:16px;line-height:1.4"></div></div>`;
    root.querySelectorAll('button').forEach(b => Object.assign(b.style, { font: '15px Arial,sans-serif', padding: '6px 12px', borderRadius: '7px', border: '1px solid #bfe5f6', background: '#f2fbfe', cursor: 'pointer' }));
    const sels = [...root.querySelectorAll('.ab-s')], marks = [...root.querySelectorAll('.ab-m')];
    let shown = false;
    function state() {
      root.dataset.kiState = (DE ? 'Abstract-Baukasten – Zuordnung: ' : 'Abstract builder – assignment: ') +
        sels.map((s, i) => `„${S[i][0].slice(0, 40)}…“ → ${s.value ? R[s.value] : '?'}`).join('; ');
    }
    function check() {
      let ok = 0;
      sels.forEach((s, i) => { const g = s.value === S[i][1]; if (g) ok++; marks[i].textContent = s.value ? (g ? '✓' : '✗') : ''; marks[i].style.color = g ? '#1f9d6b' : '#D62728'; });
      root.querySelector('.ab-r').textContent = `${ok} / ${S.length} ${T.ok}`;
    }
    sels.forEach(s => { s.addEventListener('change', () => { state(); if (shown) check(); }); s.addEventListener('keydown', e => e.stopPropagation()); });
    root.querySelector('.ab-c').onclick = () => { shown = true; check(); };
    root.querySelector('.ab-o').onclick = () => {
      const t = root.querySelector('.ab-t');
      t.style.display = t.style.display === 'none' ? 'block' : 'none';
      t.innerHTML = [...S].sort((a, b) => a[2] - b[2]).map(s => `<span title="${R[s[1]]}">${s[0]}</span>`).join(' ');
    };
    state();
  }
  (window.NN_WIDGETS = window.NN_WIDGETS || {}).abstract = abstract;   // bei widgets.js anmelden
})();
