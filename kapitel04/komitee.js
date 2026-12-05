/* Kapitel 4 – Programmkomitee: drei Gutachten (Score −3…+3, Konfidenz 1…5) zu einer Entscheidung verdichten.
 * Einbinden:  ::: {.nn-widget data-widget="komitee"}
 *             :::
 * Vereinfachtes Modell: konfidenzgewichteter Mittelwert + Schwelle; echte Komitees diskutieren zusätzlich.
 */
(function () {
  const DE = (document.documentElement.lang || 'de').startsWith('de');
  const T = DE ? { rev: 'Gutachten', score: 'Score', conf: 'Konfidenz', thr: 'Annahmeschwelle', mean: 'gewichteter Mittelwert',
                   acc: 'Annahme', border: 'Grenzfall – Rebuttal und Diskussion entscheiden', rej: 'Ablehnung',
                   spread: 'Die Gutachten widersprechen sich stark: Ein Meta-Review bzw. eine Diskussion im Komitee ist nötig.',
                   veto: 'Ein sehr sicheres, stark negatives Gutachten: Das Komitee muss die Kritik prüfen, bevor es annimmt.' }
               : { rev: 'Review', score: 'score', conf: 'confidence', thr: 'acceptance threshold', mean: 'weighted mean',
                   acc: 'Accept', border: 'Borderline – rebuttal and discussion decide', rej: 'Reject',
                   spread: 'The reviews strongly disagree: a meta-review or committee discussion is needed.',
                   veto: 'One very confident, strongly negative review: the committee must check the criticism before accepting.' };
  const START = [[2, 3], [1, 4], [-2, 2]];

  function komitee(root) {
    root.innerHTML = `<div style="font-family:Arial,'Liberation Sans',sans-serif;max-width:920px;margin:10px auto 0;text-align:left;font-size:18px">
      ${START.map((r, i) => `<div style="display:flex;gap:12px;align-items:center;margin:12px 0">
        <b style="width:6.5em">${T.rev} ${i + 1}</b>
        <label style="display:flex;gap:6px;align-items:center">${T.score}
          <input class="km-s" type="range" min="-3" max="3" step="1" value="${r[0]}" style="width:170px"><span class="km-sv" style="width:2em;font-weight:bold"></span></label>
        <label>${T.conf} <select class="km-c" style="font:16px Arial,sans-serif">${[1, 2, 3, 4, 5].map(c => `<option${c === r[1] ? ' selected' : ''}>${c}</option>`).join('')}</select></label>
        <span style="flex:1;height:12px;background:#eef2f6;border-radius:6px;position:relative"><span class="km-bar" style="position:absolute;top:0;bottom:0;border-radius:6px"></span>
          <span style="position:absolute;left:50%;top:-3px;bottom:-3px;width:1px;background:#8592a0"></span></span></div>`).join('')}
      <div style="display:flex;gap:12px;align-items:center;margin:10px 0 6px;border-top:1px solid #e3e8ee;padding-top:8px">
        <label style="display:flex;gap:6px;align-items:center">${T.thr} <input class="km-t" type="range" min="0" max="2" step="0.25" value="1" style="width:150px">
        <span class="km-tv" style="width:2.5em"></span></label>
        <span>${T.mean}: <b class="km-m"></b></span></div>
      <div class="km-d" style="font-size:21px;font-weight:bold;margin:4px 0"></div>
      <div class="km-n" style="font-size:16px;color:#5b6874;min-height:1.3em"></div></div>`;
    const s = [...root.querySelectorAll('.km-s')], c = [...root.querySelectorAll('.km-c')], t = root.querySelector('.km-t');
    const fmt = x => (x > 0 ? '+' : '') + (DE ? x.toFixed(2).replace('.', ',') : x.toFixed(2));
    function upd() {
      const sv = s.map(x => +x.value), cv = c.map(x => +x.value), thr = +t.value;
      const m = sv.reduce((a, v, i) => a + v * cv[i], 0) / cv.reduce((a, v) => a + v, 0);
      root.querySelectorAll('.km-sv').forEach((e, i) => e.textContent = (sv[i] > 0 ? '+' : '') + sv[i]);
      root.querySelectorAll('.km-bar').forEach((e, i) => {
        const v = sv[i] / 3 * 50; Object.assign(e.style, { left: (v < 0 ? 50 + v : 50) + '%', width: Math.abs(v) + '%', background: v >= 0 ? '#1f9d6b' : '#D62728', opacity: .35 + cv[i] * .13 });
      });
      root.querySelector('.km-tv').textContent = fmt(thr);
      root.querySelector('.km-m').textContent = fmt(m);
      const veto = sv.some((v, i) => v <= -2 && cv[i] >= 4), spread = Math.max(...sv) - Math.min(...sv) >= 3;
      let d, col;
      if (m >= thr && !veto) { d = T.acc; col = '#1f9d6b'; } else if (m >= thr - 0.75) { d = T.border; col = '#E67E22'; } else { d = T.rej; col = '#D62728'; }
      const dEl = root.querySelector('.km-d'); dEl.textContent = d; dEl.style.color = col;
      root.querySelector('.km-n').textContent = [veto ? T.veto : '', spread ? T.spread : ''].filter(Boolean).join(' ');
      root.dataset.kiState = (DE ? 'Programmkomitee – ' : 'Programme committee – ') +
        sv.map((v, i) => `${T.rev} ${i + 1}: ${T.score} ${v}, ${T.conf} ${cv[i]}`).join('; ') + `; ${T.mean} ${fmt(m)}; ${T.thr} ${fmt(thr)}; → ${d}`;
    }
    [...s, ...c, t].forEach(e => { e.addEventListener('input', upd); e.addEventListener('change', upd); e.addEventListener('keydown', ev => ev.stopPropagation()); });
    upd();
  }
  (window.NN_WIDGETS = window.NN_WIDGETS || {}).komitee = komitee;   // bei widgets.js anmelden
})();
