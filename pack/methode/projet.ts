// Le projet de montage (videos-montees/<nom>/projet.json) construit à partir de la transcription et de la DA.
// Même forme que celle du studio : le créateur peut tout retoucher ensuite.
import { ProjetSchema, type Da, type Projet } from "@growcontent/contrat";
import { ANIMS } from "@growcontent/catalogue";
import { couperHesitations, marquerMotsForts, type MotBrut } from "./coupes.ts";

/** Style de sous-titres du rendu (0 à 3), comme dans le studio. */
const STYLES: Record<Da["sousTitres"]["choix"], number> = { "mot-cle": 0, phrase: 1, "mot-par-mot": 2, aucun: 3 };
/** Blancs coupés par défaut, sans DA (rythme équilibré). */
const BLANCS_PAR_DEFAUT = 0.6;

export interface Video {
  fichier: string;
  duree: number;
  largeur?: number;
  hauteur?: number;
}

const id = (n: number) => `${n.toString(36)}${Math.random().toString(36).slice(2, 7)}`;

/**
 * Construit le projet : coupes (hésitations, répétitions, faux départs), mots mis en avant selon le style de
 * sous-titres, blancs selon le rythme, et l'animation préférée de la DA en ouverture, sur la première phrase.
 * Validé par le contrat (lève une erreur sinon).
 */
export function construireProjet(nom: string, titre: string, video: Video, mots: MotBrut[], da: Da | null): Projet {
  const style = da?.sousTitres.choix ?? "mot-cle";
  const montes = marquerMotsForts(couperHesitations(mots), style);
  const premiers = montes.filter((m) => !m.coupe);
  const animations = [];
  const anim = da?.effets.choix.map((x) => ANIMS.find((a) => a.id === x)).find(Boolean);
  if (anim && premiers.length) {
    // L'accroche : les mots de la première phrase, 2,5 s au début.
    const fin = premiers.findIndex((m) => /[.!?…]$/.test(m.texte));
    const accroche = premiers.slice(0, fin >= 0 ? Math.min(fin + 1, 6) : 5).map((m) => m.texte).join(" ").replace(/[.,!?…]+$/, "");
    animations.push({ id: id(0), anim: anim.id, t0: premiers[0].t0, duree: 2.5, texte: accroche });
  }
  return ProjetSchema.parse({
    version: 1,
    id: nom,
    nom: titre,
    video,
    mots: montes,
    animations,
    sons: [],
    sousTitres: { style: STYLES[style], actifs: style !== "aucun" },
    blancsMax: da?.rythme.blancsMax ?? BLANCS_PAR_DEFAUT,
  });
}
