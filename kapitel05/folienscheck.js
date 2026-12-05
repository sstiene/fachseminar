/* Kapitel 5 – Folien-Check: sechs typische Schwächen auf einer (fiktiven) Ergebnisfolie finden, dann die verbesserte Fassung ansehen.
 * Einbinden:  ::: {.nn-widget data-widget="folienscheck"}
 *             :::
 * Zustand in versteckten Feldern (.fc-found, .fc-view), damit die Lernsession ihn speichern und wiederherstellen kann.
 */
(function () {
  const DE = (document.documentElement.lang || 'de').startsWith('de');
  const T = DE ? {
    found: 'Gefunden', of: 'von', hint: 'Klicken Sie auf die Stellen der Folie, die Sie verbessern würden.',
    show: 'Verbesserte Fassung zeigen', back: 'Original zeigen', reset: 'Zurücksetzen', open: 'noch offen',
    all: 'Alle sechs gefunden – vergleichen Sie jetzt mit der verbesserten Fassung.', ok: 'In Ordnung',
    title: 'Ergebnisse', page: '7 / 12', fig: 'Abb. 4',
    text: 'Wir haben das Modell mit 4312 Bildern trainiert und auf drei Testfeldern evaluiert. Dabei zeigte sich, dass die Erkennungsrate bei bewölktem Himmel deutlich höher war als bei direktem Gegenlicht am Morgen und Abend. Außerdem lag die Rate bei Mais etwas höher als bei Zuckerrüben. Die Ergebnisse sind in Abbildung 4 dargestellt und werden im Folgenden ausführlich diskutiert.',
    foot: 'lr = 0,001; Batch 32; 120 Epochen; Adam; Augmentierung: Flip, Rotation ±15°, Helligkeit ±20 %; 1024 × 768 px; Seed 42',
    gTitle: 'Bei Gegenlicht erkennt das Modell deutlich weniger Unkraut', gAxis: 'Erkennungsrate in %',
    gA: 'bewölkt', gB: 'Gegenlicht', gNote: '3 Testfelder · Mais und Zuckerrüben',
    gSrc: 'Beispielwerte (fiktiv), vereinfacht nach Abb. 4 aus: Muster et al. (2026)', gBackup: 'Hyperparameter → Backup-Folie',
    view: 'Ansicht', vO: 'Original', vG: 'verbessert', lbl: 'Folien-Check'
  } : {
    found: 'Found', of: 'of', hint: 'Click the parts of the slide you would improve.',
    show: 'Show improved version', back: 'Show original', reset: 'Reset', open: 'still open',
    all: 'All six found – now compare with the improved version.', ok: 'Fine',
    title: 'Results', page: '7 / 12', fig: 'Fig. 4',
    text: 'We trained the model on 4312 images and evaluated it on three test fields. It turned out that the detection rate was considerably higher under an overcast sky than in direct backlight in the morning and evening. In addition, the rate was slightly higher for maize than for sugar beet. The results are shown in Figure 4 and are discussed in detail below.',
    foot: 'lr = 0.001; batch 32; 120 epochs; Adam; augmentation: flip, rotation ±15°, brightness ±20 %; 1024 × 768 px; seed 42',
    gTitle: 'In backlight the model detects considerably fewer weeds', gAxis: 'detection rate in %',
    gA: 'overcast', gB: 'backlight', gNote: '3 test fields · maize and sugar beet',
    gSrc: 'Example values (fictitious), simplified from Fig. 4 in: Muster et al. (2026)', gBackup: 'hyperparameters → backup slide',
    view: 'view', vO: 'original', vG: 'improved', lbl: 'Slide check'
  };
  // Schwächen: id, Kurzname, Erklärung
  const F = DE ? [
    ['titel', 'Stichwort-Titel', '„Ergebnisse“ sagt nicht, was das Ergebnis ist. Besser: die Aussage als Satz – „Bei Gegenlicht erkennt das Modell deutlich weniger Unkraut“.'],
    ['text', 'Textwüste', 'Ein Absatz Fließtext: Das Publikum liest, statt zuzuhören. Was Sie sagen, muss nicht auf der Folie stehen – höchstens kurze Stichworte.'],
    ['panels', 'Paper-Abbildung unverändert', 'Vier kleine Teilabbildungen ohne Achsenbeschriftung, direkt aus dem Paper. Für den Vortrag auf das eine Diagramm reduzieren, das die Aussage belegt, und Achsen beschriften.'],
    ['farbe', 'Rot-Grün', 'Rot und Grün als einzige Unterscheidung sind bei Rot-Grün-Sehschwäche nicht unterscheidbar. Besser: farbenblind-taugliche Farben (z. B. Blau/Orange) und direkte Beschriftung.'],
    ['quelle', 'Quelle fehlt', '„Abb. 4“ – aber woher? Fremde Abbildungen und Ergebnisse brauchen eine Quellenangabe auf der Folie, auch wenn sie vereinfacht wurden.'],
    ['fuss', 'Winzige Details', 'Hyperparameter in Mini-Schrift kann niemand lesen, und sie lenken ab. Ins Backup oder ins Paper – bei Nachfragen zeigen.']
  ] : [
    ['titel', 'Topic headline', '“Results” does not say what the result is. Better: the message as a sentence – “In backlight the model detects considerably fewer weeds”.'],
    ['text', 'Wall of text', 'A paragraph of running text: the audience reads instead of listening. What you say need not be on the slide – at most short key words.'],
    ['panels', 'Paper figure unchanged', 'Four small panels without axis labels, taken straight from the paper. For the talk, reduce to the one chart that supports the message and label the axes.'],
    ['farbe', 'Red–green', 'Red and green as the only distinction cannot be told apart with red–green colour vision deficiency. Better: colour-blind-safe colours (e.g. blue/orange) and direct labels.'],
    ['quelle', 'Source missing', '“Fig. 4” – but from where? Third-party figures and results need a source on the slide, even if simplified.'],
    ['fuss', 'Tiny details', 'Nobody can read hyperparameters in tiny type, and they distract. Move them to a backup slide or the paper – show them if asked.']
  ];
  const OK = DE ? 'Die Foliennummer ist in Ordnung – sie hilft bei Fragen („Können Sie Folie 7 noch einmal zeigen?“).'
                : 'The slide number is fine – it helps with questions (“Could you show slide 7 again?”).';

  function panel(x, y, seed) {
    const h = [[30, 22], [26, 18], [33, 21], [24, 15]][seed];
    return `<g transform="translate(${x},${y})"><rect x="0" y="0" width="96" height="62" fill="#fff" stroke="#c9d2da"/>
      <line x1="10" y1="54" x2="90" y2="54" stroke="#555" stroke-width=".8"/><line x1="10" y1="6" x2="10" y2="54" stroke="#555" stroke-width=".8"/>
      <rect x="24" y="${54 - h[0]}" width="18" height="${h[0]}" fill="#e02020"/><rect x="52" y="${54 - h[1]}" width="18" height="${h[1]}" fill="#20b020"/>
      <text x="48" y="12" font-size="6" text-anchor="middle" fill="#333">(${'abcd'[seed]})</text></g>`;
  }
  function slideOrig() {
    return `<div class="fc-el" data-f="titel" style="position:absolute;left:22px;top:14px;font-size:24px;font-weight:bold;color:#13202b;padding:2px 6px">${T.title}</div>
      <div class="fc-el" data-f="text" style="position:absolute;left:22px;top:62px;width:290px;font-size:11.5px;line-height:1.35;color:#333;padding:4px 6px">${T.text}</div>
      <div class="fc-el" data-f="panels" style="position:absolute;left:330px;top:58px;width:216px;height:142px;padding:3px">
        <svg viewBox="0 0 210 136" width="210" height="136">${panel(0, 0, 0)}${panel(108, 0, 1)}${panel(0, 70, 2)}${panel(108, 70, 3)}</svg></div>
      <div class="fc-el" data-f="farbe" style="position:absolute;left:350px;top:210px;font-size:10px;color:#333;padding:2px 6px">
        <span style="display:inline-block;width:9px;height:9px;background:#e02020"></span> A &nbsp; <span style="display:inline-block;width:9px;height:9px;background:#20b020"></span> B</div>
      <div class="fc-el" data-f="quelle" style="position:absolute;left:470px;top:210px;font-size:10px;color:#333;padding:2px 6px">${T.fig}</div>
      <div class="fc-el" data-f="fuss" style="position:absolute;left:22px;top:300px;width:420px;font-size:6.5px;color:#666;padding:2px 6px">${T.foot}</div>
      <div class="fc-el fc-ok" data-f="ok" style="position:absolute;right:14px;bottom:10px;font-size:10px;color:#666;padding:2px 6px">${T.page}</div>`;
  }
  function slideGut() {
    const fmt = v => String(v);
    return `<div style="position:absolute;left:22px;top:14px;right:22px;font-size:21px;font-weight:bold;color:#13202b;line-height:1.2">${T.gTitle}</div>
      <svg viewBox="0 0 360 210" width="360" height="210" style="position:absolute;left:120px;top:72px;font-family:Arial,sans-serif">
        <line x1="60" y1="180" x2="330" y2="180" stroke="#555"/><line x1="60" y1="20" x2="60" y2="180" stroke="#555"/>
        ${[0, 25, 50, 75, 100].map(v => `<text x="54" y="${184 - v * 1.6}" font-size="11" text-anchor="end" fill="#444">${v}</text><line x1="57" y1="${180 - v * 1.6}" x2="60" y2="${180 - v * 1.6}" stroke="#555"/>`).join('')}
        <text x="16" y="100" font-size="12" fill="#333" transform="rotate(-90 16 100)" text-anchor="middle">${T.gAxis}</text>
        <rect x="100" y="${180 - 91 * 1.6}" width="70" height="${91 * 1.6}" fill="#2F6FDF"/><rect x="220" y="${180 - 68 * 1.6}" width="70" height="${68 * 1.6}" fill="#E67E22"/>
        <text x="135" y="${172 - 91 * 1.6}" font-size="14" font-weight="bold" text-anchor="middle" fill="#2F6FDF">${fmt(91)}</text>
        <text x="255" y="${172 - 68 * 1.6}" font-size="14" font-weight="bold" text-anchor="middle" fill="#E67E22">${fmt(68)}</text>
        <text x="135" y="198" font-size="13" text-anchor="middle" fill="#333">${T.gA}</text><text x="255" y="198" font-size="13" text-anchor="middle" fill="#333">${T.gB}</text></svg>
      <div style="position:absolute;left:22px;top:282px;font-size:12px;color:#444">${T.gNote}</div>
      <div style="position:absolute;left:22px;top:306px;font-size:10px;color:#666">${T.gSrc}</div>
      <div style="position:absolute;right:14px;top:282px;font-size:10px;color:#8592a0">${T.gBackup}</div>
      <div style="position:absolute;right:14px;bottom:10px;font-size:10px;color:#666">${T.page}</div>`;
  }

  function folienscheck(root) {
    root.innerHTML = `<div class="fc-wrap" style="font-family:Arial,'Liberation Sans',sans-serif;display:flex;flex-wrap:wrap;gap:18px;max-width:1130px;margin:6px auto 0;text-align:left;align-items:flex-start">
      <div class="fc-box" style="position:relative;flex:0 0 auto;width:600px;height:338px;border:1px solid #c9d2da;border-radius:6px;box-shadow:0 2px 10px rgba(16,40,60,.12);overflow:hidden;background:#fff">
        <div class="fc-slide" style="position:absolute;left:0;top:0;width:600px;height:338px;transform-origin:0 0"></div></div>
      <div style="flex:1 1 300px;font-size:16px;min-width:280px">
        <div style="font-size:19px;font-weight:bold;margin-bottom:6px">${T.found}: <span class="fc-n">0</span> ${T.of} ${F.length}</div>
        <div class="fc-list" style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px"></div>
        <div class="fc-msg" style="min-height:7.5em;line-height:1.35;color:#13202b;background:#f4f8fb;border-radius:8px;padding:8px 10px"></div>
        <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
          <button type="button" class="fc-toggle" style="font:15px Arial,sans-serif;padding:6px 12px;border-radius:8px;border:1px solid #0070a0;background:#0070a0;color:#fff;cursor:pointer"></button>
          <button type="button" class="fc-reset" style="font:15px Arial,sans-serif;padding:6px 12px;border-radius:8px;border:1px solid #bfe5f6;background:#f2fbfe;color:#035d82;cursor:pointer">${T.reset}</button>
        </div>
        <input type="hidden" class="fc-found" value=""><input type="hidden" class="fc-view" value="orig">
      </div></div>`;
    const slide = root.querySelector('.fc-slide'), found = root.querySelector('.fc-found'), view = root.querySelector('.fc-view');
    const msg = root.querySelector('.fc-msg'), box = root.querySelector('.fc-box');
    function fit() {   // Folien-Attrappe an die verfügbare Breite anpassen (Folien: größer, Lernskript: ggf. kleiner)
      const w = root.clientWidth || 1000;
      const k = w >= 1080 ? 1.2 : Math.min(1, (w - 4) / 600);
      box.style.width = 600 * k + 'px'; box.style.height = 338 * k + 'px'; slide.style.transform = `scale(${k})`;
    }
    window.addEventListener('resize', fit);
    let last = '';
    const ids = () => found.value ? found.value.split(',').filter(Boolean) : [];

    function draw() {
      const f = ids(), gut = view.value === 'gut';
      slide.innerHTML = gut ? slideGut() : slideOrig();
      slide.querySelectorAll('.fc-el').forEach(el => {
        const id = el.dataset.f, i = F.findIndex(x => x[0] === id), hit = f.includes(id);
        Object.assign(el.style, { cursor: 'pointer', borderRadius: '5px', outline: hit ? '2px solid #1f9d6b' : '1px dashed transparent', background: hit ? 'rgba(31,157,107,.08)' : '' });
        if (hit) el.insertAdjacentHTML('beforeend', `<span style="position:absolute;top:-8px;right:-8px;background:#1f9d6b;color:#fff;border-radius:50%;width:17px;height:17px;font-size:11px;line-height:17px;text-align:center;font-weight:bold">${i + 1}</span>`);
        el.addEventListener('mouseenter', () => { if (!f.includes(id)) el.style.outline = '1px dashed #0070a0'; });
        el.addEventListener('mouseleave', () => { if (!f.includes(id)) el.style.outline = '1px dashed transparent'; });
        el.addEventListener('click', () => {
          last = id;
          if (id !== 'ok' && !f.includes(id)) { found.value = [...f, id].join(','); }
          draw();
        });
      });
      root.querySelector('.fc-n').textContent = f.length;
      root.querySelector('.fc-list').innerHTML = F.map((x, i) => `<span style="font-size:13px;border-radius:10px;padding:2px 8px;${f.includes(x[0]) ? 'background:#ddf3ea;color:#11704b;font-weight:bold' : 'background:#eef2f6;color:#8592a0'}">${f.includes(x[0]) ? (i + 1) + ' · ' + x[1] : '?'}</span>`).join('');
      const lf = F.find(x => x[0] === last);
      msg.innerHTML = gut ? '' : last === 'ok' ? `<b>${T.ok}.</b> ${OK}` : lf ? `<b>${F.indexOf(lf) + 1} · ${lf[1]}:</b> ${lf[2]}` : (f.length === F.length ? T.all : T.hint);
      if (gut) msg.innerHTML = (DE ? '<b>Verbesserte Fassung:</b> Aussage als Titel, ein beschriftetes Diagramm als Beleg, farbenblind-taugliche Farben mit direkter Beschriftung, Quellenzeile, Details im Backup.'
                                   : '<b>Improved version:</b> message as headline, one labelled chart as evidence, colour-blind-safe colours with direct labels, source line, details in the backup.');
      else if (f.length === F.length && !lf && last !== 'ok') msg.textContent = T.all;
      root.querySelector('.fc-toggle').textContent = gut ? T.back : T.show;
      const offen = F.filter(x => !f.includes(x[0])).map(x => x[1]);
      root.dataset.kiState = `${T.lbl} – ${T.found} ${f.length} ${T.of} ${F.length}` +
        (f.length ? ': ' + F.filter(x => f.includes(x[0])).map(x => x[1]).join(', ') : '') +
        (offen.length ? `; ${T.open}: ${offen.length}` : '') + `; ${T.view}: ${gut ? T.vG : T.vO}`;
    }
    root.querySelector('.fc-toggle').addEventListener('click', () => { view.value = view.value === 'gut' ? 'orig' : 'gut'; last = ''; draw(); });
    root.querySelector('.fc-reset').addEventListener('click', () => { found.value = ''; view.value = 'orig'; last = ''; draw(); });
    [found, view].forEach(e => { e.addEventListener('input', draw); e.addEventListener('change', draw); });
    root.addEventListener('keydown', ev => ev.stopPropagation());
    fit(); draw();
    if (window.Reveal && Reveal.on) Reveal.on('slidechanged', fit);
  }
  (window.NN_WIDGETS = window.NN_WIDGETS || {}).folienscheck = folienscheck;   // bei widgets.js anmelden
})();
