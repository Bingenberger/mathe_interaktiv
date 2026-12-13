# Erklärvideo, Reels und Slides

Ein Video für Lehrkräfte stellt Mathe interaktiv vor: Übersichtsseite, Bedienung eines Heftes
(Name, Tipps der Eule, Vorlesen, Rückmeldung, Inhalt), das Material, Üben und Testen, die
Fuchshefte, den Bereich für Lehrkräfte (Profile, Auswertung, CSV/JSON, Abgeben) und die Wege in die
Klasse (Browser, HTML-Datei, LearningView, Moodle). Aufbau wie beim Erklärvideo zu Pixel:
Playwright nimmt auf, VoiceStudio spricht, Remotion schneidet.

Im Repository liegen nur Skripte und Texte. Aufnahme, Ton und fertiges Video bleiben lokal
(`ausgabe/`, `remotion/public/`, `fertig/` sind in `.gitignore`).

## Ablauf

```bash
cd docs/video
uv sync
(cd remotion && npm ci)

uv run --project . python aufnahme/video_mathe.py          # → ausgabe/mathe-interaktiv/
PROBE=1 uv run --project . python aufnahme/video_mathe.py  # zusätzlich je Szene ein Standbild in probe/
./fertigstellen.sh                                         # Ton → Zeitplan → fertig/mathe-interaktiv.mp4
```

Aufgenommen werden das eingecheckte `index.html` und `dist/` (nicht neu bauen). `fertigstellen.sh`
erzeugt außerdem `fertig/mathe-interaktiv.vtt` (Untertitel) und `fertig/mathe-interaktiv-kapitel.txt`
(Kapitelmarken, z. B. für die Videobeschreibung). Ohne Ton schätzt
`node remotion/vorbereiten.mjs mathe-interaktiv` die Sprechdauer; so lässt sich der Schnitt in
`npx remotion studio` vorab ansehen.

## Dateien

| Datei | Inhalt |
|---|---|
| `sprecher/mathe-interaktiv.json` | Sprechertext: Intro, Kapitel, ein Text je Szene, Grafik-Szenen, Outro |
| `aufnahme/video_mathe.py` | Aufnahme der Szenen (Szenen-IDs wie im Sprechertext) |
| `aufnahme/werkzeug.py` | Aufnahme-Werkzeug: Projektordner unter der Pages-Adresse (lokal ausgeliefert), Zeiger, Zoom, Schnitt |
| `aufnahme/lernstand.js` | setzt im Heft den Lernstand dreier ausgedachter Kinder (Elif, Ben, Tom) für die Auswertung |
| `sprecher/sprechen.py` | Vertonung mit VoiceStudio (Stimme „Erklaerstimme abgen“), Prüfung auf Rauschen und Tonhöhe |
| `remotion/vorbereiten.mjs` | Zeitplan aus Aufnahme und Tonspuren, Untertitel, Kapitelmarken; Schrift (aus `src/assets/fonts.css`), Eule und Fuchs nach `public/mathe/` |
| `remotion/src/Erklaervideo.tsx` | Titelkarten (mit Zwanzigerfeld), Kapitelkarten, Bildschirmszenen mit Zoom, Fortschritt |
| `remotion/src/Grafik.tsx` | Schrittkarten: vier Wege, LearningView, Moodle (keine Aufnahme fremder Plattformen) |
| `remotion/src/Reel.tsx`, `remotion/src/Slides.tsx` | Instagram-Reels und -Slides |
| `aufnahme/reels_mathe.py`, `reels/`, `slides/` | Aufnahme, Pläne und Skripte für Reels und Slides |

## Hinweise

- Texte ändern: `sprecher/mathe-interaktiv.json` bearbeiten, die betroffene Tonspur in
  `remotion/public/mathe-interaktiv/ton/` löschen, `./fertigstellen.sh` erneut aufrufen.
  Einzelne Abschnitte neu sprechen: `uv run --project . python sprecher/sprechen.py mathe-interaktiv --nur k2-tipp`.
- Aussprache (z. B. „SCORM“, „CSV-Datei“, die Adresse) steht in `AUSSPRACHE` in `sprecher/sprechen.py`.
- Die Tonhöhenprüfung braucht `sprecher/referenz/grundton.json` (lokal, nicht im Repository).
- Der Aufnahme-Browser hat keine Sprachausgabe; `werkzeug.py` meldet ihm eine stumme deutsche Stimme,
  damit die Lautsprecher-Knöpfe erscheinen wie auf einem Schulgerät. Rückfragen (`confirm`, z. B. vor
  dem Bereich für Lehrkräfte) bestätigt der Aufnahme-Browser von selbst.
- Ein Kontaktfeld (`kontakt`) zeigt die Schlusskarte nur, wenn es im Sprechertext steht.
- Nach Änderungen an Engine oder Heften: neu aufnehmen und die Standbilder in `probe/` durchsehen.
- Die Aufnahme lädt die Seiten unter `https://bingenberger.github.io/mathe_interaktiv/`, beantwortet aus
  dem lokalen Projektordner (`index.html`, `dist/`, Pilotheft `heft1f_interaktiv.html`) – dieselben
  relativen Pfade wie auf GitHub Pages.

## Instagram: Reels und Slides

**Reels** (1080×1920, 20–35 s, ohne Sprecherin): eigene Aufnahme im Hochformat 4:5
(`aufnahme/reels_mathe.py` → `ausgabe/mathe-reels/`). Die Pläne in `reels/plaene/` wählen Szenen,
Tempo und eine Zeile je Clip; ein Zoom in der Szene wird zum Bildausschnitt; die Schnitte fallen auf
den Takt der Musik (fester Takt im Plan, sonst `reels/takt.py`).

| Plan | Schlagzeile |
|---|---|
| `1-sofort-rueckmeldung` | Mathe üben – mit sofortiger Rückmeldung |
| `2-material` | 20 Materialien zum Antippen |
| `3-fuer-lehrkraefte` | 197 Mathe-Hefte für Klasse 1 bis 4 |

```bash
# Musik nach reels/musik/ legen (nicht im Repository):
#   ikoliks-children-ukulele-upbeat-positive-pop-rock-622115.mp3 (Pixabay, wie im Grundschul-Wörterbuch)
uv run --project . python aufnahme/reels_mathe.py
reels/rendern.sh                    # alle Pläne, oder: reels/rendern.sh 2-material
```

Ergebnis: `fertig/reels/<plan>.mp4` (mit Musik) und `<plan>-ohne-musik.mp4` (ohne Ton, für Musik aus
der Instagram-Bibliothek).

**Slides** (Karussell, 1080×1080, 8 Bilder): Texte in `remotion/src/Slides.tsx`, Bildschirmfotos aus
`slides/bilder.py`. Die älteren Slides in `promo/insta/` bleiben unberührt.

```bash
slides/rendern.sh                   # → fertig/slides/slide-1.png … slide-8.png
```

Das Instagram-Konto für Abspann und letzte Slide steht in `lokal.json` (nicht im Repository):
`{"konto": "@…"}`. Ohne die Datei erscheint nur die Adresse.

## Tests

```bash
uv run --project . pytest                                   # Aussprache, Tonhöhe, Takt
node --test remotion/untertitel.test.mjs reels/schnitt.test.mjs
```
