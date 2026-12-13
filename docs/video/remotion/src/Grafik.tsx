// Grafik-Szenen ohne Aufnahme: Wege in die Klasse, LearningView und Moodle.
// Bewusst schematisch (Schrittkarten, keine nachgebaute Oberfläche der Plattformen);
// Inhalte wie in README.md und src/engine.html (SCORM, LearningView-Embed-API).
import React from "react";
import { AbsoluteFill, Audio, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { type Block, Eule, FARBE, karo, textSchrift, titelSchrift, Untertitelzeile } from "./Erklaervideo";

type Schritt = { titel: string; text: React.ReactNode; zeichen: React.ReactNode };

const Datei: React.FC<{ endung: string; farbe: string }> = ({ endung, farbe }) => (
  <svg viewBox="0 0 64 80" style={{ height: 96 }}>
    <path d="M6 4h36l16 16v54a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="white" stroke={FARBE.tinte} strokeWidth={3.5} />
    <path d="M42 4v16h16" fill="none" stroke={FARBE.tinte} strokeWidth={3.5} />
    <rect x={0} y={40} width={64} height={24} rx={4} fill={farbe} />
    <text x={32} y={57} textAnchor="middle" fontSize={15} fontWeight={700} fill="white" fontFamily={textSchrift}>{endung}</text>
  </svg>
);

const Symbol: React.FC<{ d: string }> = ({ d }) => (
  <svg viewBox="0 0 24 24" style={{ height: 84 }} fill="none" stroke={FARBE.tinte} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);
const TABELLE = "M3 4h18v16H3zM3 9h18M3 14h18M9 4v16";
const HAKEN = "M4 12l5 5L20 6";
const KURS = "M12 15V4M7 9l5-5 5 5M4 15v5h16v-5"; // Hochladen
const WELT = "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18";

const b: React.CSSProperties = { fontWeight: 700 };

// Als Funktion: Erklaervideo.tsx und Grafik.tsx importieren einander, FARBE steht erst beim Rendern fest.
const inhalte = (): Record<string, { titel: string; unter: string; schritte: Schritt[] }> => ({
  "k7-wege": {
    titel: "Vier Wege in die Klasse",
    unter: "dasselbe Heft – je nachdem, was deine Schule nutzt",
    schritte: [
      { titel: "Im Browser", zeichen: <Symbol d={WELT} />, text: <>Übersichtsseite öffnen, <span style={b}>„Starten“</span> – Stand bleibt im Browser</> },
      { titel: "Als Datei", zeichen: <Datei endung="HTML" farbe={FARBE.lila} />, text: <>herunterladen und offline öffnen, z. B. auf Schul-Tablets</> },
      { titel: "LearningView", zeichen: <Datei endung="HTML" farbe={FARBE.blau} />, text: <>HTML-Datei als eingebettete Datei in eine Aufgabe</> },
      { titel: "Moodle", zeichen: <Datei endung="ZIP" farbe={FARBE.ok} />, text: <>SCORM-Paket als <span style={b}>„Lernpaket“</span> in den Kurs</> },
    ],
  },
  "k7-learningview": {
    titel: "Mathe interaktiv in LearningView",
    unter: "ein Heft = eine Aufgabe",
    schritte: [
      { titel: "HTML laden", zeichen: <Datei endung="HTML" farbe={FARBE.blau} />, text: <>auf der Übersichtsseite <span style={b}>„⬇ HTML“</span></> },
      { titel: "Hochladen", zeichen: <Symbol d={KURS} />, text: <>als eingebettete Datei in eine LearningView-Aufgabe</> },
      { titel: "Kinder arbeiten", zeichen: <Symbol d={HAKEN} />, text: <>ohne Namenseingabe; Stand und Punktzahl landen in LearningView</> },
      { titel: "Nachsehen", zeichen: <Symbol d={TABELLE} />, text: <>Du öffnest das Heft eines Kindes – mit seinen Eingaben, gesperrt</> },
    ],
  },
  "k7-moodle": {
    titel: "Mathe interaktiv in Moodle",
    unter: "jedes Heft als SCORM-Paket",
    schritte: [
      { titel: "SCORM laden", zeichen: <Datei endung="ZIP" farbe={FARBE.ok} />, text: <>auf der Übersichtsseite <span style={b}>„🎓 SCORM“</span></> },
      { titel: "Lernpaket", zeichen: <Symbol d={KURS} />, text: <>ZIP-Datei als Lernpaket in den Kurs laden</> },
      { titel: "Kinder arbeiten", zeichen: <Symbol d={HAKEN} />, text: <>Name kommt aus Moodle, Stand wird dort gespeichert</> },
      { titel: "Bericht", zeichen: <Symbol d={TABELLE} />, text: <>Punktzahl in Prozent, Status und jede bearbeitete Lücke</> },
    ],
  },
});

export const Grafik: React.FC<{ szene: Block }> = ({ szene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const inhalt = inhalte()[szene.id];
  if (!inhalt) throw new Error(`Grafik ${szene.id}: kein Inhalt in Grafik.tsx`);
  const n = inhalt.schritte.length;
  // Karten nacheinander einblenden, verteilt über die ersten drei Viertel der Szene
  const abstand = Math.max(12, Math.floor((szene.dauer * 0.75) / n));
  const kopf = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 18 });
  return (
    <AbsoluteFill style={{ background: `${karo(FARBE.karo, 40)}, ${FARBE.papier}`, fontFamily: textSchrift, color: FARBE.tinte }}>
      <div style={{ position: "absolute", left: 120, top: 90, display: "flex", alignItems: "center", gap: 36, opacity: kopf, transform: `translateY(${(1 - kopf) * 20}px)` }}>
        <Eule groesse={130} />
        <div>
          <div style={{ fontFamily: titelSchrift, fontSize: 84, fontWeight: 700, lineHeight: 1.05 }}>{inhalt.titel}</div>
          <div style={{ fontSize: 42, marginTop: 8, color: FARBE.tinteHell }}>{inhalt.unter}</div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 120, right: 120, top: 330, display: "flex", gap: 34 }}>
        {inhalt.schritte.map((s, i) => {
          const k = spring({ frame: frame - 10 - i * abstand, fps, config: { damping: 200 }, durationInFrames: 18 });
          const aktiv = frame >= 10 + i * abstand && (i === n - 1 || frame < 10 + (i + 1) * abstand);
          return (
            <div key={i} style={{
              flex: 1, background: "white", borderRadius: 28, padding: "34px 30px 38px", minHeight: 430,
              border: `5px solid ${aktiv ? FARBE.stern : FARBE.tinte}`,
              boxShadow: aktiv ? "0 18px 40px rgba(0,0,0,.18)" : "0 8px 20px rgba(0,0,0,.08)",
              opacity: k, transform: `translateY(${(1 - k) * 40}px)`,
            }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ width: 70, height: 70, borderRadius: 35, background: FARBE.tinte, color: "white", fontSize: 40, fontWeight: 700,
                  display: "flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</div>
                {s.zeichen}
              </div>
              <div style={{ fontSize: 46, fontWeight: 700, marginTop: 26, lineHeight: 1.1 }}>{s.titel}</div>
              <div style={{ fontSize: 36, marginTop: 16, lineHeight: 1.3 }}>{s.text}</div>
            </div>
          );
        })}
      </div>
      {szene.ton && <Sequence from={Math.round(0.4 * 30)}><Audio src={staticFile(szene.ton)} /></Sequence>}
      <Untertitelzeile zeilen={szene.untertitel} />
    </AbsoluteFill>
  );
};
