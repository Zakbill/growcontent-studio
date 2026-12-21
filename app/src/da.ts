// La DA du créateur, telle que la vidéo l'utilise. Elle vient de ma-da/da.json ; à défaut, la palette Cerise
// et Bricolage Grotesque. Ses couleurs et polices ne servent qu'à la vidéo, jamais à l'interface.
import { FONT_CHOICES, PAL, hexToRgb, rgbToHex } from "@growcontent/catalogue";
import type { Da as DaContrat } from "@growcontent/contrat";

export interface Da {
  prenom?: string;
  signature: string;
  fonce: string;
  douce: string;
  claire: string;
  titre: { css: string; weight: number; upper?: boolean };
  texte: { css: string; weight: number };
  /** Placement et casse des sous-titres (ma-da/da.json). */
  sousTitres?: { position: "haut" | "milieu" | "bas"; majuscules: boolean };
}

/** Police vidéo par défaut (titres et sous-titres) : Bricolage Grotesque, comme l'interface. */
export const BRICOLAGE = FONT_CHOICES[7].css;

function melange(hex: string, avec: string, part: number): string {
  const a = hexToRgb(hex);
  const b = hexToRgb(avec);
  return rgbToHex(...(a.map((v, i) => Math.round(v * (1 - part) + b[i] * part)) as [number, number, number]));
}

/** Construit la DA à partir des réglages enregistrés par le studio (palette, couleurs perso, polices). */
export function daDepuisStudio(s: { prenom?: string; pal?: number; c1?: string; c2?: string; c3?: string; font?: number; font2?: number }): Da {
  const pal = s.pal !== undefined && s.pal >= 0 ? PAL[s.pal] : undefined;
  const [c1, c2, c3] = pal ? pal.colors : [s.c1 || "#6B0B0C", s.c2 || "#FFF8CA", s.c3 || "#2D120D"];
  const ft = FONT_CHOICES[s.font ?? 0] ?? FONT_CHOICES[0];
  const fx = s.font2 !== undefined && s.font2 >= 0 ? FONT_CHOICES[s.font2] : undefined;
  return {
    prenom: s.prenom,
    signature: c1,
    fonce: c3,
    douce: pal?.accents[0] ?? melange(c1, "#ffffff", 0.55),
    claire: c2,
    titre: { css: ft.css, weight: ft.weight, upper: ft.upper },
    texte: fx ? { css: fx.css, weight: fx.weight } : { css: BRICOLAGE, weight: 600 },
  };
}

/** Pile CSS d'une police : celle du catalogue si on la connaît, sinon son nom. */
function pile(famille: string): string {
  const f = FONT_CHOICES.find((x) => x.family.toLowerCase() === famille.toLowerCase());
  return f ? f.css : `'${famille.replace(/'/g, "")}', ${BRICOLAGE}`;
}

/** Construit la DA à partir de ma-da/da.json (contrat de fichiers). */
export function daDepuisContrat(d: DaContrat): Da {
  return {
    prenom: d.prenom,
    signature: d.couleurs.signature,
    fonce: d.couleurs.fonce,
    douce: d.couleurs.douce,
    claire: d.couleurs.claire,
    titre: { css: pile(d.polices.titre.famille), weight: d.polices.titre.graisse },
    texte: { css: pile(d.polices.corps.famille), weight: d.polices.corps.graisse },
    sousTitres: { position: d.sousTitres.position, majuscules: d.sousTitres.majuscules },
  };
}

export const DA_CERISE: Da = daDepuisStudio({ pal: 0, font: 7, font2: 7 });
