// Ce que le créateur choisit pendant l'accueil avec Cerise, et sa traduction en ma-da/da.json (contrat).
// Aucune interface ici : tout est testable.
import { ANIMS, DUOS, FONT_CHOICES, PAL, hexToHsl, hexToRgb, rgbToHex } from "@growcontent/catalogue";
import { DaSchema, type Da } from "@growcontent/contrat";

/** Une réponse : des cartes choisies et, en plus, ce que le créateur précise avec ses mots. */
export interface Reponse {
  choix: string[];
  libre: string;
}
const vide = (): Reponse => ({ choix: [], libre: "" });

// ---------- Profil (les premières questions de Cerise) ----------

export type CleProfil = "objectif" | "plateformes" | "niveau" | "temps";
export interface QuestionProfil {
  cle: CleProfil;
  question: (prenom: string) => string;
  choix: string[];
  multiple?: boolean;
}

export const QUESTIONS_PROFIL: QuestionProfil[] = [
  { cle: "objectif", question: (p) => `Enchantée, ${p} ! Qu'est-ce que tu veux que ton contenu t'apporte ?`, choix: ["Me faire connaître", "Vendre mon offre", "Créer une communauté", "Gagner du temps"] },
  { cle: "plateformes", question: () => "Où publies-tu tes vidéos ? Tu peux en choisir plusieurs.", choix: ["Instagram", "TikTok", "YouTube Shorts", "Pas encore commencé"], multiple: true },
  { cle: "niveau", question: () => "Et le montage, tu en es où ?", choix: ["Je n'ai jamais monté", "Je monte sur CapCut", "Je suis à l'aise"] },
  { cle: "temps", question: () => "Combien de temps par semaine peux-tu donner à ton contenu ?", choix: ["Moins d'1 heure", "1 à 3 heures", "Plus de 3 heures"] },
];

// ---------- DA (les 6 blocs) ----------

/** Duos de polices proposés pour la vidéo. Bricolage Grotesque d'abord : c'est la police par défaut. */
export const DUOS_VIDEO = [
  { name: "Créative", t: 7, b: 7, vibe: "Bricolage partout, affirmée et lisible" },
  ...DUOS.filter((d) => d.name !== "Indé").map((d) => ({ ...d, b: d.b < 0 ? 7 : d.b })),
];

export const SOUS_TITRES = [
  { k: "mot-cle", label: "Mot clé en grand", aide: "Courts, sans fond, le mot important ressort", style: 0, mots: 3 },
  { k: "phrase", label: "Phrase dans un bloc", aide: "Toute la phrase, sur un fond doux", style: 1, mots: 6 },
  { k: "mot-par-mot", label: "Mot par mot", aide: "Les mots arrivent au rythme de ta voix", style: 2, mots: 4 },
  { k: "aucun", label: "Pas de sous-titres", aide: "Ta vidéo parle d'elle-même", style: 3, mots: 3 },
] as const;

export const RYTHMES = [
  { k: "rapide", label: "Rapide", aide: "Je coupe tous les blancs", blancs: 0.3 },
  { k: "equilibre", label: "Équilibré", aide: "Je garde un rythme naturel", blancs: 0.6 },
  { k: "pose", label: "Posé", aide: "Je garde mes respirations", blancs: 1.2 },
] as const;

export const MUSIQUES = [
  { k: "aucune", label: "Pas de musique", aide: "Juste ta voix" },
  { k: "douce", label: "Douce", aide: "Une nappe discrète en fond" },
  { k: "rythmee", label: "Rythmée", aide: "Elle porte le montage" },
  { k: "energique", label: "Énergique", aide: "Pour réveiller le fil" },
] as const;

export const TONS = ["Chaleureux", "Direct", "Drôle", "Inspirant", "Expert", "Posé", "Énergique"];

/** Quelques animations du catalogue à proposer : deux par famille, pour un choix court. */
export const EFFETS_PROPOSES = ["Sous-titres", "Titres", "Effets caméra", "Preuves et étapes", "Transitions"].flatMap((c) => ANIMS.filter((a) => a.c === c).slice(0, 2));

export type Position = "haut" | "milieu" | "bas";

export interface ChoixDa {
  /** Index d'une palette du catalogue, ou -1 pour ses couleurs à soi. */
  palette: number;
  perso: { signature: string; claire: string; fonce: string };
  couleursTexte: string;
  duo: number;
  policesTexte: string;
  sousTitres: (typeof SOUS_TITRES)[number]["k"];
  position: Position;
  majuscules: boolean;
  sousTitresTexte: string;
  rythme: (typeof RYTHMES)[number]["k"];
  rythmeTexte: string;
  effets: string[];
  effetsTexte: string;
  ton: string[];
  cible: string;
  tutoiement: boolean;
  tonTexte: string;
  musique: (typeof MUSIQUES)[number]["k"];
  volume: number;
  musiqueTexte: string;
}

export const CHOIX_PAR_DEFAUT: ChoixDa = {
  palette: 0,
  perso: { signature: "#9E1B32", claire: "#FFF8F0", fonce: "#1C1B1F" },
  couleursTexte: "",
  duo: 0,
  policesTexte: "",
  sousTitres: "mot-cle",
  position: "bas",
  majuscules: false,
  sousTitresTexte: "",
  rythme: "equilibre",
  rythmeTexte: "",
  effets: [],
  effetsTexte: "",
  ton: [],
  cible: "",
  tutoiement: true,
  tonTexte: "",
  musique: "douce",
  volume: 0.15,
  musiqueTexte: "",
};

export interface Profil {
  objectif: Reponse;
  plateformes: Reponse;
  niveau: Reponse;
  temps: Reponse;
}
export const profilVide = (): Profil => ({ objectif: vide(), plateformes: vide(), niveau: vide(), temps: vide() });

function melange(hex: string, avec: string, part: number): string {
  const a = hexToRgb(hex);
  const b = hexToRgb(avec);
  return rgbToHex(...(a.map((v, i) => Math.round(v * (1 - part) + b[i] * part)) as [number, number, number]));
}

/** Couleurs de la DA : celles d'une palette du catalogue, ou les siennes (la douce est déduite de la signature). */
export function couleurs(c: ChoixDa) {
  const p = c.palette >= 0 ? PAL[c.palette] : undefined;
  if (p) {
    // La 3e couleur d'une palette est celle du texte : claire pour certaines (Bleu océan). La « foncée » de la DA
    // doit rester foncée : on prend alors la plus sombre de la palette.
    const lum = (x: string) => hexToHsl(x)[2];
    const fonce = lum(p.colors[2]) < 0.5 ? p.colors[2] : [p.colors[2], ...p.accents, p.colors[0]].reduce((a, b) => (lum(b) < lum(a) ? b : a));
    return { choix: p.name, signature: p.colors[0], claire: p.colors[1], fonce, douce: p.accents[0] };
  }
  const s = c.perso.signature.toUpperCase();
  return { choix: "perso", signature: s, claire: c.perso.claire.toUpperCase(), fonce: c.perso.fonce.toUpperCase(), douce: melange(s, "#FFFFFF", 0.55) };
}

const police = (i: number) => ({ famille: FONT_CHOICES[i].family, graisse: FONT_CHOICES[i].weight });
const joindre = (r: Reponse) => [...r.choix, r.libre.trim()].filter(Boolean).join(", ");

/** Construit ma-da/da.json à partir des réponses. Le résultat est validé par le contrat (lève une erreur sinon). */
export function construireDa(prenom: string, c: ChoixDa, profil?: Profil, quand = new Date()): Da {
  const duo = DUOS_VIDEO[c.duo] ?? DUOS_VIDEO[0];
  const st = SOUS_TITRES.find((s) => s.k === c.sousTitres) ?? SOUS_TITRES[0];
  const ry = RYTHMES.find((r) => r.k === c.rythme) ?? RYTHMES[1];
  const da = {
    version: 1,
    prenom: prenom.trim(),
    majLe: quand.toISOString(),
    ...(profil
      ? {
          profil: {
            objectif: joindre(profil.objectif),
            plateformes: [...profil.plateformes.choix, ...(profil.plateformes.libre.trim() ? [profil.plateformes.libre.trim()] : [])],
            niveau: joindre(profil.niveau),
            temps: joindre(profil.temps),
            texte: "",
          },
        }
      : {}),
    couleurs: { ...couleurs(c), texte: c.couleursTexte.trim() },
    polices: { choix: duo.name, titre: police(duo.t), corps: { ...police(duo.b), graisse: duo.b === 7 ? 600 : FONT_CHOICES[duo.b].weight }, texte: c.policesTexte.trim() },
    sousTitres: { choix: st.k, position: c.position, motsParLigne: st.mots, majuscules: c.majuscules, texte: c.sousTitresTexte.trim() },
    rythme: { choix: ry.k, blancsMax: ry.blancs, texte: c.rythmeTexte.trim() },
    effets: { choix: c.effets, texte: c.effetsTexte.trim() },
    ton: { choix: c.ton.map((t) => t.toLowerCase()).slice(0, 5), cible: c.cible.trim(), tutoiement: c.tutoiement, texte: c.tonTexte.trim() },
    musique: { choix: c.musique, volume: c.musique === "aucune" ? 0 : c.volume, texte: c.musiqueTexte.trim() },
  };
  return DaSchema.parse(da);
}

/** L'inverse, pour « Modifier ma DA » : retrouve les choix à partir d'une DA enregistrée. */
export function choixDepuisDa(da: Da): ChoixDa {
  const palette = PAL.findIndex((p) => p.name === da.couleurs.choix);
  const duo = DUOS_VIDEO.findIndex((d) => d.name === da.polices.choix);
  return {
    palette,
    // Le sélecteur de couleur du navigateur travaille en minuscules.
    perso: { signature: da.couleurs.signature.toLowerCase(), claire: da.couleurs.claire.toLowerCase(), fonce: da.couleurs.fonce.toLowerCase() },
    couleursTexte: da.couleurs.texte,
    duo: Math.max(0, duo),
    policesTexte: da.polices.texte,
    sousTitres: da.sousTitres.choix,
    position: da.sousTitres.position,
    majuscules: da.sousTitres.majuscules,
    sousTitresTexte: da.sousTitres.texte,
    rythme: da.rythme.choix,
    rythmeTexte: da.rythme.texte,
    effets: da.effets.choix,
    effetsTexte: da.effets.texte,
    ton: da.ton.choix.map((t) => TONS.find((x) => x.toLowerCase() === t) ?? t),
    cible: da.ton.cible,
    tutoiement: da.ton.tutoiement,
    tonTexte: da.ton.texte,
    musique: da.musique.choix,
    volume: da.musique.choix === "aucune" ? CHOIX_PAR_DEFAUT.volume : da.musique.volume,
    musiqueTexte: da.musique.texte,
  };
}

/** Style de sous-titres du rendu vidéo (0 à 3) pour un choix du contrat. */
export const styleSousTitres = (k: Da["sousTitres"]["choix"]) => SOUS_TITRES.find((s) => s.k === k)?.style ?? 0;
