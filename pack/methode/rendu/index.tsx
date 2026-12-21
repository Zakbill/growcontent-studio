// Point d'entrée Remotion du rendu MP4 : la même composition que l'aperçu du studio (app/src/Montage.tsx),
// avec la DA de ma-da/da.json. Ce que le créateur voit dans le studio est ce qui est rendu.
import { useEffect, useState } from "react";
import { Composition, continueRender, delayRender, registerRoot, staticFile } from "remotion";
import type { Da as DaFichier, Projet } from "@growcontent/contrat";
import { Montage } from "../../../app/src/Montage";
import { DA_CERISE, daDepuisContrat } from "../../../app/src/da";
import { FPS, dureeMontee, segments } from "../../../app/src/projet";
// Les polices vidéo du catalogue, comme dans le studio.
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource/instrument-serif";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/anton";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/caveat";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/unbounded";
import "@fontsource-variable/syne";

type Props = { projet: Projet; da: DaFichier | null };

function Rendu({ projet, da }: Props) {
  const d = da ? daDepuisContrat(da) : DA_CERISE;
  // On attend que les polices soient chargées avant la première image.
  const [attente] = useState(() => delayRender("polices"));
  useEffect(() => {
    const familles = [d.titre.css, d.texte.css].map((css) => css.split(",")[0].trim());
    Promise.all(familles.map((f) => document.fonts.load(`700 64px ${f}`)))
      .catch(() => {})
      .finally(() => continueRender(attente));
  }, [attente, d.titre.css, d.texte.css]);
  return <Montage projet={projet} da={d} src={staticFile(projet.video.fichier)} rendu sons={staticFile("sons/")} />;
}

function Racine() {
  return (
    <Composition
      id="Montage"
      component={Rendu}
      fps={FPS}
      width={1080}
      height={1920}
      durationInFrames={1}
      defaultProps={{ projet: null as unknown as Projet, da: null } satisfies Props}
      calculateMetadata={({ props }) => {
        const p = props.projet;
        const paire = (n?: number) => (n ? Math.round(n / 2) * 2 : undefined);
        return {
          durationInFrames: Math.max(1, Math.round(dureeMontee(segments(p)) * FPS)),
          width: paire(p.video.largeur) ?? 1080,
          height: paire(p.video.hauteur) ?? 1920,
        };
      }}
    />
  );
}

registerRoot(Racine);
