#!/usr/bin/env python3
"""Erzeugt index.html (Übersichtsseite für GitHub Pages) aus den Heft-Dateien in src/hefte.

Aufruf:  python3 build_index.py
Wird auch von build.py am Ende automatisch aufgerufen.
"""
import re
from html import escape
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC, DIST = ROOT / "src", ROOT / "dist"

KLASSEN = [("k1", "Klasse 1", "Förderhefte (F)"), ("k2", "Klasse 2", "Förderhefte (F)"), ("k3", "Klasse 3", "Förderhefte (F)"), ("k4", "Klasse 4", "Förderhefte (F)"), ("fu", "Fuchshefte", "Forderhefte für Klasse 1 bis 4")]
GROUPS_K1 = [
    (1, 12, "Zahlen und Rechnen bis 10", "Mengen, Würfelbilder, Ziffern, Zerlegen, Plus und Minus", "🔢"),
    (13, 27, "Zahlen und Rechnen bis 20", "Zehner und Einer, Zwanzigerfeld, Zehnerübergang, Verdoppeln und Halbieren", "➕"),
    (28, 35, "Geometrie", "Wahrnehmung, Lage, Körper, Flächen, Muster, Symmetrie", "🔷"),
    (36, 44, "Geld, Zeit, Sachrechnen", "Euro und Cent, Kalender, Uhrzeiten, Rechengeschichten, Daten", "📏"),
]
GROUPS_K4 = [
    (1, 10, "Rechnen bis 1 000 000", "Wiederholung, Stellentafel, Zahlenstrahl, Runden, schriftlich rechnen", "🔢"),
    (11, 19, "Multiplizieren und Dividieren", "Einmaleins, Stufenzahlen, halbschriftlich und schriftlich", "✖️"),
    (20, 25, "Geometrie", "Körper, Netze, Winkel, Flächen, Umfang, Symmetrie, Maßstab", "🔷"),
    (26, 33, "Sachrechnen und Größen", "Sachaufgaben, Geld, Zeit, Längen, Gewichte, Rauminhalt, Daten, Zufall", "📏"),
]
FU_GROUPS = [(0, 99, f"Fuchshefte Klasse {k}", "Knobeln, forschen, entdecken", "🦊", str(k)) for k in (1, 2, 3, 4)]
GROUPS_K3 = [
    (1, 10, "Addieren und Subtrahieren bis 1000", "Zahlen bis 1000, Stellentafel, Nachbarzahlen, im Kopf und schriftlich rechnen", "🔢"),
    (11, 19, "Multiplizieren und Dividieren", "Einmaleins, Dividieren mit Rest, mal 10 und 100, halbschriftlich", "✖️"),
    (20, 24, "Geometrie", "Wahrnehmung, Körper, Würfelgebäude, Pläne und Flächen, Symmetrie", "🔷"),
    (25, 35, "Sachrechnen und Größen", "Sachaufgaben, Geld mit Komma, Zeit, Längen, Gewichte, Daten und Zufall", "📏"),
]
GROUPS = [
    (1, 10, "Zahlen bis 100", "Zehner und Einer, Hundertertafel, Zahlenstrahl, Rechenstrich, Rechenrahmen", "🔢"),
    (11, 16, "Plus und Minus", "Addieren und Subtrahieren mit und ohne Überschreiten, Ergänzen, Aufgabenfamilien", "➕"),
    (17, 30, "Mal und Geteilt", "Malaufgaben, Einmaleins-Reihen, Verteilen und Aufteilen", "✖️"),
    (31, 41, "Geometrie", "Muster, Lage, Körper, Würfelbauten, Flächen, Symmetrie", "🔷"),
    (42, 46, "Größen", "Euro und Cent, Uhrzeiten, Längen", "📏"),
    (47, 53, "Sachrechnen, Daten und Zufall", "Sachaufgaben, Einkaufen, Kalender, Infotafeln, Diagramme", "📊"),
]


def field(js, name):
    m = re.search(rf'\b{name}:\s*"([^"]*)"', js)
    return m.group(1) if m else ""


def collect():
    hefte = []
    pilot = ROOT / "heft1f_interaktiv.html"
    if pilot.exists():
        hefte.append({"kl": "k2", "n": 1, "nr": "1 F", "title": "Wiederholung bis 20", "sub": "Zahlen bis 20, Plus und Minus, Verdoppeln und Halbieren · Pilotheft",
                      "html": pilot.name, "zip": "dist/heft1f_scorm.zip" if (DIST / "heft1f_scorm.zip").exists() else None, "kb": pilot.stat().st_size // 1024})
    for f in sorted((SRC / "hefte").glob("*.js")):
        js = f.read_text(encoding="utf-8")
        kl = "fu" if f.name.startswith("fu") else f.name[:2] if re.match(r"k[134]_", f.name) else "k2"
        hid, nr = field(js, "id"), field(js, "nr")
        html = DIST / f"{hid}_interaktiv.html"
        if not html.exists():
            continue
        z = DIST / f"{hid}_scorm.zip"
        hefte.append({"kl": kl, "fuchs": field(js, "fuchs"), "n": int(re.match(r"\d+", nr).group()), "nr": nr, "title": field(js, "title"), "sub": field(js, "sub"),
                      "html": f"dist/{html.name}", "zip": f"dist/{z.name}" if z.exists() else None, "kb": html.stat().st_size // 1024})
    return sorted(hefte, key=lambda h: (h["kl"], h.get("fuchs") or "", h["n"]))


def card(h):
    sub = escape(h["sub"].split(" · in kleinen Schritten")[0])
    z = (f'<a class="btn ghost" href="{h["zip"]}" download title="SCORM-1.2-Paket für Moodle">'
         f'<span aria-hidden="true">🎓</span> SCORM</a>') if h["zip"] else ""
    return f'''<article class="card" data-q="{escape((h["nr"] + " " + h["title"] + " " + h["sub"]).lower())}">
  <div class="num{' fx' if h['kl'] == 'fu' else ''}">{'🦊' if h['kl'] == 'fu' else ''}{h["n"]}<small>{'' if h['kl'] == 'fu' else 'F'}</small></div>
  <div class="body">
    <h3>{escape(h["title"])}</h3>
    <p>{sub}</p>
    <div class="acts">
      <a class="btn pri" href="{h["html"]}" target="_blank" rel="noopener"><span aria-hidden="true">▶</span> Starten</a>
      <a class="btn" href="{h["html"]}" download><span aria-hidden="true">⬇</span> HTML <small>{h["kb"]} KB</small></a>
      {z}
    </div>
  </div>
</article>'''


def build_index():
    hefte = collect()
    owl = (SRC / "assets" / "owl.svg").read_text(encoding="utf-8").replace("{w}", "92").replace("{h}", "110")
    fonts = (SRC / "assets" / "fonts.css").read_text(encoding="utf-8")
    sections, nav = [], []
    tabs = []
    for kid, kname, ksub in KLASSEN:
      kh = [h for h in hefte if h["kl"] == kid]
      if not kh:
        continue
      tabs.append(f'<button class="tab" type="button" data-k="{kid}">{escape(kname)} <small>{len(kh)}</small></button>')
      groups = {"k1": GROUPS_K1, "k2": GROUPS, "k3": GROUPS_K3, "k4": GROUPS_K4}.get(kid, FU_GROUPS)
      for g in groups:
        a, b, name, desc, ic = g[:5]
        hs = [h for h in kh if a <= h["n"] <= b and (len(g) < 6 or h.get("fuchs") == g[5])]
        if not hs:
            continue
        sid = kid + "-" + re.sub(r"[^a-z]+", "-", name.lower()).strip("-")
        nav.append(f'<a href="#{sid}" data-k="{kid}"><span aria-hidden="true">{ic}</span> {escape(name)}</a>')
        rng = "" if kid == "fu" else f'<span class="cnt">Heft {a}–{b} F</span>'
        sections.append(f'''<section class="grp" id="{sid}" data-k="{kid}">
  <header><span class="gi" aria-hidden="true">{ic}</span><div><h2>{escape(name)} {rng}</h2><p>{escape(desc)}</p></div></header>
  <div class="grid">
{chr(10).join(card(h) for h in hs)}
  </div>
</section>''')

    page = f'''<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Mathe interaktiv · Förder- und Forderhefte Klasse 1 bis 4</title>
<meta name="description" content="{len(hefte)} interaktive Mathe-Hefte für Klasse 1 bis 4: im Browser starten, offline nutzen, als SCORM-Paket in Moodle einbinden.">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🦉</text></svg>">
<style>
{fonts}
:root{{--lila:#b49bd8;--lila-d:#6f52a0;--lila-l:#f1ecf9;--ink:#2f3437;--mute:#646c72;--bg:#f7f5fb;--card:#fff;--line:#e2dcec;--ok:#3f9a5a}}
@media (prefers-color-scheme:dark){{:root{{--lila-d:#c7b2ec;--lila-l:#2b2438;--ink:#ece9f2;--mute:#a9a3b5;--bg:#17141d;--card:#211d29;--line:#3a3347}}}}
*{{box-sizing:border-box}}
html{{scroll-behavior:smooth}}
body{{margin:0;font-family:"Andika",system-ui,sans-serif;color:var(--ink);background:var(--bg);line-height:1.45}}
a{{color:inherit}}
.wrap{{max-width:1180px;margin:0 auto;padding:0 20px}}
.hero{{background:linear-gradient(135deg,#ece4f8 0%,#f8f3ff 55%,#e9f4ec 100%);border-bottom:1px solid var(--line)}}
@media (prefers-color-scheme:dark){{.hero{{background:linear-gradient(135deg,#2a2238,#1d1926 60%,#1b2620)}}}}
.hero .wrap{{display:flex;gap:28px;align-items:center;padding-top:40px;padding-bottom:36px}}
.hero svg{{flex:none;filter:drop-shadow(0 6px 10px rgba(80,50,130,.18))}}
.hero h1{{margin:0 0 6px;font-size:clamp(28px,4.4vw,44px);line-height:1.1;color:var(--lila-d)}}
.hero p{{margin:0;font-size:18px;color:var(--mute);max-width:640px}}
.facts{{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px;padding:0;list-style:none}}
.facts li{{background:var(--card);border:1px solid var(--line);border-radius:999px;padding:5px 13px;font-size:15px}}
.bar{{position:sticky;top:0;z-index:5;background:color-mix(in srgb,var(--bg) 92%,transparent);backdrop-filter:blur(8px);border-bottom:1px solid var(--line)}}
.bar .wrap{{display:flex;gap:12px;align-items:center;padding-top:10px;padding-bottom:10px;flex-wrap:wrap}}
.search{{flex:1 1 240px;display:flex;align-items:center;gap:8px;background:var(--card);border:2px solid var(--line);border-radius:12px;padding:0 12px}}
.search:focus-within{{border-color:var(--lila)}}
.search input{{flex:1;border:0;outline:0;background:none;font:inherit;font-size:17px;padding:10px 0;color:inherit;min-width:0}}
nav.jump{{display:flex;gap:6px;flex-wrap:wrap}}
.tabs{{display:flex;gap:6px;flex:0 0 auto}}
.tab{{font:inherit;font-weight:700;font-size:16px;padding:8px 14px;border-radius:12px;border:2px solid var(--line);background:var(--card);color:inherit;cursor:pointer}}
.tab small{{font-weight:400;color:var(--mute)}}
.tab.on{{background:var(--lila-d);border-color:var(--lila-d);color:#fff}}.tab.on small{{color:#eee}}
.num.fx{{background:#f0904a;font-size:20px}}
nav.jump a{{text-decoration:none;font-size:14px;padding:6px 11px;border-radius:999px;background:var(--card);border:1px solid var(--line);white-space:nowrap}}
nav.jump a:hover{{border-color:var(--lila)}}
main{{padding:10px 0 40px}}
.grp{{margin-top:34px;scroll-margin-top:80px}}
.grp>header{{display:flex;gap:14px;align-items:center;margin-bottom:14px}}
.gi{{font-size:28px;width:52px;height:52px;display:grid;place-items:center;background:var(--lila-l);border-radius:14px;flex:none}}
.grp h2{{margin:0;font-size:24px}}
.grp h2 .cnt{{font-size:14px;font-weight:400;color:var(--mute);margin-left:6px}}
.grp header p{{margin:2px 0 0;color:var(--mute)}}
.grid{{display:grid;grid-template-columns:repeat(auto-fill,minmax(350px,1fr));gap:14px}}
.card{{display:flex;gap:14px;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:16px;transition:box-shadow .15s,transform .15s}}
.card:hover{{box-shadow:0 8px 22px rgba(70,40,120,.12);transform:translateY(-2px)}}
.num{{flex:none;width:54px;height:54px;border-radius:14px;background:var(--lila);color:#fff;font-weight:700;font-size:24px;display:flex;align-items:baseline;justify-content:center;padding-top:9px}}
.num small{{font-size:13px;margin-left:1px}}
.body{{flex:1;min-width:0;display:flex;flex-direction:column}}
.card h3{{margin:0;font-size:19px;line-height:1.25}}
.card p{{margin:4px 0 12px;font-size:15px;color:var(--mute);flex:1}}
.acts{{display:flex;flex-wrap:wrap;gap:7px}}
.btn{{display:inline-flex;align-items:center;gap:5px;text-decoration:none;font-size:14px;padding:6px 10px;border-radius:10px;border:2px solid var(--line);background:var(--card);font-weight:700}}
.btn small{{font-weight:400;color:var(--mute);font-size:12px}}
.btn:hover{{border-color:var(--lila)}}
.btn.pri{{background:var(--lila-d);border-color:var(--lila-d);color:#fff}}
@media (prefers-color-scheme:dark){{.btn.pri{{color:#1a1622}}}}
.btn.pri:hover{{filter:brightness(1.08)}}
.btn.ghost{{border-style:dashed;font-weight:400}}
.btn:focus-visible,nav.jump a:focus-visible{{outline:3px solid var(--lila);outline-offset:2px}}
.empty{{display:none;text-align:center;color:var(--mute);padding:40px 0;font-size:18px}}
.info{{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px;margin-top:44px}}
.info div{{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:16px 18px}}
.info h3{{margin:0 0 6px;font-size:18px}}
.info p{{margin:0;color:var(--mute);font-size:15px}}
footer{{border-top:1px solid var(--line);color:var(--mute);font-size:14px;padding:18px 0 30px}}
@media (max-width:600px){{.hero .wrap{{flex-direction:column;text-align:center;padding-top:26px}}.facts{{justify-content:center}}.grid{{grid-template-columns:1fr}}nav.jump{{flex-wrap:nowrap;overflow-x:auto;width:100%;scrollbar-width:none;padding-bottom:2px}}.hero svg{{width:70px;height:84px}}}}
</style>
</head>
<body>
<div class="hero"><div class="wrap">
  {owl}
  <div>
    <h1>Mathe interaktiv · Klasse 1 bis 4</h1>
    <p>{len(hefte)} Hefte zum Üben am Tablet oder Computer: mit Tipps der Eule, Material zum Antippen und sofortiger Rückmeldung.</p>
    <ul class="facts"><li>📴 läuft offline</li><li>💾 speichert nur im Browser</li><li>👧🧒 mehrere Kinder pro Gerät</li><li>🎓 SCORM für Moodle</li></ul>
  </div>
</div></div>
<div class="bar"><div class="wrap">
  <div class="tabs" role="tablist">{"".join(tabs)}</div>
  <label class="search"><span aria-hidden="true">🔎</span><input id="q" type="search" placeholder="Heft suchen, z. B. „Einmaleins“ oder „Uhr“" aria-label="Heft suchen"></label>
  <nav class="jump" aria-label="Themen">{"".join(nav)}</nav>
</div></div>
<main class="wrap">
{chr(10).join(sections)}
<p class="empty" id="empty">Kein Heft gefunden.</p>
<div class="info">
  <div><h3>▶ Starten</h3><p>Öffnet das Heft direkt im Browser. Ergebnisse bleiben auf diesem Gerät gespeichert.</p></div>
  <div><h3>⬇ HTML herunterladen</h3><p>Eine einzige Datei, die ohne Internet läuft. Einfach auf einem Tablet oder PC speichern und doppelt anklicken.</p></div>
  <div><h3>🎓 SCORM-Paket</h3><p>Zum Hochladen in Moodle (Aktivität „Lernpaket“). Fortschritt und Punkte landen dann in der Bewertung.</p></div>
</div>
</main>
<footer><div class="wrap">Interaktive Umsetzung der Förder- und Forderhefte Mathematik Klasse 1 bis 4 · Lösungen und Hinweise für Lehrkräfte stecken in jedem Heft (Lehrkraft-Bereich).</div></footer>
<script>
const q = document.getElementById("q"), cards = [...document.querySelectorAll(".card")], grps = [...document.querySelectorAll(".grp")];
let K = (location.hash.match(/^#(k[1-4]|fu)/) || [, "k2"])[1];
const apply = () => {{
  const t = q.value.trim().toLowerCase().split(/\\s+/).filter(Boolean), all = t.length > 0;
  document.querySelectorAll(".tab").forEach(b => b.classList.toggle("on", b.dataset.k === K && !all));
  document.querySelectorAll("nav.jump a").forEach(a => a.hidden = all || a.dataset.k !== K);
  cards.forEach(c => c.hidden = !t.every(w => c.dataset.q.includes(w)));
  grps.forEach(g => g.hidden = (!all && g.dataset.k !== K) || !g.querySelector(".card:not([hidden])"));
  document.getElementById("empty").style.display = grps.some(g => !g.hidden) ? "none" : "block";
}};
document.querySelectorAll(".tab").forEach(b => b.addEventListener("click", () => {{ K = b.dataset.k; q.value = ""; history.replaceState(null, "", "#" + K); apply(); }}));
q.addEventListener("input", apply); apply();
</script>
</body>
</html>
'''
    (ROOT / "index.html").write_text(page, encoding="utf-8")
    print(f"index.html  ({len(hefte)} Hefte)")


if __name__ == "__main__":
    build_index()
