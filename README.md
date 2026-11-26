# Mathe Klasse 2 · Interaktive Förderhefte

53 interaktive Förderhefte Mathematik für Klasse 2 (Heft 1 F bis 53 F): Zahlen bis 100, Plus und Minus, Mal und Geteilt, Geometrie, Größen, Sachrechnen sowie Daten und Zufall.

**Übersichtsseite:** `index.html` – über GitHub Pages: <https://bingenberger.github.io/mathe_interaktiv/>

## Was die Hefte können

- **Eine HTML-Datei pro Heft**, die ohne Internet läuft (Schrift, Bilder und Programm stecken in der Datei).
- **Interaktives Material**: Plättchen, Zehnerstangen, Hundertertafel, Rechenstrich, Lernuhr, Rechengeld, Geobrett, Lineal u. v. m.
- **Sofortige Rückmeldung**, Tipps der Eule, Zusatzaufgaben, Vorlesefunktion.
- **Speicherung nur im Browser** (`localStorage`), mehrere Kinderprofile pro Gerät, Export als CSV.
- **SCORM 1.2** (`dist/*_scorm.zip`) zum Hochladen in Moodle als „Lernpaket“; außerdem LTI-Rückmeldung.
- **Lehrkraft-Bereich** in jedem Heft mit Hinweisen und Lösungen.

## Aufbau

| Pfad | Inhalt |
| --- | --- |
| `index.html` | Übersichtsseite (wird erzeugt) |
| `dist/` | fertige Hefte: `heftNNf_interaktiv.html` und `heftNNf_scorm.zip` |
| `heft1f_interaktiv.html` | Pilotheft 1 F |
| `src/engine.html` | gemeinsame Engine (Layout, Material, Speicherung, SCORM/LTI) |
| `src/hefte/heftNNf.js` | Inhalt je Heft (`HEFT`, `PAGES`, `MORE`) |
| `src/assets/` | Schrift, CSS, Eule |
| `build.py`, `build_index.py` | Build der Hefte und der Übersichtsseite |
| `tests/test_heft.js`, `test.sh` | automatischer Browser-Test (Playwright) |

## Bauen und testen

```bash
python3 build.py            # alle Hefte + index.html bauen
python3 build.py heft07f    # nur ein Heft
./test.sh heft07f           # bauen und im Browser testen (Node.js + Playwright + Chromium)
```

`test.sh` nutzt die Umgebungsvariablen `PW_PATH` (Pfad zum Playwright-Modul) und `CHROME_PATH` (Chromium).

## GitHub Pages

Einstellungen → Pages → „Deploy from a branch“ → Branch `main`, Ordner `/ (root)`.
