// Aperçu téléphone de la DA pendant l'accueil : une courte vidéo d'exemple (un rush s'il y en a un, sinon un fond
// animé) avec l'accroche et les sous-titres aux couleurs, polices et style choisis. Change en direct.
import { Player } from "@remotion/player";
import { AbsoluteFill, Html5Video, Sequence, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { SousTitre } from "../Montage";
import { FPS } from "../projet";
import type { Da } from "../da";

const DUREE = 6 * FPS;

/** Deux lignes d'exemple, neutres, avec un mot fort et un mot surligné. */
const LIGNES = [
  { de: 0.3, mots: [{ texte: "Trois", t: 0 }, { texte: "astuces", t: 0.3, fort: true }, { texte: "pour", t: 0.75 }] },
  { de: 2.9, mots: [{ texte: "filmer", t: 0 }, { texte: "deux", t: 0.35 }, { texte: "fois", t: 0.6 }, { texte: "plus", t: 0.85 }, { texte: "vite", t: 1.1, surligne: true }] },
];

export type ApercuProps = {
  da: Da;
  style: number;
  src?: string;
};

function Composition({ da, style, src }: ApercuProps) {
  const f = useCurrentFrame();
  const { width } = useVideoConfig();
  const u = width / 1080;
  const derive = interpolate(f, [0, DUREE], [0, 1]);
  const entree = interpolate(f, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: da.fonce }}>
      {src ? (
        <Html5Video src={src} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      ) : (
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at ${30 + derive * 40}% ${25 + derive * 20}%, ${da.signature} 0%, transparent 55%), radial-gradient(circle at ${80 - derive * 30}% 85%, ${da.douce} 0%, transparent 50%), ${da.fonce}`,
          }}
        />
      )}
      <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center", paddingTop: 190 * u }}>
        <div
          style={{
            opacity: entree,
            fontFamily: da.titre.css,
            fontWeight: da.titre.weight,
            textTransform: da.titre.upper ? "uppercase" : undefined,
            fontSize: 96 * u,
            lineHeight: 1,
            letterSpacing: "-0.02em",
            color: da.claire,
            padding: `${18 * u}px ${34 * u}px`,
            borderBottom: `${10 * u}px solid ${da.signature}`,
          }}
        >
          Ma routine
        </div>
      </AbsoluteFill>
      {style !== 3 &&
        LIGNES.map((l, i) => (
          <Sequence key={i} from={Math.round(l.de * FPS)} durationInFrames={Math.round(2.5 * FPS)} layout="none">
            <SousTitre mots={l.mots.map((m, k) => ({ ...m, i: k }))} da={da} style={style} position={da.sousTitres?.position} majuscules={da.sousTitres?.majuscules} />
          </Sequence>
        ))}
    </AbsoluteFill>
  );
}

/** Le téléphone : cadre 9:16 aux coins arrondis, la vidéo d'exemple tourne en boucle. */
export function ApercuDa(props: ApercuProps) {
  return (
    <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[34px] bg-black ring-[6px] ring-white/[.08]">
      <Player
        component={Composition}
        inputProps={props}
        durationInFrames={DUREE}
        compositionWidth={1080}
        compositionHeight={1920}
        fps={FPS}
        loop
        autoPlay
        initiallyMuted
        controls={false}
        style={{ width: "100%", height: "100%" }}
        acknowledgeRemotionLicense
      />
    </div>
  );
}
