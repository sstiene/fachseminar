# -*- coding: utf-8 -*-
"""Abbildungen für das Fachseminar „Wissenschaftliches Arbeiten“ (alle Kapitel; Kopie in jedem Kapitelordner).
Alle Abbildungen sind Code -> eigene Werke, DE/EN über den Parameter L.
Als „schematisch“ oder „Beispielwerte“ markierte Zahlen illustrieren Zusammenhänge und sind keine Messergebnisse."""
import numpy as np
import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch, Polygon
import functools

plt.rcParams.update({
    'font.family': 'sans-serif', 'font.sans-serif': ['Arial', 'Liberation Sans', 'DejaVu Sans'],
    'font.size': 13, 'svg.fonttype': 'path', 'mathtext.fontset': 'cm',
    'axes.spines.top': False, 'axes.spines.right': False,
})
BLUE, ORANGE, GREEN, RED, GREY, PURPLE, CYAN = '#2F6FDF', '#E67E22', '#1f9d6b', '#D62728', '#888888', '#8E44AD', '#00B0F0'
LIGHT = {'blue': '#E3EDFB', 'orange': '#FCEBDC', 'green': '#DDF3EA', 'red': '#F9DEDE', 'grey': '#EEEEEE', 'purple': '#EFE3F6', 'cyan': '#DDF4FD'}


def _show(f):
    @functools.wraps(f)
    def w(*a, **k):
        f(*a, **k); plt.show()
    return w


def _de(lang, de, en):
    return de if lang == 'de' else en


def _box(ax, x, y, w, h, text, fc, ec, fs=12, bold=False, tc='#13202b'):
    ax.add_patch(FancyBboxPatch((x - w / 2, y - h / 2), w, h, boxstyle='round,pad=0.02,rounding_size=0.12',
                                fc=fc, ec=ec, lw=1.6))
    ax.text(x, y, text, ha='center', va='center', fontsize=fs, color=tc, fontweight='bold' if bold else 'normal',
            linespacing=1.25)


def _arrow(ax, x0, y0, x1, y1, color=GREY, style='-|>', lw=1.6, rad=0.0):
    ax.annotate('', xy=(x1, y1), xytext=(x0, y0),
                arrowprops=dict(arrowstyle=style, color=color, lw=lw, shrinkA=2, shrinkB=2,
                                connectionstyle=f'arc3,rad={rad}'))


# ---------------------------------------------------------------- Kapitel 1
@_show
def publikationsweg(L='de', figsize=(11, 3.6)):
    """Schematischer Weg eines Papers von der Einreichung bis zur Veröffentlichung."""
    fig, ax = plt.subplots(figsize=figsize)
    ax.set_xlim(0, 11); ax.set_ylim(0, 3.6); ax.axis('off')
    steps = [(0.85, _de(L, 'Einreichung', 'Submission'), 'blue', BLUE),
             (2.7, _de(L, 'Formale\nPrüfung', 'Desk\ncheck'), 'grey', GREY),
             (4.55, _de(L, 'Begutachtung\n(2–4 Gutachten)', 'Peer review\n(2–4 reviews)'), 'purple', PURPLE),
             (6.4, _de(L, 'Entscheidung', 'Decision'), 'orange', ORANGE),
             (8.25, _de(L, 'Camera-\nready', 'Camera-\nready'), 'green', GREEN),
             (10.1, _de(L, 'Veröffent-\nlichung', 'Publi-\ncation'), 'green', GREEN)]
    y = 2.3
    for x, t, c, e in steps:
        _box(ax, x, y, 1.5, 1.0, t, LIGHT[c], e, fs=11.5)
    for (x0, *_), (x1, *_) in zip(steps[:-1], steps[1:]):
        _arrow(ax, x0 + 0.78, y, x1 - 0.78, y)
    # Abzweigungen
    _box(ax, 2.7, 0.55, 1.5, 0.6, _de(L, 'Desk reject', 'Desk reject'), LIGHT['red'], RED, fs=11)
    _arrow(ax, 2.7, y - 0.52, 2.7, 0.88, color=RED)
    _box(ax, 6.4, 0.55, 1.5, 0.6, _de(L, 'Ablehnung', 'Reject'), LIGHT['red'], RED, fs=11)
    _arrow(ax, 6.4, y - 0.52, 6.4, 0.88, color=RED)
    _box(ax, 5.5, 3.35, 2.4, 0.45, _de(L, 'Überarbeitung + Antwortbrief', 'Revision + response letter'), LIGHT['orange'], ORANGE, fs=10.5)
    _arrow(ax, 6.6, y + 0.52, 6.3, 3.12, color=ORANGE)
    _arrow(ax, 4.6, 3.12, 4.55, y + 0.52, color=ORANGE)
    ax.text(7.33, 2.5, _de(L, 'Annahme', 'accept'), color=GREEN, fontsize=10, fontweight='bold', ha='center')
    fig.tight_layout()


@_show
def ki_ampel_uebersicht(L='de', figsize=(10.5, 3.4)):
    """Typische Regeln von Verlagen/Förderern: grün = ohne Angabe, gelb = mit Offenlegung, rot = unzulässig."""
    fig, ax = plt.subplots(figsize=figsize)
    ax.set_xlim(0, 10.5); ax.set_ylim(0, 3.4); ax.axis('off')
    cols = [(1.75, _de(L, 'meist ohne Angabe', 'usually no disclosure'), GREEN, 'green',
             _de(L, 'Rechtschreibung, Grammatik,\nStil eigener Texte', 'spelling, grammar,\nstyle of own texts')),
            (5.25, _de(L, 'erlaubt – offenlegen', 'allowed – disclose'), ORANGE, 'orange',
             _de(L, 'KI erzeugt Text, Code, Abbildungen\noder ist Teil der Methode', 'AI generates text, code, figures\nor is part of the method')),
            (8.75, _de(L, 'unzulässig', 'not allowed'), RED, 'red',
             _de(L, 'KI als Autor · erfundene Quellen ·\nfremde Manuskripte hochladen', 'AI as author · fabricated refs ·\nuploading others\' manuscripts'))]
    for x, head, c, lc, body in cols:
        ax.add_patch(plt.Circle((x - 1.25, 2.75), 0.22, color=c))
        ax.text(x - 0.9, 2.75, head, va='center', fontsize=13, fontweight='bold', color=c)
        _box(ax, x, 1.35, 3.2, 1.6, body, LIGHT[lc], c, fs=11.5)
    fig.tight_layout()


# ---------------------------------------------------------------- Kapitel 2
@_show
def schneeball(L='de', figsize=(10, 4.2)):
    """Rückwärts- und Vorwärts-Schneeballsuche auf einer Zeitachse (schematisch)."""
    rng = np.random.default_rng(3)
    fig, ax = plt.subplots(figsize=figsize)
    ax.set_xlim(2004, 2027); ax.set_ylim(-0.3, 4.3)
    for s in ['left', 'top', 'right']:
        ax.spines[s].set_visible(False)
    ax.set_yticks([])
    ax.set_xlabel(_de(L, 'Erscheinungsjahr', 'year of publication'))
    sx, sy = 2016, 2.0
    back = [(2006 + rng.uniform(0, 8), rng.uniform(0.3, 3.8)) for _ in range(6)]
    fwd = [(2018 + rng.uniform(0, 7.5), rng.uniform(0.3, 3.8)) for _ in range(7)]
    for x, y in back:
        _arrow(ax, sx - 0.3, sy, x + 0.25, y, color=BLUE, lw=1.3)
        ax.plot(x, y, 'o', ms=11, color=LIGHT['blue'], mec=BLUE, mew=1.6)
    for x, y in fwd:
        _arrow(ax, x - 0.25, y, sx + 0.3, sy, color=ORANGE, lw=1.3)
        ax.plot(x, y, 'o', ms=11, color=LIGHT['orange'], mec=ORANGE, mew=1.6)
    ax.plot(sx, sy, 'o', ms=22, color=PURPLE)
    ax.text(sx, sy - 0.48, _de(L, 'Startpaper', 'seed paper'), ha='center', fontsize=12, color=PURPLE, fontweight='bold')
    ax.text(2005, 4.1, _de(L, '← rückwärts: Referenzen des Startpapers', '← backward: references of the seed'), color=BLUE, fontsize=12)
    ax.text(2026.8, 4.1, _de(L, 'vorwärts: Papers, die es zitieren →', 'forward: papers citing it →'), color=ORANGE, fontsize=12, ha='right')
    fig.tight_layout()


@_show
def drei_durchgaenge(L='de', figsize=(10, 3.0)):
    """Drei Lesedurchgänge nach Keshav (2007), Dauer grob."""
    fig, ax = plt.subplots(figsize=figsize)
    ax.set_xlim(0, 10); ax.set_ylim(0, 3); ax.axis('off')
    rows = [(_de(L, '1. Durchgang', '1st pass'), 0.9, _de(L, '5–10 min · Titel, Abstract, Einleitung, Überschriften, Fazit', '5–10 min · title, abstract, intro, headings, conclusions'), BLUE, 'blue'),
            (_de(L, '2. Durchgang', '2nd pass'), 3.2, _de(L, 'bis ~1 h · Abbildungen genau, Notizen, offene Referenzen', 'up to ~1 h · figures in detail, notes, unread refs'), ORANGE, 'orange'),
            (_de(L, '3. Durchgang', '3rd pass'), 6.6, _de(L, 'Stunden · Arbeit gedanklich nachbauen, Annahmen prüfen', 'hours · virtually re-implement, challenge assumptions'), PURPLE, 'purple')]
    for i, (name, w, txt, c, lc) in enumerate(rows):
        y = 2.45 - i * 0.95
        ax.text(0, y, name, va='center', fontsize=12.5, fontweight='bold', color=c)
        ax.add_patch(FancyBboxPatch((1.9, y - 0.3), w, 0.6, boxstyle='round,pad=0.01,rounding_size=0.1', fc=LIGHT[lc], ec=c, lw=1.5))
        ax.text(1.9 + w + 0.15, y, txt, va='center', fontsize=11.5) if w < 6 else ax.text(2.05, y, txt, va='center', fontsize=11.5)
    fig.tight_layout()


@_show
def prisma_fluss(L='de', figsize=(9.5, 3.6)):
    """Auswahl in einer systematischen Recherche, angelehnt an PRISMA 2020 (Beispielwerte)."""
    fig, ax = plt.subplots(figsize=figsize)
    ax.set_xlim(0, 9.5); ax.set_ylim(0, 3.6); ax.axis('off')
    steps = [(1.0, _de(L, 'Gefunden\nn = 412', 'Identified\nn = 412'), 'blue', BLUE),
             (3.5, _de(L, 'Titel/Abstract\ngeprüft\nn = 318', 'Titles/abstracts\nscreened\nn = 318'), 'cyan', CYAN),
             (6.0, _de(L, 'Volltext\ngeprüft\nn = 61', 'Full text\nassessed\nn = 61'), 'orange', ORANGE),
             (8.5, _de(L, 'Eingeschlossen\nn = 24', 'Included\nn = 24'), 'green', GREEN)]
    for x, t, c, e in steps:
        _box(ax, x, 2.35, 1.9, 1.25, t, LIGHT[c], e, fs=11.5)
    for (x0, *_), (x1, *_) in zip(steps[:-1], steps[1:]):
        _arrow(ax, x0 + 0.98, 2.35, x1 - 0.98, 2.35)
    outs = [(2.25, _de(L, 'Duplikate\nn = 94', 'duplicates\nn = 94')), (4.75, _de(L, 'ausgeschlossen\nn = 257', 'excluded\nn = 257')),
            (7.25, _de(L, 'ausgeschlossen\nn = 37 (mit Grund)', 'excluded\nn = 37 (with reason)'))]
    for x, t in outs:
        _box(ax, x, 0.55, 1.9, 0.8, t, LIGHT['grey'], GREY, fs=10.5)
        _arrow(ax, x, 2.35, x, 0.97, color=GREY)
    fig.tight_layout()


# ---------------------------------------------------------------- Kapitel 3
@_show
def sanduhr(L='de', figsize=(6.4, 4.6)):
    """IMRaD als Sanduhr: breit – eng – breit."""
    fig, ax = plt.subplots(figsize=figsize)
    ax.set_xlim(-3.2, 3.2); ax.set_ylim(0, 6); ax.axis('off')
    ax.add_patch(Polygon([(-2.8, 5.8), (2.8, 5.8), (0.75, 3.9), (-0.75, 3.9)], fc=LIGHT['blue'], ec=BLUE, lw=1.6))
    ax.add_patch(Polygon([(-0.75, 3.9), (0.75, 3.9), (0.75, 2.1), (-0.75, 2.1)], fc=LIGHT['orange'], ec=ORANGE, lw=1.6))
    ax.add_patch(Polygon([(-0.75, 2.1), (0.75, 2.1), (2.8, 0.2), (-2.8, 0.2)], fc=LIGHT['green'], ec=GREEN, lw=1.6))
    ax.text(0, 5.2, _de(L, 'Einleitung', 'Introduction'), ha='center', fontsize=13, fontweight='bold')
    ax.text(0, 4.55, _de(L, 'allgemein → spezifisch', 'general → specific'), ha='center', fontsize=11)
    ax.text(0, 3.25, _de(L, 'Methode', 'Methods'), ha='center', fontsize=12, fontweight='bold')
    ax.text(0, 2.6, _de(L, 'Ergebnisse', 'Results'), ha='center', fontsize=12, fontweight='bold')
    ax.text(0, 1.35, _de(L, 'Diskussion', 'Discussion'), ha='center', fontsize=13, fontweight='bold')
    ax.text(0, 0.7, _de(L, 'spezifisch → allgemein', 'specific → general'), ha='center', fontsize=11)
    fig.tight_layout()


@_show
def trichter(L='de', figsize=(6.4, 4.4)):
    """Aufbau einer Einleitung als Trichter."""
    fig, ax = plt.subplots(figsize=figsize)
    ax.set_xlim(-3.3, 3.3); ax.set_ylim(0, 5.3); ax.axis('off')
    rows = [(_de(L, 'Motivation: Warum ist das Thema wichtig?', 'Motivation: why does it matter?'), 3.1, 'blue', BLUE),
            (_de(L, 'Stand der Forschung (kurz)', 'State of the art (brief)'), 2.5, 'cyan', CYAN),
            (_de(L, 'Lücke: Was fehlt noch?', 'Gap: what is missing?'), 1.95, 'orange', ORANGE),
            (_de(L, 'Unser Ansatz', 'Our approach'), 1.45, 'purple', PURPLE),
            (_de(L, 'Beiträge (Liste)', 'Contributions (list)'), 1.0, 'green', GREEN)]
    for i, (t, hw, lc, c) in enumerate(rows):
        y0 = 5.1 - i * 1.0
        nhw = rows[i + 1][1] if i + 1 < len(rows) else 0.75
        ax.add_patch(Polygon([(-hw, y0), (hw, y0), (nhw, y0 - 0.9), (-nhw, y0 - 0.9)], fc=LIGHT[lc], ec=c, lw=1.4))
        ax.text(0, y0 - 0.45, t, ha='center', va='center', fontsize=11.5)
    fig.tight_layout()


@_show
def diagramm_vorher_nachher(L='de', figsize=(11, 3.8)):
    """Dieselben Beispielwerte schlecht und gut dargestellt."""
    cats = ['A', 'B', 'C', 'D']
    vals = np.array([0.81, 0.86, 0.79, 0.91])
    fig, (a1, a2) = plt.subplots(1, 2, figsize=figsize)
    a1.bar(cats, vals, color=['#ff0000', '#00ff00', '#0000ff', '#ffff00'], edgecolor='k', hatch='//')
    a1.grid(True, which='both', color='k', lw=0.8)
    a1.set_title(_de(L, 'vorher: Ergebnis', 'before: result'), fontsize=12)
    a1.set_ylim(0.75, 0.93)
    a1.legend(['acc'], loc='upper left', fontsize=9)
    m = ['A', 'B', 'C', _de(L, 'Ours', 'Ours')]
    colors = [GREY, GREY, GREY, BLUE]
    a2.bar(m, vals * 100, color=colors)
    a2.set_ylim(0, 100)
    a2.set_ylabel(_de(L, 'Genauigkeit in %', 'accuracy in %'))
    a2.set_xlabel(_de(L, 'Methode', 'method'))
    for x, v in zip(m, vals * 100):
        a2.text(x, v + 1.5, f'{v:.0f}', ha='center', fontsize=11)
    a2.set_title(_de(L, 'nachher: klar beschriftet, Achse ab 0', 'after: labelled, axis from 0'), fontsize=12)
    fig.tight_layout()


# ---------------------------------------------------------------- Kapitel 4
@_show
def review_zeitplan(L='de', figsize=(11, 2.9)):
    """Typischer Ablauf einer Konferenzbegutachtung (schematische Wochen)."""
    fig, ax = plt.subplots(figsize=figsize)
    ax.set_xlim(-0.5, 16.5); ax.set_ylim(0, 2.9); ax.axis('off')
    ax.plot([0, 16], [1.1, 1.1], color=GREY, lw=2)
    ev = [(0, _de(L, 'Deadline', 'deadline'), BLUE), (1.5, _de(L, 'Zuteilung\n(Bidding)', 'assignment\n(bidding)'), GREY),
          (6, _de(L, 'Gutachten\nfällig', 'reviews\ndue'), PURPLE), (8, 'Rebuttal', ORANGE),
          (10, _de(L, 'Diskussion\nim PC', 'PC\ndiscussion'), PURPLE), (12, _de(L, 'Entscheidung', 'decision'), GREEN),
          (15, 'Camera-ready', GREEN)]
    for x, t, c in ev:
        ax.plot(x, 1.1, 'o', ms=13, color=c)
        ax.text(x, 1.55, t, ha='center', va='bottom', fontsize=11)
    for w in range(0, 17, 2):
        ax.text(w, 0.55, _de(L, f'Wo. {w}', f'wk {w}'), ha='center', fontsize=9.5, color=GREY)
    fig.tight_layout()


@_show
def neurips_konsistenz(L='de', figsize=(7.5, 3.6)):
    """NeurIPS-Experiment 2014: Uneinigkeit zweier unabhängiger Komitees (Werte nach Cortes & Lawrence)."""
    fig, ax = plt.subplots(figsize=figsize)
    labels = [_de(L, 'alle doppelt\nbegutachteten Papers', 'all papers\nreviewed twice'),
              _de(L, 'Liste der\nangenommenen Papers', 'list of\naccepted papers')]
    vals = [25.9, 57]
    ax.barh(labels, vals, color=[CYAN, ORANGE], height=0.55)
    for i, v in enumerate(vals):
        ax.text(v + 1.5, i, f'{v:.1f} %'.replace('.', ',') if L == 'de' else f'{v:.1f} %', va='center', fontsize=12, fontweight='bold')
    ax.set_xlim(0, 75)
    ax.set_xlabel(_de(L, 'Anteil mit abweichender Entscheidung', 'share with a different decision'))
    ax.invert_yaxis()
    fig.tight_layout()


# ---------------------------------------------------------------- Kapitel 5
@_show
def vortrag_zeitplan(L='de', figsize=(11, 2.6)):
    """Beispielaufteilung eines 15-Minuten-Konferenzvortrags (Richtwerte, keine Messwerte)."""
    fig, ax = plt.subplots(figsize=figsize)
    teile = [(2, _de(L, 'Einstieg &\nMotivation', 'opening &\nmotivation'), LIGHT['blue'], BLUE),
             (2, _de(L, 'Problem &\nLücke', 'problem &\ngap'), LIGHT['purple'], PURPLE),
             (4, _de(L, 'Ansatz', 'approach'), LIGHT['cyan'], CYAN),
             (5, _de(L, 'Ergebnisse', 'results'), LIGHT['green'], GREEN),
             (2, _de(L, 'Fazit', 'conclusion'), LIGHT['orange'], ORANGE)]
    x = 0
    for d, t, fc, ec in teile:
        ax.add_patch(FancyBboxPatch((x + 0.04, 0.9), d - 0.08, 1.0, boxstyle='round,pad=0,rounding_size=0.12', fc=fc, ec=ec, lw=1.6))
        ax.text(x + d / 2, 1.4, t, ha='center', va='center', fontsize=12 if d > 2 else 11.5, linespacing=1.2)
        ax.text(x + d / 2, 0.62, f'{d} min', ha='center', va='center', fontsize=11, color='#5b6874')
        x += d
    ax.add_patch(FancyBboxPatch((15.2, 0.9), 4.6, 1.0, boxstyle='round,pad=0,rounding_size=0.12', fc='white', ec=GREY, lw=1.4, ls='--'))
    ax.text(17.5, 1.4, _de(L, 'Fragen &\nDiskussion', 'questions &\ndiscussion'), ha='center', va='center', fontsize=12, color='#5b6874', linespacing=1.2)
    ax.text(17.5, 0.62, '+ 5 min', ha='center', va='center', fontsize=11, color='#5b6874')
    ax.annotate('', xy=(15, 2.25), xytext=(0, 2.25), arrowprops=dict(arrowstyle='<->', color=GREY, lw=1.3))
    ax.text(7.5, 2.42, _de(L, '15 Minuten Vortrag  ·  etwa 1 Folie pro Minute → 12–15 Folien',
                           '15-minute talk  ·  about 1 slide per minute → 12–15 slides'), ha='center', va='bottom', fontsize=12)
    ax.set_xlim(-0.2, 20); ax.set_ylim(0.3, 2.95); ax.axis('off')
    fig.tight_layout()
