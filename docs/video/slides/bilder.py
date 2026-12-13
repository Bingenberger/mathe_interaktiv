"""Bildschirmfotos für die Instagram-Slides (scharf, doppelte Pixeldichte) nach remotion/public/slides/.

    uv run --project docs/video python docs/video/slides/bilder.py

Ausgeliefert werden index.html und dist/ unter der Pages-Adresse (wie bei der Aufnahme, aufnahme/werkzeug.py).
"""

from __future__ import annotations

import sys
from pathlib import Path

from playwright.sync_api import Page, sync_playwright

VIDEOS = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(VIDEOS / "aufnahme"))
from video_mathe import FUCHS, HEFT9, KINDER, LERNSTAND  # noqa: E402
from werkzeug import BASIS, STIMME_JS, Aufnahme  # noqa: E402

ZIEL = VIDEOS / "remotion" / "public" / "slides"


def heft(s: Page, pfad: str, name: str = "Mia") -> None:
    s.goto(BASIS + pfad)
    s.evaluate("n => begin(n)", name)
    s.wait_for_timeout(400)


def bereich(s: Page, sels: list[str], datei: str, rand: float = 10) -> None:
    """Bildschirmfoto der Fläche, die alle Selektoren zusammen einnehmen."""
    boxen = [s.locator(sel).first.bounding_box() for sel in sels]
    x0, y0 = max(0, min(b["x"] for b in boxen) - rand), max(0, min(b["y"] for b in boxen) - rand)
    x1, y1 = max(b["x"] + b["width"] for b in boxen) + rand, max(b["y"] + b["height"] for b in boxen) + rand
    s.screenshot(path=ZIEL / datei, clip={"x": x0, "y": y0, "width": x1 - x0, "height": y1 - y0})


def main() -> None:
    ZIEL.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(args=["--lang=de-DE", "--hide-scrollbars"])
        ctx = browser.new_context(viewport={"width": 1000, "height": 760}, device_scale_factor=2, locale="de-DE")
        ctx.route(BASIS + "**", Aufnahme._dist)
        ctx.add_init_script(STIMME_JS)
        s = ctx.new_page()

        # Übersichtsseite: Klasse 2, Themen und erste Karten
        s.goto(BASIS + "index.html")
        s.evaluate("scrollTo(0, 230)")
        s.wait_for_timeout(400)
        s.screenshot(path=ZIEL / "uebersicht.png")

        # Tipp der Eule (Heft 9 F, Seite 2)
        heft(s, HEFT9)
        s.evaluate("renderPage(1)")
        s.wait_for_timeout(300)
        bereich(s, ["h1.pt", ".tip"], "tipp.png")

        # Rückmeldung: eine Lücke richtig, eine nach zwei Fehlversuchen mit Tipp
        for k, werte in [("1.0.1.0.0", ["4"]), ("1.0.2.0.0", ["8", "", "7"])]:
            for w in werte:
                s.fill(f'input.bl[data-k="{k}"]', w)
                s.wait_for_timeout(150)
        s.evaluate("document.querySelector('section.task').scrollIntoView({block: 'center'})")
        s.wait_for_timeout(300)
        bereich(s, ["section.task:first-of-type .thead", "section.task:first-of-type .item:nth-child(3)",
                    "section.task:first-of-type .item:nth-child(2) .fb"], "rueckmeldung.png", rand=14)

        # Material: Rechenrahmen
        s.evaluate("renderPage(2); openTool('rr')")
        s.wait_for_timeout(300)
        for n in [6, 12, 23]:
            s.locator("#tool svg.trr g.rb").nth(n).click()
        s.locator("#tool button", has_text="Zahl zeigen").click()
        s.wait_for_timeout(300)
        s.locator("#tool").screenshot(path=ZIEL / "material.png")

        # Fuchsheft: Begründung mit aufgedeckter Fuchs-Erklärung
        heft(s, FUCHS)
        for k, z in [("0.4.0.0.0", "25"), ("0.4.0.0.2", "52"), ("0.4.0.0.4", "55")]:
            s.fill(f'input.bl[data-k="{k}"]', z)
        s.fill("textarea.note", "Es gibt zwei Fünfen. 52 kann ich nur einmal legen.")
        s.locator("button.nbtn").click()
        s.locator("section.task").nth(4).scroll_into_view_if_needed()
        s.wait_for_timeout(300)
        s.locator("section.task").nth(4).screenshot(path=ZIEL / "fuchs.png")

        # Auswertung für Lehrkräfte (ausgedachte Kinder)
        s.goto(BASIS + HEFT9)
        for kind in KINDER:
            s.evaluate(LERNSTAND, kind)
        s.evaluate("teacher()")
        s.wait_for_timeout(400)
        bereich(s, ["#modal h2", "#modal table.rep tr:nth-child(5)"], "auswertung.png", rand=16)
        browser.close()
    print("Bilder in", ZIEL)


if __name__ == "__main__":
    main()
