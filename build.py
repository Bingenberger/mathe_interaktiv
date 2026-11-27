#!/usr/bin/env python3
"""Baut interaktive Hefte: eine eigenständige HTML-Datei und ein SCORM-1.2-Paket je Heft.

Aufruf:  python3 build.py            (alle Hefte in src/hefte/)
         python3 build.py heft02f    (nur ein Heft)
Ergebnis: dist/<id>_interaktiv.html und dist/<id>_scorm.zip
"""
import re
import sys
import zipfile
from pathlib import Path
from xml.sax.saxutils import escape

ROOT = Path(__file__).resolve().parent
SRC = ROOT / "src"
DIST = ROOT / "dist"

MANIFEST = """<?xml version="1.0" encoding="UTF-8"?>
<manifest identifier="{ident}" version="1.0"
  xmlns="http://www.imsproject.org/xsd/imscp_rootv1p1p2"
  xmlns:adlcp="http://www.adlnet.org/xsd/adlcp_rootv1p2"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xsi:schemaLocation="http://www.imsproject.org/xsd/imscp_rootv1p1p2 imscp_rootv1p1p2.xsd http://www.imsglobal.org/xsd/imsmd_rootv1p2p1 imsmd_rootv1p2p1.xsd http://www.adlnet.org/xsd/adlcp_rootv1p2 adlcp_rootv1p2.xsd">
  <metadata>
    <schema>ADL SCORM</schema>
    <schemaversion>1.2</schemaversion>
  </metadata>
  <organizations default="ORG-{ident}">
    <organization identifier="ORG-{ident}">
      <title>{title}</title>
      <item identifier="ITEM-{ident}" identifierref="RES-{ident}" isvisible="true">
        <title>{title}</title>
        <adlcp:masteryscore>100</adlcp:masteryscore>
      </item>
    </organization>
  </organizations>
  <resources>
    <resource identifier="RES-{ident}" type="webcontent" adlcp:scormtype="sco" href="index.html">
      <file href="index.html"/>
    </resource>
  </resources>
</manifest>
"""


def build(content_file: Path) -> None:
    content = content_file.read_text(encoding="utf-8")
    m_id = re.search(r'\bid:\s*"([^"]+)"', content)
    m_nr = re.search(r'\bnr:\s*"([^"]+)"', content)
    m_title = re.search(r'\btitle:\s*"([^"]+)"', content)
    if not (m_id and m_nr and m_title):
        raise SystemExit(f"{content_file.name}: HEFT.id, HEFT.nr oder HEFT.title fehlt")
    hid, title = m_id.group(1), f"Heft {m_nr.group(1)} · {m_title.group(1)}"

    a = SRC / "assets"
    html = (SRC / "engine.html").read_text(encoding="utf-8")
    fuchs = re.search(r'\bfuchs:\s*"', content) is not None
    owl = (a / ("fox.svg" if fuchs else "owl.svg")).read_text(encoding="utf-8").strip()
    css = (a / "base.css").read_text(encoding="utf-8") + "\n" + (a / "extra.css").read_text(encoding="utf-8")
    if fuchs:
        css += "\n" + (a / "fuchs.css").read_text(encoding="utf-8")
        title = f"Fuchsheft {m_nr.group(1)} · {m_title.group(1)}"
    for key, val in {
        "/*{{FONTS}}*/": (a / "fonts.css").read_text(encoding="utf-8").strip(),
        "/*{{CSS}}*/": css,
        "{{OWL}}": owl,
        "/*{{CONTENT}}*/": content,
        "{{TITLE}}": escape(title) + " · interaktiv",
    }.items():
        if key not in html:
            raise SystemExit(f"Platzhalter {key} fehlt in engine.html")
        html = html.replace(key, val)

    # Namenskonflikte zwischen Heft-Inhalt und Engine verhindern (gleiche const-Namen)
    def names(js):
        out = set()
        for line in js.splitlines():   # nur Deklarationen auf oberster Ebene (Spalte 0)
            m = re.match(r"(?:const|let|function)\s+([A-Za-z_$][\w$]*)", line)
            if m:
                out.add(m.group(1))
                if line.startswith(("const", "let")):
                    out |= set(re.findall(r",\s*([A-Z][A-Za-z0-9_]*)\s*=(?!>)", re.sub(r"\([^()]*\)", "", re.split(r"=>|function", line)[0])))
        return out
    engine_js = (SRC / "engine.html").read_text(encoding="utf-8").replace("/*{{CONTENT}}*/", "")
    clash = (names(content) & names(engine_js)) - {"HEFT", "PAGES", "MORE"}
    if clash:
        raise SystemExit(f"{content_file.name}: Namen schon in der Engine vergeben: {', '.join(sorted(clash))}")
    # Syntaxprüfung des fertigen Skripts (falls Node.js vorhanden)
    import shutil, subprocess, tempfile
    if shutil.which("node"):
        js = html[html.index("<script>") + 8:html.rindex("</script>")]
        with tempfile.NamedTemporaryFile("w", suffix=".js", delete=False, encoding="utf-8") as f:
            f.write(js)
        r = subprocess.run(["node", "--check", f.name], capture_output=True, text=True)
        if r.returncode:
            raise SystemExit(f"{content_file.name}: JavaScript-Fehler\n{r.stderr[-600:]}")
    DIST.mkdir(exist_ok=True)
    out = DIST / f"{hid}_interaktiv.html"
    out.write_text(html, encoding="utf-8")

    zpath = DIST / f"{hid}_scorm.zip"
    with zipfile.ZipFile(zpath, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("imsmanifest.xml", MANIFEST.format(ident=hid, title=escape(title)))
        z.writestr("index.html", html)
    print(f"{out.relative_to(ROOT)}  ({out.stat().st_size // 1024} KB)   {zpath.relative_to(ROOT)}  ({zpath.stat().st_size // 1024} KB)")


def build_pilot():
    """Pilotheft 1 F (eigenständige Datei im Hauptordner) als SCORM-1.2-Paket verpacken."""
    src = ROOT / "heft1f_interaktiv.html"
    if not src.exists():
        return
    html = src.read_text(encoding="utf-8")
    DIST.mkdir(exist_ok=True)
    zpath = DIST / "heft1f_scorm.zip"
    with zipfile.ZipFile(zpath, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("imsmanifest.xml", MANIFEST.format(ident="heft1f", title=escape("Heft 1 F · Wiederholung bis 20")))
        z.writestr("index.html", html)
    print(f"{zpath.relative_to(ROOT)}  ({zpath.stat().st_size // 1024} KB)  [Pilotheft]")


if __name__ == "__main__":
    files = sorted((SRC / "hefte").glob("*.js"))
    if len(sys.argv) > 1:
        files = [f for f in files if f.stem in sys.argv[1:]]
    if not files:
        raise SystemExit("Kein Heft gefunden.")
    for f in files:
        build(f)
    if len(sys.argv) == 1 or "heft1f" in sys.argv[1:]:
        build_pilot()
    from build_index import build_index
    build_index()
