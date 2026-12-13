"""Aufnahme im Hochformat (4:5, wie ein Tablet hochkant) für die Instagram-Reels.

    uv run --project docs/video python docs/video/aufnahme/reels_mathe.py
    PROBE=1 …    # zusätzlich ein Standbild am Ende jeder Szene

Ergebnis: ausgabe/mathe-reels/ (aufnahme.mp4 1080×1350, szenen.json). Die Reel-Pläne in
reels/plaene/ wählen daraus Szenen; ein Zoom in der Szene wird zum Bildausschnitt des Clips.
"""

from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from video_mathe import (  # noqa: E402
    FUCHS, HEFT9, KINDER, LERNSTAND, ersetzen, heft_mit, knopf, tool_tipp, werkzeug, zeige,
)
from werkzeug import Aufnahme  # noqa: E402

NAME = "mathe-reels"


def main() -> None:
    with Aufnahme(NAME, geraet="hoch") as a:
        s = a.seite
        a.start()

        # ------------------------------------------------ Reel 1: sofort Rückmeldung
        a.szene("r1-tipp")
        a.schnitt_an()
        heft_mit(a, HEFT9)
        a.seite.evaluate("renderPage(1)")
        a.pause(0.4)
        a.schnitt_aus()
        a.pause(0.6)
        zeige(a, ".tip .bub", 1.2)
        a.klick(".tip .say", nachher=1.2)

        a.szene("r1-luecken")
        a.scrollen_zu("section.task", oben=70, dauer=0.8)
        a.zoom_auf("section.task:first-of-type .item:nth-child(-n+3)", rand=20, unten=120)
        a.tippen('input.bl[data-k="1.0.1.0.0"]', "4", tempo=120)
        a.pause(1.0)
        a.tippen('input.bl[data-k="1.0.2.0.0"]', "8", tempo=120)
        a.pause(1.4)
        ersetzen(a, 'input.bl[data-k="1.0.2.0.0"]', "7")
        a.pause(2.6)

        a.szene("r1-richtig")
        a.zoom_auf("section.task:first-of-type .item:nth-child(-n+3)", rand=20, unten=120)
        ersetzen(a, 'input.bl[data-k="1.0.2.0.0"]', "9")
        a.pause(1.6)

        a.szene("r1-rahmen")
        a.klick("#bNext", nachher=0.8)
        items = s.locator("section.task:first-of-type .item")
        a.zoom_auf("section.task:first-of-type .item:nth-child(-n+4)", rand=16, unten=20)
        for i, n in enumerate([4, 7, 9, 6]):
            a.klick(items.nth(i).locator(".vis.rr g.rb").nth(n - 1), nachher=0.7)
        a.pause(1.0)

        a.szene("r1-sterne")
        a.schnitt_an()
        a.gehe(HEFT9)
        for kind in KINDER:
            a.seite.evaluate(LERNSTAND, kind)
        a.seite.evaluate("begin('Tom'); renderPage(0)")
        a.pause(0.4)
        a.schnitt_aus()
        a.klick("#bToc", nachher=1.2)
        zeige(a, "#modal .tile >> nth=5", 1.0)
        zeige(a, "#modal .tile >> nth=10", 1.4)

        # ------------------------------------------------ Reel 2: Material zum Antippen
        werkzeug(a, "r2-rahmen", "heft9f")
        tool_tipp(a, "svg.trr g.rb", 6, nachher=0.6)
        tool_tipp(a, "svg.trr g.rb", 10 + 2, nachher=0.6)
        knopf(a, "Zahl zeigen", nachher=1.2)

        a.szene("r2-buendeln")
        a.klick(s.locator("#tool .ttab").nth(1), nachher=0.6)
        a.zoom_auf("#tool", rand=10)
        for _ in range(2):
            knopf(a, "+ Zehner", nachher=0.35)
        for _ in range(10):
            knopf(a, "+ Einer", nachher=0.2)
        knopf(a, "Bündeln", nachher=1.4)

        werkzeug(a, "r2-punktfeld", "heft26f")
        tool_tipp(a, "svg.tpf g.tap", 3 * 10 + 5, nachher=0.8)
        knopf(a, "Aufgabe zeigen", nachher=0.6)
        knopf(a, "Zerlegen", nachher=1.4)

        werkzeug(a, "r2-uhr", "heft44f")
        for t in ["+ 5 min", "+ 5 min", "+ 5 min", "+ 1 Std"]:
            knopf(a, t, nachher=0.5)
        a.pause(0.8)

        werkzeug(a, "r2-geobrett", "heft40f")
        for n in [4 * 5 + 0, 0 * 5 + 2, 4 * 5 + 4, 4 * 5 + 0]:
            tool_tipp(a, "svg.tgeo g.tap", n, nachher=0.45)
        a.pause(1.0)

        werkzeug(a, "r2-netz", "heft39f", reiter=1)
        knopf(a, "Falten", nachher=3.0)

        werkzeug(a, "r2-geld", "heft42f")
        for n in [3, 4, 5, 7]:
            tool_tipp(a, ".gpb", n, nachher=0.4)
        knopf(a, "Betrag zeigen", nachher=1.4)

        # ------------------------------------------------ Reel 3: für Lehrkräfte
        a.szene("r3-uebersicht")
        a.schnitt_an()
        a.gehe("index.html")
        a.schnitt_aus()
        a.pause(0.8)
        for k in ["k1", "k3", "k4", "fu", "k2"]:
            a.klick(f'.tab[data-k="{k}"]', nachher=0.6)
        a.scrollen_zu("section.grp:not([hidden])", oben=200, dauer=1.0)
        a.pause(0.8)

        a.szene("r3-fuchs")
        a.schnitt_an()
        heft_mit(a, FUCHS)
        a.seite.evaluate("document.querySelectorAll('section.task')[4].scrollIntoView({block: 'start'}); scrollBy(0, -70)")
        a.pause(0.4)
        a.schnitt_aus()
        a.zoom_auf("section.task >> nth=4", rand=8)
        for k, z in [("0.4.0.0.0", "25"), ("0.4.0.0.2", "52"), ("0.4.0.0.4", "55")]:
            a.tippen(f'input.bl[data-k="{k}"]', z, tempo=100)
        a.tippen("textarea.note", "Es gibt zwei Fünfen.", tempo=45)
        a.klick("button.nbtn", nachher=1.8)

        a.szene("r3-auswertung")
        a.schnitt_an()
        a.gehe(HEFT9)
        a.seite.evaluate("begin('Ben')")
        a.pause(0.4)
        a.schnitt_aus()
        a.klick("#bTeacher", nachher=1.0)
        a.zoom_auf("#modal h2, #modal table.rep tr:nth-child(-n+4)", rand=8)
        zeige(a, "#modal table.rep tr:nth-child(3) td:last-child", 1.6)

        a.szene("r3-export")
        a.seite.evaluate("document.querySelector('#modal .tb').scrollIntoView({block: 'center'})")
        a.pause(0.5)
        a.zoom_auf("#modal .tb", rand=10)
        a.herunterladen(lambda: a.klick(s.locator("#modal button", has_text="Auswertung als CSV")))
        a.pause(1.2)


if __name__ == "__main__":
    main()
