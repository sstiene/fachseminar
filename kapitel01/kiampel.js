/* Kapitel 1 – KI-Ampel: Fallbeispiele einordnen (ohne Angabe / offenlegen / unzulässig).
 * Einbinden:  ::: {.nn-widget data-widget="kiampel"}
 *             :::
 * Grundlage der Lösungen: Richtlinien von IEEE, Springer Nature, Elsevier, COPE, NeurIPS 2025 und DFG (siehe Folie).
 */
(function () {
  const DE = (document.documentElement.lang || 'de').startsWith('de');
  const T = DE ? { g: 'ohne Angabe', y: 'offenlegen', r: 'unzulässig', pick: 'Wählen Sie für jeden Fall eine Ampelfarbe.',
                   right: 'Passt.', wrong: 'Nicht ganz.', score: 'richtig eingeordnet' }
               : { g: 'no disclosure', y: 'disclose', r: 'not allowed', pick: 'Pick a traffic-light colour for each case.',
                   right: 'Correct.', wrong: 'Not quite.', score: 'classified correctly' };
  const C = { g: '#1f9d6b', y: '#E67E22', r: '#D62728' };
  const F = DE ? [
    ['Ein LLM korrigiert Rechtschreibung und Grammatik in Ihrem selbst geschriebenen Text.', ['g'],
     'Sprachkorrektur eigener Texte gilt bei IEEE und Springer Nature nicht als offenlegungspflichtig (IEEE empfiehlt die Angabe trotzdem).'],
    ['Ein LLM formuliert aus Ihren Stichpunkten zwei Absätze der Einleitung.', ['y'],
     'KI-erzeugter Text ist erlaubt, muss aber offengelegt werden – bei IEEE in den Acknowledgments mit System, Abschnitt und Umfang.'],
    ['Sie tragen ChatGPT als Ko-Autor ein.', ['r'],
     'KI kann keine Verantwortung übernehmen und erfüllt daher keine Autorschaftskriterien (COPE, Springer Nature, Elsevier).'],
    ['Ein Chatbot schlägt fünf Referenzen vor, Sie übernehmen sie ungeprüft.', ['r'],
     'Autorinnen und Autoren sind für alle Referenzen verantwortlich (z. B. NeurIPS-Richtlinie). Chatbots erfinden nachweislich Quellen.'],
    ['Ein LLM annotiert in Ihrer Studie automatisch die Trainingsdaten.', ['y'],
     'Ist KI Teil der Methode, gehört das in den Methodenteil bzw. das Experimental Setup (Springer Nature, NeurIPS).'],
    ['Als Gutachter laden Sie das Manuskript in einen öffentlichen Chatbot, um es zusammenfassen zu lassen.', ['r'],
     'Manuskripte in Begutachtung sind vertraulich. IEEE, Elsevier, Springer Nature, NeurIPS und die DFG untersagen das Hochladen.'],
    ['Ein Bildgenerator erzeugt eine Illustration für Ihr Paper.', ['r', 'y'],
     'Die Regeln unterscheiden sich: Springer Nature erlaubt KI-generierte Bilder grundsätzlich nicht, andere Verlage verlangen Offenlegung. Immer die Richtlinie des Zielorts prüfen.'],
    ['Ein Coding-Assistent hilft beim Auswertungsskript; Sie prüfen und verstehen jede Zeile.', ['y', 'g'],
     'NeurIPS verlangt für reine Programmierhilfe keine Angabe; IEEE zählt erzeugten Code zum offenzulegenden Inhalt. Im Zweifel offenlegen.'],
  ] : [
    ['An LLM corrects spelling and grammar in a text you wrote yourself.', ['g'],
     'Language editing of your own text does not require disclosure at IEEE and Springer Nature (IEEE still recommends it).'],
    ['An LLM turns your bullet points into two paragraphs of the introduction.', ['y'],
     'AI-generated text is allowed but must be disclosed – at IEEE in the acknowledgments, naming system, section and extent.'],
    ['You list ChatGPT as a co-author.', ['r'],
     'AI cannot take responsibility and therefore does not meet authorship criteria (COPE, Springer Nature, Elsevier).'],
    ['A chatbot suggests five references and you copy them without checking.', ['r'],
     'Authors are responsible for all references (e.g. NeurIPS policy). Chatbots demonstrably fabricate sources.'],
    ['An LLM automatically annotates the training data in your study.', ['y'],
     'If AI is part of the method, describe it in the methods or experimental setup (Springer Nature, NeurIPS).'],
    ['As a reviewer you upload the manuscript to a public chatbot to get a summary.', ['r'],
     'Manuscripts under review are confidential. IEEE, Elsevier, Springer Nature, NeurIPS and the DFG prohibit uploading them.'],
    ['An image generator creates an illustration for your paper.', ['r', 'y'],
     'Rules differ: Springer Nature generally does not permit AI-generated images, other publishers require disclosure. Always check the venue\'s policy.'],
    ['A coding assistant helps with your analysis script; you check and understand every line.', ['y', 'g'],
     'NeurIPS does not require reporting pure programming aids; IEEE counts generated code as content to disclose. When in doubt, disclose.'],
  ];

  function kiampel(root) {
    const id = 'ka' + Math.random().toString(36).slice(2, 7);
    root.innerHTML = `<div style="font-family:Arial,'Liberation Sans',sans-serif;max-width:1000px;margin:0 auto;text-align:left">
      <div class="ka-score" style="font-size:15px;color:#5b6874;margin-bottom:6px">${T.pick}</div>
      <table style="border-collapse:collapse;width:100%;font-size:16px">${F.map((f, i) => `
        <tr style="border-top:1px solid #e3e8ee"><td style="padding:5px 8px 5px 0;line-height:1.25;border:none;text-align:left">${i + 1}. ${f[0]}</td>
        <td style="white-space:nowrap;padding:3px 0;border:none">${['g', 'y', 'r'].map(k => `
          <label title="${T[k]}" style="display:inline-flex;align-items:center;gap:3px;margin-left:8px;cursor:pointer;font-size:14px">
          <input type="radio" name="${id}-${i}" value="${k}" style="accent-color:${C[k]}"><span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:${C[k]}"></span>${T[k]}</label>`).join('')}
          <span class="ka-mark" style="display:inline-block;width:1.2em;text-align:center;font-weight:bold"></span></td></tr>`).join('')}
      </table>
      <div class="ka-fb" style="min-height:2.6em;margin-top:8px;padding:6px 10px;border-radius:8px;background:#f4f8fb;font-size:15px;line-height:1.35"></div></div>`;
    const rows = [...root.querySelectorAll('tr')], fb = root.querySelector('.ka-fb'), sc = root.querySelector('.ka-score');
    function update(focus) {
      let n = 0, ok = 0; const st = [];
      rows.forEach((tr, i) => {
        const sel = tr.querySelector('input:checked'), mark = tr.querySelector('.ka-mark');
        if (!sel) { mark.textContent = ''; return; }
        n++; const good = F[i][1].includes(sel.value); if (good) ok++;
        mark.textContent = good ? '✓' : '✗'; mark.style.color = good ? C.g : C.r;
        st.push(`${i + 1}: ${T[sel.value]}${good ? '' : ' (' + (DE ? 'erwartet' : 'expected') + ': ' + F[i][1].map(k => T[k]).join('/') + ')'}`);
      });
      sc.textContent = n ? `${ok} / ${F.length} ${T.score}` : T.pick;
      if (focus != null) {
        const sel = rows[focus].querySelector('input:checked'); const good = F[focus][1].includes(sel.value);
        fb.innerHTML = `<b style="color:${good ? C.g : C.r}">${focus + 1}. ${good ? T.right : T.wrong}</b> ${F[focus][2]}`;
      }
      root.dataset.kiState = (DE ? 'KI-Ampel – ' : 'AI traffic light – ') + (st.join('; ') || (DE ? 'noch nichts gewählt' : 'nothing chosen yet'));
    }
    rows.forEach((tr, i) => tr.querySelectorAll('input').forEach(inp => {
      inp.addEventListener('change', () => update(i));
      inp.addEventListener('keydown', e => e.stopPropagation());
    }));
    update();
  }
  (window.NN_WIDGETS = window.NN_WIDGETS || {}).kiampel = kiampel;   // bei widgets.js anmelden
})();
