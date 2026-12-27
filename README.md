# Mathe interaktiv · Klasse 1 bis 4

Interaktive Mathe-Hefte für Klasse 1 bis 4: 44 Förderhefte Klasse 1 (1 F–44 F), 53 Förderhefte Klasse 2 (1 F–53 F), 35 Förderhefte Klasse 3 (1 F–35 F), 33 Förderhefte Klasse 4 (1 F–33 F) und je 8 Fuchshefte (Forderhefte) für Klasse 1 bis 4.

**Übersichtsseite:** `index.html` – über GitHub Pages: <https://bingenberger.github.io/mathe_interaktiv/>

## Was die Hefte können

- **Eine HTML-Datei pro Heft**, die ohne Internet läuft (Schrift, Bilder und Programm stecken in der Datei).
- **Interaktives Material**: Plättchen, Zehnerstangen, Hundertertafel, Rechenstrich, Lernuhr, Rechengeld, Geobrett, Lineal u. v. m.
- **Material-Knopf unten rechts** mit einer zum Heft passenden Auswahl (Reiter). In `HEFT.tool` steht ein Name oder eine Liste, z. B. `["hze", "stt", "tb"]`:
  `zf` Plättchen/Zwanzigerfeld · `ze` Zehner und Einer · `hze` Hunderter, Zehner, Einer · `stt` Stellentafel (Varianten `stt:ze`, `stt:hze`, `stt:geld`, `stt:m`, `stt:km`, `stt:kg`) · `ht` Hundertertafel · `tb` Tausenderbuch · `rr` Rechenrahmen · `pf` Punktfeld mit Malwinkel · `teil` Verteilen/Aufteilen · `zk` Ziffernkarten · `geld` Rechengeld · `waage` Balkenwaage · `uhr` Lernuhr · `lin` verschiebbares Lineal · `geo` Geobrett · `karo` Kästchen und Spiegel · `wb` Würfel bauen · `netz` Würfelnetze falten · `koe` Körper drehen · `wurf` Zufall.
  Der Knopf „Material“ an einer Aufgabe öffnet mit `mat: "name"` gezielt dieses Werkzeug; `mat: "hand"` zeigt nur den Hinweis „✋ echtes Material“.
- **Sofortige Rückmeldung**, Tipps der Eule (Fuchshefte: Fuchs-Tipps), Zusatzaufgaben, Vorlesefunktion.
- **Fuchshefte**: freie Begründungsfelder mit aufdeckbarer Fuchs-Erklärung (werden nicht bewertet, nur auf dem Gerät gespeichert).
- **Speicherung nur im Browser** (`localStorage`), mehrere Kinderprofile pro Gerät, Export als CSV.
- **SCORM 1.2** (`dist/*_scorm.zip`) zum Hochladen in Moodle als „Lernpaket“; außerdem LTI-Rückmeldung.
- **LearningView**: Die HTML-Datei (`dist/*_interaktiv.html`) direkt als eingebettete Datei in eine LearningView-Aufgabe hochladen. Das Heft erkennt LearningView ([Embed-API](https://learningview.org/embed-api.php)) und braucht dann keine Namenseingabe. Es speichert den Arbeitsstand in LearningView (höchstens alle 2 s, nie überlappend) und meldet die Punktzahl (richtige Lücken von allen) für die Aufgabenkachel. Sieht die Lehrkraft ein Kind an (`studentReview`), öffnet sich das Heft mit dessen Eingaben, aber gesperrt. In Vorschau, Kursansicht und Einstellungen wird nichts geladen oder gespeichert.
- **Lehrkraft-Bereich** in jedem Heft mit Hinweisen und Lösungen.

## Aufbau

| Pfad | Inhalt |
| --- | --- |
| `index.html` | Übersichtsseite (wird erzeugt) |
| `dist/` | fertige Hefte: `<id>_interaktiv.html` und `<id>_scorm.zip` (`k1heftNNf`, `heftNNf`, `k3heftNNf`, `k4heftNNf`, `fu1heftNN` … `fu4heftNN`) |
| `heft1f_interaktiv.html` | Pilotheft 1 F |
| `src/engine.html` | gemeinsame Engine (Layout, Material, Speicherung, SCORM/LTI/LearningView) |
| `src/hefte/*.js` | Inhalt je Heft (`HEFT`, `PAGES`, `MORE`): `k1_heftNNf` (K1), `heftNNf` (K2), `k3_heftNNf` (K3), `k4_heftNNf` (K4), `fu1_heftNN` … `fu4_heftNN` (Fuchshefte, `HEFT.fuchs`) |
| `src/assets/` | Schrift, CSS, Eule, Fuchs (`fox.svg`, `fuchs.css`) |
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

## Erklärvideo, Reels und Slides

In `docs/video/` liegen Skripte und Texte für ein Erklärvideo für Lehrkräfte (Übersicht, Bedienung,
Material, Fuchshefte, Auswertung, Wege in die Klasse), drei Instagram-Reels und quadratische Slides:
Playwright nimmt `index.html` und `dist/` auf, VoiceStudio spricht, Remotion schneidet. Die fertigen
Dateien entstehen lokal in `docs/video/fertig/` und sind nicht im Repository. Ablauf und Hinweise:
[`docs/video/README.md`](docs/video/README.md).

## Lizenz

Code, Aufgaben, Texte und Figuren stehen unter [CC0 1.0](LICENSE): Du darfst sie ohne Nachfrage und ohne Namensnennung
benutzen, verändern und weitergeben. Die eingebettete Schrift Andika (SIL International) steht unter der
[SIL Open Font License 1.1](https://openfontlicense.org/).
