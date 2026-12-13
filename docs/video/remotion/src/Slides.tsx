// Quadratische Instagram-Slides (Karussell, 1080×1080) zur Vorstellung von Mathe interaktiv.
// Bilder: slides/bilder.py (Bildschirmfotos aus index.html und dist/). Rendern: slides/rendern.sh.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Eule, FARBE, Fuchs, karo, textSchrift, titelSchrift } from "./Erklaervideo";
import { ADRESSE, Marke } from "./Reel";

type Slide =
  | { art: "titel" }
  | { art: "bild"; titel: string; text: string; bild: string; bildBreite?: number }
  | { art: "schluss" };

export const SLIDES: Slide[] = [
  { art: "titel" },
  {
    art: "bild",
    titel: "Für jede Klasse",
    text: "Förderhefte für Klasse 1 bis 4, nach Themen sortiert – dazu je acht Fuchshefte zum Knobeln.",
    bild: "slides/uebersicht.png",
  },
  {
    art: "bild",
    titel: "Die Eule hilft",
    text: "Viele Seiten beginnen mit einem Beispiel der Eule. Überschriften, Tipps und Aufgaben lassen sich vorlesen.",
    bild: "slides/tipp.png",
  },
  {
    art: "bild",
    titel: "Sofort Rückmeldung",
    text: "Richtiges wird grün. Nach dem zweiten Fehlversuch gibt das Heft einen Tipp.",
    bild: "slides/rueckmeldung.png",
  },
  {
    art: "bild",
    titel: "Material zum Antippen",
    text: "20 Werkzeuge: Rechenrahmen, Zehner und Einer, Punktfeld, Lernuhr, Rechengeld, Geobrett, Würfelnetze …",
    bild: "slides/material.png",
  },
  {
    art: "bild",
    titel: "Fuchshefte: erklären",
    text: "Begründen im freien Feld, dann mit der Erklärung des Fuchses vergleichen. Nicht bewertet.",
    bild: "slides/fuchs.png",
  },
  {
    art: "bild",
    titel: "Für Lehrkräfte",
    text: "Richtige Lücken, Fehlversuche, Zeit und falsche Eingaben je Seite. Export als CSV. Die Daten bleiben auf dem Gerät.",
    bild: "slides/auswertung.png",
  },
  { art: "schluss" },
];

const Seitenzahl: React.FC<{ nr: number; hell?: boolean }> = ({ nr, hell }) => (
  <div style={{ position: "absolute", right: 56, bottom: 44, fontFamily: textSchrift, fontSize: 30, fontWeight: 700,
    color: hell ? "rgba(255,255,255,.75)" : FARBE.tinteHell }}>
    {nr} / {SLIDES.length}{nr < SLIDES.length ? "  →" : ""}
  </div>
);

const dunkel = `${karo("rgba(255,255,255,.07)", 54)}, radial-gradient(circle at 25% 20%, #8f74bd 0%, ${FARBE.lila} 60%, #5b437f 100%)`;
const hell = `${karo(FARBE.karo, 40)}, ${FARBE.papier}`;

const Titel: React.FC = () => (
  <AbsoluteFill style={{ background: dunkel, padding: 90, justifyContent: "center", color: "white", fontFamily: textSchrift }}>
    <div style={{ display: "flex", alignItems: "flex-end", gap: 24 }}>
      <div style={{ background: "white", borderRadius: 44, padding: "16px 26px", display: "flex" }}><Eule groesse={170} /></div>
      <div style={{ background: "white", borderRadius: 44, padding: "16px 26px", display: "flex" }}><Fuchs groesse={170} /></div>
    </div>
    <div style={{ fontFamily: titelSchrift, fontSize: 130, fontWeight: 700, lineHeight: 1, marginTop: 50 }}>Mathe interaktiv</div>
    <div style={{ fontSize: 62, fontWeight: 700, lineHeight: 1.1, marginTop: 14 }}>197 Hefte für Klasse 1 bis 4</div>
    <div style={{ fontSize: 42, fontWeight: 700, marginTop: 34, color: FARBE.stern, lineHeight: 1.25 }}>
      Üben am Tablet oder Computer –<br />mit Material zum Antippen
    </div>
    <div style={{ fontSize: 34, marginTop: 40, opacity: 0.85 }}>ohne Anmeldung · läuft offline · speichert nur im Browser</div>
    <Seitenzahl nr={1} hell />
  </AbsoluteFill>
);

const Bild: React.FC<{ s: Extract<Slide, { art: "bild" }>; nr: number }> = ({ s, nr }) => (
  <AbsoluteFill style={{ background: hell, padding: "56px 70px", fontFamily: textSchrift, color: FARBE.tinte }}>
    <Marke groesse={52} />
    <div style={{ fontFamily: titelSchrift, fontSize: 72, fontWeight: 700, lineHeight: 1.05, marginTop: 34 }}>{s.titel}</div>
    <div style={{ fontSize: 34, lineHeight: 1.35, marginTop: 16, maxWidth: 920 }}>{s.text}</div>
    <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", marginTop: 26, minHeight: 0 }}>
      <Img
        src={staticFile(s.bild)}
        style={{ maxWidth: s.bildBreite ?? 940, maxHeight: "100%", objectFit: "contain", borderRadius: 24,
          border: `4px solid ${FARBE.tinte}`, boxShadow: "0 20px 50px rgba(47,52,55,.22)", background: "white" }}
      />
    </div>
    <div style={{ height: 40 }} />
    <Seitenzahl nr={nr} />
  </AbsoluteFill>
);

const Schluss: React.FC<{ konto: string | null }> = ({ konto }) => (
  <AbsoluteFill style={{ background: dunkel, padding: 80, justifyContent: "center", alignItems: "center", textAlign: "center",
    color: "white", fontFamily: textSchrift }}>
    <div style={{ background: "white", borderRadius: 44, padding: "14px 24px", display: "flex" }}><Eule groesse={150} /></div>
    <div style={{ fontFamily: titelSchrift, fontSize: 80, fontWeight: 700, lineHeight: 1.05, marginTop: 40 }}>Vier Wege in die Klasse</div>
    <div style={{ fontSize: 36, lineHeight: 1.4, marginTop: 26, opacity: 0.92 }}>
      Im Browser, als Datei ohne Internet,<br />in LearningView oder als SCORM-Paket in Moodle.
    </div>
    <div style={{ fontSize: 52, fontWeight: 700, marginTop: 46, background: "rgba(255,255,255,0.16)", borderRadius: 20, padding: "14px 36px" }}>
      {ADRESSE}
    </div>
    {konto && <div style={{ fontSize: 38, fontWeight: 700, marginTop: 28, color: FARBE.stern }}>{konto}</div>}
    <Seitenzahl nr={SLIDES.length} hell />
  </AbsoluteFill>
);

export const InstaSlide: React.FC<{ nr: number; konto?: string | null }> = ({ nr, konto }) => {
  const s = SLIDES[nr - 1];
  if (s.art === "titel") return <Titel />;
  if (s.art === "schluss") return <Schluss konto={konto ?? null} />;
  return <Bild s={s} nr={nr} />;
};
