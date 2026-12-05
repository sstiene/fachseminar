# Specialist Seminar: Academic Research and Writing (Fachseminar: Wissenschaftliches Arbeiten)

Seminar material by Prof. Dr. Stefan Stiene, Osnabrück University of Applied Sciences (Hochschule Osnabrück).
Slides (reveal.js) and study notes are generated from Markdown with [Quarto](https://quarto.org) – in German and English.
Four lectures on publishing, literature search, writing and peer review, each with a section on AI in academic work.
The engine (slides layout, AI tutor, learning session, feedback) is shared with
[Grundlagen der Künstlichen Intelligenz](https://github.com/sstiene/grundlagen_der_ki).

**Online:** https://sstiene.github.io/fachseminar/

## Chapters

| Chapter | Slides | Study notes |
|---|---|---|
| 1 Science and publishing | [German](kapitel01/kapitel01.html) · [English](kapitel01/kapitel01.en.html) | [German](kapitel01/kapitel01-skript.html) · [English](kapitel01/kapitel01.en-skript.html) |
| 2 Literature search and reading | [German](kapitel02/kapitel02.html) · [English](kapitel02/kapitel02.en.html) | [German](kapitel02/kapitel02-skript.html) · [English](kapitel02/kapitel02.en-skript.html) |
| 3 Scientific writing | [German](kapitel03/kapitel03.html) · [English](kapitel03/kapitel03.en.html) | [German](kapitel03/kapitel03-skript.html) · [English](kapitel03/kapitel03.en-skript.html) |
| 4 Reviewing and responding | [German](kapitel04/kapitel04.html) · [English](kapitel04/kapitel04.en.html) | [German](kapitel04/kapitel04-skript.html) · [English](kapitel04/kapitel04.en-skript.html) |
| 5 Scientific presentation | [German](kapitel05/kapitel05.html) · [English](kapitel05/kapitel05.en.html) | [German](kapitel05/kapitel05-skript.html) · [English](kapitel05/kapitel05.en-skript.html) |

## Using the slides

- Arrow keys / space: next · **F**: full screen · **S**: speaker view · **O** / Esc: overview · **M** or ☰: menu
- **I** or “📖 Learn more”: background text and further links for the slide
- **K** or “🤖 Ask AI”: AI tutor that knows the current slide (guide: [AI-TUTOR.md](AI-TUTOR.md))
- **📝 Notes** (key W) and **💾 Learning session** (bottom left): save notes, AI history and widget settings as a file on your computer

## Building it yourself

```bash
pip install jupyter matplotlib numpy
cd kapitel01 && quarto render && cd ..   # same for kapitel02–04
python tools/folienindex.py              # slide search index for the AI tutor
python tools/downloads.py kapitel01      # PDF + PowerPoint (needs playwright, python-pptx)
```

Course settings (title, AI tutor persona, repository) are in `kurs.js`. Instructions for AI agents: [AGENTS.md](AGENTS.md).

## License

Texts and own figures: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) – see [LICENSE](LICENSE) for exceptions (e.g. the university logo).
