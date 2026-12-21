// La vidéo montée, en composition Remotion. Le même composant sert à l'aperçu en direct (Player)
// et, plus tard, au rendu MP4 sur l'ordinateur de la créatrice : ce qu'elle voit est ce qu'elle exporte.
import { AbsoluteFill, Html5Audio as Audio, Easing, Html5Video, OffthreadVideo, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ANIMS, SONS, type Anim } from "@growcontent/catalogue";
import type { Da } from "./da";
import { FPS, lignes, segments, versMontee, type AnimPose, type Projet } from "./projet";

export interface MontageProps {
  projet: Projet;
  da: Da;
  src: string;
  /** Rendu MP4 (pack Claude) : vidéo image par image, sons pris dans `sons`. */
  rendu?: boolean;
  /** Adresse du dossier des sons (par défaut, ceux du studio). */
  sons?: string;
}

/** Dossier des sons du studio (Vite). Ailleurs (rendu MP4), l'adresse est passée en propriété. */
const SONS_STUDIO = `${(import.meta as { env?: { BASE_URL?: string } }).env?.BASE_URL ?? "/"}sons/`;

export function Montage({ projet, da, src, rendu = false, sons = SONS_STUDIO }: MontageProps) {
  const Video = rendu ? OffthreadVideo : Html5Video;
  const segs = segments(projet);
  const lgn = lignes(projet);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {segs.map((s, i) => (
        <Sequence key={i} from={Math.round(s.m0 * FPS)} durationInFrames={Math.max(1, Math.round((s.o1 - s.o0) * FPS))} layout="none">
          <AbsoluteFill>
            <Video src={src} trimBefore={Math.round(s.o0 * FPS)} style={{ width: "100%", height: "100%", objectFit: "cover" }} {...(rendu ? {} : { pauseWhenBuffering: true })} />
          </AbsoluteFill>
        </Sequence>
      ))}

      {projet.sousTitres.actifs &&
        lgn.map((l, i) => {
          const mots = projet.mots.slice(l.debut, l.fin + 1).map((m, k) => ({ ...m, i: l.debut + k })).filter((m) => !m.coupe);
          if (!mots.length) return null;
          const a = versMontee(segs, mots[0].t0);
          const b = versMontee(segs, mots[mots.length - 1].t1 - 0.01);
          if (a === null || b === null) return null;
          const fin = lgn[i + 1] ? versMontee(segs, lgn[i + 1].t0) : null;
          const dur = Math.max(4, Math.round(((fin ?? b + 0.25) - a) * FPS));
          return (
            <Sequence key={l.debut} from={Math.round(a * FPS)} durationInFrames={dur} layout="none">
              <SousTitre mots={mots.map((m) => ({ ...m, t: (versMontee(segs, m.t0) ?? a) - a }))} da={da} style={projet.sousTitres.style} position={da.sousTitres?.position} majuscules={da.sousTitres?.majuscules} />
            </Sequence>
          );
        })}

      {projet.animations.map((p) => {
        const a = versMontee(segs, p.t0);
        const anim = ANIMS.find((x) => x.id === p.anim);
        if (a === null || !anim) return null;
        return (
          <Sequence key={p.id} from={Math.round(a * FPS)} durationInFrames={Math.max(6, Math.round(p.duree * FPS))} layout="none">
            <Animation anim={anim} pose={p} da={da} />
          </Sequence>
        );
      })}

      {projet.sons.map((s) => {
        const a = versMontee(segs, s.t);
        const son = SONS.find((x) => x.id === s.son);
        if (a === null || !son) return null;
        return (
          <Sequence key={s.id} from={Math.round(a * FPS)} durationInFrames={Math.max(2, Math.round(son.duree * FPS))} layout="none">
            <Audio src={`${sons}${son.id}.mp3`} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
}

export type MotAffiche = { texte: string; fort?: boolean; surligne?: boolean; t: number; i: number };

/** Sous-titres d'une ligne. `position` et `majuscules` viennent de la DA (bas, en casse normale par défaut). */
export function SousTitre({ mots, da, style, position = "bas", majuscules = false }: { mots: MotAffiche[]; da: Da; style: number; position?: "haut" | "milieu" | "bas"; majuscules?: boolean }) {
  const f = useCurrentFrame();
  const { width } = useVideoConfig();
  const u = width / 1080; // unité : 1 px d'une vidéo 1080 de large
  const entree = interpolate(f, [0, 5], [0, 1], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const fort = mots.find((m) => m.fort);
  const visibles = style === 2 ? mots.filter((m) => f >= m.t * FPS) : mots;
  const bloc = style === 1;
  return (
    <AbsoluteFill
      style={{
        justifyContent: position === "haut" ? "flex-start" : position === "milieu" ? "center" : "flex-end",
        alignItems: "center",
        paddingTop: position === "haut" ? 420 * u : 0,
        paddingBottom: position === "bas" ? 520 * u : 0,
      }}
    >
      <div
        style={{
          textTransform: majuscules ? "uppercase" : undefined,
          opacity: entree,
          transform: `translateY(${(1 - entree) * 14 * u}px)`,
          maxWidth: 900 * u,
          textAlign: "center",
          fontFamily: da.texte.css,
          fontWeight: 700,
          fontSize: (style === 2 ? 74 : 58) * u,
          lineHeight: 1.18,
          color: bloc ? da.fonce : "#fff",
          background: bloc ? da.claire : "transparent",
          padding: bloc ? `${14 * u}px ${26 * u}px` : 0,
          borderRadius: bloc ? 14 * u : 0,
          textShadow: bloc ? "none" : `0 ${3 * u}px ${14 * u}px rgba(0,0,0,.55)`,
        }}
      >
        {visibles.map((m) => (
          <span key={m.i}>
            <span
              style={{
                color: m.surligne ? da.fonce : undefined,
                background: m.surligne ? da.douce : undefined,
                padding: m.surligne ? `0 ${8 * u}px` : undefined,
                borderRadius: 6 * u,
                opacity: style === 0 && f < m.t * FPS ? 0.55 : 1,
              }}
            >
              {m.texte}
            </span>{" "}
          </span>
        ))}
      </div>
      {fort && style !== 3 && <MotFort texte={fort.texte} depuis={Math.round(fort.t * FPS)} da={da} u={u} />}
    </AbsoluteFill>
  );
}

function MotFort({ texte, depuis, da, u }: { texte: string; depuis: number; da: Da; u: number }) {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < depuis) return <div style={{ height: 150 * u }} />;
  const s = spring({ frame: f - depuis, fps, config: { damping: 12, stiffness: 180 } });
  return (
    <div
      style={{
        marginTop: 10 * u,
        height: 150 * u,
        fontFamily: da.titre.css,
        fontWeight: Math.max(700, da.titre.weight),
        textTransform: da.titre.upper ? "uppercase" : undefined,
        fontSize: 132 * u,
        lineHeight: 1,
        letterSpacing: "-0.02em",
        color: da.claire,
        WebkitTextStroke: `${2 * u}px ${da.signature}`,
        textShadow: `0 ${6 * u}px 0 ${da.signature}`,
        transform: `scale(${0.6 + 0.4 * s}) rotate(${(1 - s) * -4}deg)`,
      }}
    >
      {texte.replace(/[.,!?…]+$/, "")}
    </div>
  );
}

/** Texte d'animation : *mot* = mot d'accent. */
function Accent({ texte, da }: { texte: string; da: Da }) {
  return (
    <>
      {texte.split(/(\*[^*]+\*)/).map((p, i) =>
        p.startsWith("*") ? (
          <span key={i} style={{ fontFamily: da.texte.css === da.titre.css ? "'Instrument Serif', serif" : da.texte.css, fontStyle: "italic", fontWeight: 400, color: da.douce }}>
            {p.slice(1, -1)}
          </span>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  );
}

function Animation({ anim, pose, da }: { anim: Anim; pose: AnimPose; da: Da }) {
  const f = useCurrentFrame();
  const { fps, width, durationInFrames } = useVideoConfig();
  const u = width / 1080;
  const dur = Math.round(pose.duree * fps);
  const inn = spring({ frame: f, fps, config: { damping: 14, stiffness: 160 } });
  const out = interpolate(f, [dur - 8, dur], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const texte = pose.texte || anim.v;
  void durationInFrames;

  if (anim.c === "Titres" || anim.c === "Plein écran") {
    return (
      <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center", paddingTop: 210 * u, opacity: out }}>
        <div
          style={{
            fontFamily: da.titre.css,
            fontWeight: Math.max(700, da.titre.weight),
            textTransform: da.titre.upper ? "uppercase" : undefined,
            fontSize: 150 * u,
            lineHeight: 0.95,
            letterSpacing: "-0.03em",
            color: "#fff",
            textAlign: "center",
            maxWidth: 960 * u,
            textShadow: `0 ${8 * u}px ${30 * u}px rgba(0,0,0,.35)`,
            transform: `translateY(${(1 - inn) * 60 * u}px)`,
            opacity: inn,
          }}
        >
          <Accent texte={texte} da={da} />
        </div>
      </AbsoluteFill>
    );
  }
  if (anim.c === "Écrans et téléphone") {
    return (
      <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center", paddingTop: 140 * u, opacity: out }}>
        <div
          style={{
            width: 880 * u,
            display: "flex",
            gap: 26 * u,
            alignItems: "center",
            padding: `${28 * u}px ${32 * u}px`,
            borderRadius: 40 * u,
            background: "rgba(255,255,255,.92)",
            boxShadow: `0 ${20 * u}px ${60 * u}px rgba(0,0,0,.3)`,
            transform: `translateY(${(1 - inn) * -220 * u}px)`,
            fontFamily: da.texte.css,
          }}
        >
          <div style={{ width: 92 * u, height: 92 * u, borderRadius: 22 * u, background: da.signature, flexShrink: 0 }} />
          <div style={{ color: "#111", fontSize: 40 * u, lineHeight: 1.25 }}>
            <div style={{ fontWeight: 700 }}>{da.prenom || "Toi"}</div>
            <Accent texte={texte} da={{ ...da, douce: da.signature }} />
          </div>
        </div>
      </AbsoluteFill>
    );
  }
  if (anim.c === "Effets caméra" || anim.c === "Transitions") {
    const flash = interpolate(f, [0, 3, 10], [0, 0.85, 0], { extrapolateRight: "clamp" });
    return <AbsoluteFill style={{ background: anim.c === "Transitions" ? da.claire : "#fff", opacity: flash }} />;
  }
  // Autour de toi, Preuves et étapes, Sous-titres : une carte qui se pose près de la personne.
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", opacity: out }}>
      <div
        style={{
          marginTop: 380 * u,
          minWidth: 560 * u,
          maxWidth: 800 * u,
          padding: `${30 * u}px ${38 * u}px`,
          borderRadius: 30 * u,
          background: da.claire,
          color: da.fonce,
          fontFamily: da.titre.css,
          fontWeight: Math.max(600, da.titre.weight),
          fontSize: 60 * u,
          lineHeight: 1.05,
          textAlign: "center",
          boxShadow: `0 ${18 * u}px ${50 * u}px rgba(0,0,0,.3)`,
          borderBottom: `${10 * u}px solid ${da.signature}`,
          transform: `scale(${0.7 + 0.3 * inn}) rotate(${(1 - inn) * 6 - 2}deg)`,
          opacity: inn,
        }}
      >
        <Accent texte={texte} da={{ ...da, douce: da.signature }} />
      </div>
    </AbsoluteFill>
  );
}
