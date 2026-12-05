/* Kursangaben für den gemeinsamen Motor (kapitelNN/widgets.js): KI-Tutor, Lernsession, Feedback.
 * Das ist die einzige kursspezifische JavaScript-Datei – widgets.js ist in allen Vorlesungen identisch.
 * Geladen von index.html und kapitelNN/widgets.html (vor widgets.js). Nach Änderungen alle Kapitel neu rendern
 * (das Lernskript bettet die Datei ein).
 */
window.KURS = {
  id: 'fachseminar',                              // = Repository-Name; Präfix für Lernsessions im Browser
  repo: 'https://github.com/sstiene/fachseminar', // Feedback-Issues, Link zur Tutor-Anleitung
  url: 'https://sstiene.github.io/fachseminar/',  // veröffentlichte Seite (auch für tools/downloads.py)
  titel: { de: "Fachseminar: Wissenschaftliches Arbeiten", en: "Specialist Seminar: Academic Research and Writing" },
  art: { de: "Lehrveranstaltung", en: "seminar" },              // Art der Veranstaltung …
  artGen: { de: "des Seminars", en: "the seminar" },   // … im Genitiv bzw. mit Artikel …
  artZu: { de: "zum Seminar", en: "about the seminar" }, // … und mit „zu“ (nur DE genutzt)
  niveau: { de: "Master-Niveau", en: "master's level" },
  kontext: { de: "Masterstudiengang, Fakultät Ingenieurwissenschaften und Informatik", en: "master's programme, Faculty of Engineering and Computer Science" },
  beispiel: { de: "Gib mir ein Beispiel aus der Landwirtschaft.", en: "Give me an example from agriculture." },
  thema: { de: "zum Schneeballverfahren", en: "on snowballing" },          // Beispiel „Zeig mir die Folie …“
  themaWo: { de: "Wo wird das Schneeballverfahren erklärt?", en: "Where is snowballing explained?" }
};
