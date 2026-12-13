"""Erklärvideo für Lehrkräfte: Mathe interaktiv – Übersicht, Bedienung, Material, Fuchshefte, Lehrkraft, Wege.

    uv run --project docs/video python docs/video/aufnahme/video_mathe.py
    PROBE=1 …                    # zusätzlich ein Standbild am Ende jeder Szene (ausgabe/<name>/probe/)

Aufgenommen werden index.html und dist/ aus dem Projektordner (eingecheckt, nicht neu bauen).
Szenen-IDs mit Kapitelpräfix (k1-…); die Texte stehen in sprecher/mathe-interaktiv.json.
LearningView und Moodle zeigt Remotion als Grafik (keine Aufnahme einer fremden Plattform).
Die Kinder im Lehrkraftbereich (Elif, Ben, Tom) sind ausgedacht; ihren Lernstand setzt
lernstand.js im geöffneten Heft, Mia bearbeitet ihr Heft live in der Aufnahme.
"""

from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from werkzeug import Aufnahme  # noqa: E402

NAME = "mathe-interaktiv"
HIER = Path(__file__).resolve().parent
LERNSTAND = (HIER / "lernstand.js").read_text(encoding="utf-8")
# [Name, bearbeitete Seiten, Anteil Lücken mit Fehlversuch, Startwert]
KINDER = [["Elif", 12, 0.12, 7], ["Ben", 6, 0.3, 3], ["Tom", 20, 0.05, 11]]
HEFT9 = "dist/heft9f_interaktiv.html"
FUCHS = "dist/fu2heft01_interaktiv.html"


def zeige(a: Aufnahme, sel, warte: float = 1.4) -> None:
    """Maus zum ersten sichtbaren Treffer führen (ohne zu scrollen), damit der Blick folgt."""
    treffer = a.seite.locator(sel) if isinstance(sel, str) else sel
    for el in treffer.all():
        bb = el.bounding_box()
        if bb and bb["width"] > 4 and 0 <= bb["y"] < a.hoehe - 20:
            a.bewegen(bb["x"] + bb["width"] / 2, min(bb["y"] + bb["height"] / 2, a.hoehe - 30), dauer=0.8)
            a.pause(warte)
            return


def ersetzen(a: Aufnahme, ziel, text: str) -> None:
    """In eine Lücke klicken, alten Inhalt markieren und neu tippen."""
    a.klick(ziel, nachher=0.15)
    a.seite.keyboard.press("Control+A")
    a.seite.keyboard.press("Backspace")  # leeren: erst dann zählt die nächste falsche Eingabe als neuer Fehlversuch
    a.pause(0.2)
    a.schreiben(text, tempo=120)


def heft_mit(a: Aufnahme, pfad: str, name: str = "Mia") -> None:
    """Heft öffnen und gleich als Kind anmelden (nur hinter schnitt_an aufrufen)."""
    a.gehe(pfad)
    a.seite.evaluate("n => begin(n)", name)
    a.pause(0.5)


def werkzeug(a: Aufnahme, sid: str, heft: str, reiter: int | None = None) -> None:
    """Neue Szene: Heft im Schnitt öffnen, sichtbar den Material-Knopf drücken, auf das Material zoomen."""
    a.szene(sid)
    a.schnitt_an()
    heft_mit(a, f"dist/{heft}_interaktiv.html")
    a.schnitt_aus()
    a.klick("#toolBtn", nachher=0.6)
    if reiter is not None:
        a.klick(a.seite.locator("#tool .ttab").nth(reiter), nachher=0.6)
    a.zoom_auf("#tool", rand=16)
    a.pause(0.8)


def tool_tipp(a: Aufnahme, sel: str, n: int, nachher: float = 0.5) -> None:
    """n-tes Element im Material antippen (nach jedem Tipp zeichnet das Material neu)."""
    a.klick(a.seite.locator(f"#tool {sel}").nth(n), nachher=nachher)


def knopf(a: Aufnahme, text: str, nachher: float = 0.6) -> None:
    a.klick(a.seite.locator("#tool button", has_text=text).first, nachher=nachher)


def modal_scrollen(a: Aufnahme, sel: str) -> None:
    a.seite.evaluate("s => document.querySelector('#modal').querySelector(s).scrollIntoView({behavior: 'smooth', block: 'start'})", sel)
    a.pause(1.4)


def main() -> None:
    with Aufnahme(NAME) as a:
        s = a.seite
        a.start()

        # ---------------------------------------------------------------- 1 Überblick
        a.szene("k1-start")
        a.pause(1.5)
        zeige(a, ".facts span, .facts > *", 1.2)
        a.zoom_auf(".hero", rand=10)
        a.pause(5.0)

        a.szene("k1-reiter")
        a.klick('.tab[data-k="k1"]', nachher=1.0)
        a.klick('.tab[data-k="k3"]', nachher=1.0)
        a.klick('.tab[data-k="k4"]', nachher=1.0)
        a.klick('.tab[data-k="k2"]', nachher=0.8)
        a.zoom_auf(".jump", rand=20)
        for el in s.locator(".jump a:visible").all()[:6]:
            bb = el.bounding_box()
            if bb:
                a.bewegen(bb["x"] + bb["width"] / 2, bb["y"] + bb["height"] / 2, dauer=0.5)
                a.pause(0.7)
        a.pause(1.0)

        a.szene("k1-suche")
        a.tippen("#q", "Uhrzeit", tempo=110)
        a.pause(2.2)
        a.scrollen_zu("article.card:visible", oben=260, dauer=1.0)
        a.pause(1.4)
        a.seite.fill("#q", "")
        a.seite.dispatch_event("#q", "input")
        a.seite.evaluate("scrollTo(0, 0)")
        a.pause(0.4)

        a.szene("k1-karte")
        karte = s.locator(f'article.card:has(a[href="{HEFT9}"])')
        a.scrollen_zu(karte, oben=220, dauer=1.2)
        a.zoom_auf(karte, rand=24)
        a.pause(0.8)
        for sel in ["a.btn.pri", "a.btn:not(.pri):not(.ghost)", "a.btn.ghost"]:
            zeige(a, karte.locator(sel), 1.6)
        a.pause(1.0)

        # ---------------------------------------------------------------- 2 Ein Heft bedienen
        a.szene("k2-start")
        a.neuer_tab(lambda: a.klick(karte.locator("a.btn.pri")))
        s = a.seite
        s.locator(".start input").wait_for()
        a.pause(1.2)
        zeige(a, ".start p:last-child", 1.4)
        a.tippen(".start input", "Mia", tempo=160)
        a.klick(".start button.pri", nachher=1.2)

        a.szene("k2-tipp")
        a.klick("#bNext", nachher=1.0)
        a.zoom_auf(".tip", rand=16)
        zeige(a, ".tip .bub", 1.6)
        a.klick(".tip .say", nachher=1.4)
        a.zoom_aus()
        a.klick("h1.pt .say", nachher=1.0)
        zeige(a, "section.task .say", 1.4)

        a.szene("k2-luecken")
        reihe = "section.task:first-of-type .item:nth-child(-n+3)"
        a.scrollen_zu("section.task", oben=80, dauer=0.8)
        a.zoom_auf(reihe, rand=24, unten=70)
        a.pause(0.6)
        a.tippen('input.bl[data-k="1.0.1.0.0"]', "4", tempo=120)
        a.pause(1.2)
        a.tippen('input.bl[data-k="1.0.2.0.0"]', "8", tempo=120)
        a.pause(2.2)
        ersetzen(a, 'input.bl[data-k="1.0.2.0.0"]', "7")
        a.pause(3.6)
        ersetzen(a, 'input.bl[data-k="1.0.2.0.0"]', "9")
        a.pause(1.6)

        a.szene("k2-rahmen")
        a.klick("#bNext", nachher=1.0)
        items = s.locator("section.task:first-of-type .item")
        a.zoom_auf("section.task:first-of-type .item:nth-child(-n+3)", rand=24, unten=20)
        a.pause(0.8)
        for i, n in enumerate([4, 7, 9]):
            a.klick(items.nth(i).locator(".vis.rr g.rb").nth(n - 1), nachher=1.0)
        a.pause(1.4)

        a.szene("k2-inhalt")
        a.zoom_auf(".navb", rand=10)
        zeige(a, ".navb .prog", 2.0)
        a.zoom_aus()
        a.pause(0.6)
        a.klick("#bToc", nachher=1.2)
        zeige(a, "#modal .tile.cur", 1.4)
        zeige(a, "#modal .tile >> nth=1", 1.0)
        zeige(a, "#modal .tile >> nth=0", 1.2)
        a.klick("#modal .tile.cur", nachher=1.0)

        # ---------------------------------------------------------------- 3 Material
        a.szene("k3-knopf")
        zeige(a, "#toolBtn", 1.2)
        a.klick("#toolBtn", nachher=0.8)
        a.zoom_auf("#tool", rand=16)
        a.pause(0.8)
        tool_tipp(a, "svg.trr g.rb", 6, nachher=0.9)       # Reihe 1: bis zur 7. Kugel
        tool_tipp(a, "svg.trr g.rb", 10 + 2, nachher=0.9)  # Reihe 2: bis zur 3. Kugel
        knopf(a, "Zahl zeigen", nachher=1.8)

        a.szene("k3-reiter")
        a.klick(s.locator("#tool .ttab").nth(1), nachher=0.8)
        a.zoom_auf("#tool", rand=16)
        for t in ["+ Zehner", "+ Zehner", "+ Einer", "+ Einer", "+ Einer"]:
            knopf(a, t, nachher=0.45)
        for _ in range(7):
            knopf(a, "+ Einer", nachher=0.25)
        a.pause(0.6)
        knopf(a, "Bündeln", nachher=1.4)
        knopf(a, "Zahl zeigen", nachher=1.8)

        werkzeug(a, "k3-punktfeld", "heft26f")
        tool_tipp(a, "svg.tpf g.tap", 3 * 10 + 5, nachher=1.0)  # 4 Reihen, 6 Spalten
        knopf(a, "Aufgabe zeigen", nachher=1.0)
        knopf(a, "Zerlegen", nachher=1.4)
        knopf(a, "nicht zerlegen", nachher=0.4)
        knopf(a, "Tauschaufgabe", nachher=1.6)

        werkzeug(a, "k3-uhr", "heft44f")
        for t in ["+ 5 min", "+ 5 min", "+ 5 min", "+ 1 Std", "+ 1 min"]:
            knopf(a, t, nachher=0.7)
        a.pause(1.2)

        werkzeug(a, "k3-geobrett", "heft40f")
        for n in [4 * 5 + 0, 0 * 5 + 2, 4 * 5 + 4, 4 * 5 + 0]:  # Dreieck auf dem 5 × 5-Brett
            tool_tipp(a, "svg.tgeo g.tap", n, nachher=0.6)
        a.pause(1.4)

        werkzeug(a, "k3-netz", "heft39f", reiter=1)
        knopf(a, "Falten", nachher=3.2)
        knopf(a, "⟳", nachher=0.6)
        a.pause(1.2)

        werkzeug(a, "k3-geld", "heft42f")
        for n in [3, 4, 5, 6, 7]:  # 10 €, 5 €, 2 €, 1 €, 50 ct
            tool_tipp(a, ".gpb", n, nachher=0.55)
        knopf(a, "Betrag zeigen", nachher=1.8)

        werkzeug(a, "k3-zufall", "heft53f")
        knopf(a, "Würfeln", nachher=1.4)
        knopf(a, "10-mal", nachher=2.2)
        knopf(a, "Anzahl zeigen", nachher=1.6)

        a.szene("k3-hand")
        a.schnitt_an()
        heft_mit(a, "dist/heft41f_interaktiv.html")
        a.seite.evaluate("renderPage(PAGES.findIndex(p => p.tasks.some(t => t.mat === 'hand')))")
        a.pause(0.4)
        a.schnitt_aus()
        zeige(a, "#toolBtn", 1.6)
        hand = s.locator(".matb.hand").first
        a.scrollen_zu(hand, oben=200, dauer=0.6)
        a.zoom_auf(s.locator("section.task").filter(has=hand), rand=16)
        zeige(a, hand, 2.6)

        # ---------------------------------------------------------------- 4 Üben und Testen
        a.szene("k4-mehr")
        a.schnitt_an()
        heft_mit(a, HEFT9)
        a.seite.evaluate("renderPage(1)")
        a.pause(0.4)
        a.schnitt_aus()
        mehr = ".more"
        a.scrollen_zu(mehr, oben=200, dauer=1.4)
        a.klick(".more button.big", nachher=1.4)
        a.scrollen_zu(".more", oben=120, dauer=0.8)
        a.pause(1.2)
        a.klick(".more button.big", nachher=1.0)
        a.scrollen_zu(".more", oben=120, dauer=0.8)
        a.pause(1.4)

        a.szene("k4-test")
        a.schnitt_an()
        a.seite.evaluate("renderPage(PAGES.length - 1)")
        a.pause(0.4)
        a.schnitt_aus()
        a.pause(1.0)
        a.scrollen_zu("table.selbst", oben=140, dauer=1.4)
        for i, smiley in enumerate([0, 0, 1, 0]):
            a.klick(s.locator("table.selbst tr").nth(i).locator(".smile button").nth(smiley), nachher=0.4)
        a.scrollen_zu("button:has-text('Heft abgeben')", oben=500, dauer=1.0)
        zeige(a, "button:has-text('Heft abgeben')", 1.6)

        # ---------------------------------------------------------------- 5 Fuchshefte
        a.szene("k5-reiter")
        a.gehe("index.html")
        a.klick('.tab[data-k="fu"]', nachher=1.0)
        fkarte = s.locator(f'article.card:has(a[href="{FUCHS}"])')
        a.scrollen_zu(fkarte, oben=300, dauer=1.4)
        zeige(a, fkarte, 1.0)
        a.neuer_tab(lambda: a.klick(fkarte.locator("a.btn.pri")))
        s = a.seite
        s.locator(".start input").wait_for()
        a.pause(1.0)
        a.tippen(".start input", "Mia", tempo=160)
        a.klick(".start button.pri", nachher=1.0)

        a.szene("k5-pfoten")
        a.zoom_auf("section.task:first-of-type .mk, .tip", rand=30)
        zeige(a, ".tip", 1.2)
        a.zoom_aus()
        a.scrollen_zu("section.task >> nth=2", oben=120, dauer=1.0)
        zeige(a, "section.task >> nth=2 >> .mk", 1.6)
        a.scrollen_zu(".sbox", oben=260, dauer=1.0)
        a.zoom_auf(".sbox", rand=40)
        zeige(a, ".sbox", 2.4)

        a.szene("k5-erklaeren")
        a.scrollen_zu("section.task >> nth=4", oben=90, dauer=1.0)
        a.zoom_auf("section.task >> nth=4", rand=12)
        for k, z in [("0.4.0.0.0", "25"), ("0.4.0.0.2", "52"), ("0.4.0.0.4", "55")]:
            a.tippen(f'input.bl[data-k="{k}"]', z, tempo=110)
        a.tippen("textarea.note", "Es gibt zwei Fünfen. 52 kann ich nur einmal legen.", tempo=45)
        a.klick("button.nbtn", nachher=2.6)

        # ---------------------------------------------------------------- 6 Für Lehrkräfte
        a.szene("k6-profile")
        a.schnitt_an()
        a.gehe(HEFT9)
        for kind in KINDER:
            a.seite.evaluate(LERNSTAND, kind)
        a.seite.evaluate("begin('Mia')")
        a.pause(0.5)
        a.schnitt_aus()
        a.klick("#bToc", nachher=1.0)
        a.klick("#modal button:has-text('Kind wechseln')", nachher=1.2)
        zeige(a, ".prof", 1.6)
        a.klick(".prof button:has-text('Ben')", nachher=1.2)

        a.szene("k6-auswertung")
        a.seite.evaluate("document.querySelector('#modal').scrollTop = 0")  # Inhalt war nach unten gescrollt
        a.klick("#bTeacher", nachher=1.2)
        a.seite.evaluate("document.querySelector('#modal').scrollTop = 0")
        a.zoom_auf("#modal table.rep tr:nth-child(-n+4)", rand=10)
        zeige(a, "#modal table.rep tr:nth-child(3) td:nth-child(2)", 1.2)
        zeige(a, "#modal table.rep tr:nth-child(3) td:nth-child(4)", 1.2)
        zeige(a, "#modal table.rep tr:nth-child(3) td:last-child", 2.0)
        a.zoom_aus()
        a.pause(1.0)

        a.szene("k6-hinweise")
        modal_scrollen(a, "h3")
        a.pause(1.0)
        # Platz unter den Knöpfen, damit sie über die Untertitel rutschen (nur in der Aufnahme)
        a.seite.evaluate("document.querySelector('#modal .card').style.marginBottom = '300px'")
        a.seite.evaluate("document.querySelector('#modal .tb').scrollIntoView({behavior: 'smooth', block: 'center'})")
        a.pause(1.4)
        a.zoom_auf("#modal .tb", rand=16)
        for t in ["Auswertung als CSV", "Daten exportieren", "Daten importieren", "Daten dieses Kindes"]:
            zeige(a, s.locator("#modal .tb > *", has_text=t), 1.0)
        a.herunterladen(lambda: a.klick(s.locator("#modal button", has_text="Auswertung als CSV")))
        a.pause(1.0)

        a.szene("k6-abgeben")
        a.klick(s.locator("#modal button", has_text="Schließen").first, nachher=0.8)
        a.klick("#bSend", nachher=1.2)
        a.zoom_auf("#modal .card", rand=20)
        zeige(a, "#modal button.pri", 2.4)

        # ---------------------------------------------------------------- 7 Wege in die Klasse
        a.szene("k7-html")
        a.gehe("index.html")
        karte = s.locator(f'article.card:has(a[href="{HEFT9}"])')
        a.scrollen_zu(karte, oben=220, dauer=1.2)
        a.zoom_auf(karte, rand=24)
        a.herunterladen(lambda: a.klick(karte.locator("a.btn:not(.pri):not(.ghost)")))
        a.pause(3.0)
        zeige(a, karte.locator("a.btn.ghost"), 1.6)


if __name__ == "__main__":
    main()
