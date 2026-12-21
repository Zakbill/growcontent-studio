// ma-da/DA.md : la même DA que ma-da/da.json, écrite en texte pour que Claude la lise d'un coup d'œil.
// Généré à chaque enregistrement de la DA : ne jamais l'écrire à la main.
import type { Da } from "./schemas.ts";

const SOUS_TITRES: Record<Da["sousTitres"]["choix"], string> = {
  "mot-cle": "courts, sans fond, le mot clé en grand",
  phrase: "la phrase entière dans un bloc",
  "mot-par-mot": "mot par mot, très dynamique",
  aucun: "pas de sous-titres",
};
const RYTHMES: Record<Da["rythme"]["choix"], string> = {
  rapide: "rapide : couper tous les blancs et les hésitations",
  equilibre: "équilibré : couper les blancs trop longs, garder un rythme naturel",
  pose: "posé : garder les respirations, couper seulement les erreurs",
};
const MUSIQUES: Record<Da["musique"]["choix"], string> = {
  aucune: "pas de musique",
  douce: "douce, en fond",
  rythmee: "rythmée",
  energique: "énergique",
};

/** Ajoute la précision libre du créateur, s'il en a écrit une. */
const precision = (texte: string) => (texte.trim() ? [`- Ce que j'ajoute : ${texte.trim()}`] : []);
const police = (p: { famille: string; graisse: number }) => `${p.famille} (graisse ${p.graisse})`;

export function daEnMarkdown(da: Da): string {
  const l: string[] = [];
  const de = (nom: string) => (/^[aeiouyhàâäéèêëîïôöûüœ]/i.test(nom) ? `d'${nom}` : `de ${nom}`);
  l.push(`# Direction artistique${da.prenom ? ` ${de(da.prenom)}` : ""}`, "");
  l.push("Écrit par le studio Growcontent à partir de `da.json` (mise à jour : " + da.majLe + "). Suis cette DA pour chaque montage.", "");

  if (da.profil) {
    const p = da.profil;
    l.push("## Qui je suis", "");
    if (p.objectif) l.push(`- Mon objectif : ${p.objectif}`);
    if (p.plateformes.length) l.push(`- Je publie sur : ${p.plateformes.join(", ")}`);
    if (p.niveau) l.push(`- Mon niveau en montage : ${p.niveau}`);
    if (p.temps) l.push(`- Temps par semaine pour mon contenu : ${p.temps}`);
    l.push(...precision(p.texte), "");
  }

  const c = da.couleurs;
  l.push("## Couleurs", "");
  l.push(`- Palette : ${c.choix}`);
  l.push(`- Signature : ${c.signature}`, `- Foncé : ${c.fonce}`, `- Douce : ${c.douce}`, `- Claire : ${c.claire}`);
  l.push(...precision(c.texte), "");

  const f = da.polices;
  l.push("## Polices", "");
  l.push(`- Style : ${f.choix}`, `- Titres et accroches : ${police(f.titre)}`, `- Sous-titres et légendes : ${police(f.corps)}`);
  if (f.accent) l.push(`- Mots mis en valeur : ${police(f.accent)}`);
  l.push(...precision(f.texte), "");

  const s = da.sousTitres;
  l.push("## Sous-titres", "");
  l.push(`- Style : ${SOUS_TITRES[s.choix]}`);
  if (s.choix !== "aucun") {
    l.push(`- Position : en ${s.position === "milieu" ? "milieu" : s.position} de l'écran`, `- Au plus ${s.motsParLigne} mots par ligne`);
    l.push(`- ${s.majuscules ? "En majuscules" : "En casse normale, pas de majuscules"}`);
  }
  l.push(...precision(s.texte), "");

  const r = da.rythme;
  l.push("## Rythme", "");
  l.push(`- ${RYTHMES[r.choix][0].toUpperCase()}${RYTHMES[r.choix].slice(1)}`);
  l.push(`- Couper les blancs de plus de ${r.blancsMax} s`);
  l.push(...precision(r.texte), "");

  const e = da.effets;
  l.push("## Effets et animations", "");
  l.push(e.choix.length ? `- Animations préférées (identifiants du catalogue) : ${e.choix.join(", ")}` : "- Pas d'animation imposée : choisis avec goût, sans en abuser");
  l.push(...precision(e.texte), "");

  const t = da.ton;
  l.push("## Ton et cible", "");
  if (t.choix.length) l.push(`- Ton : ${t.choix.join(", ")}`);
  if (t.cible) l.push(`- Je parle à : ${t.cible}`);
  l.push(`- ${t.tutoiement ? "Je tutoie mon audience" : "Je vouvoie mon audience"}`);
  l.push(...precision(t.texte), "");

  const m = da.musique;
  l.push("## Musique", "");
  l.push(`- ${MUSIQUES[m.choix][0].toUpperCase()}${MUSIQUES[m.choix].slice(1)}`);
  if (m.choix !== "aucune") l.push(`- Volume sous la voix : ${Math.round(m.volume * 100)} %`);
  l.push(...precision(m.texte));

  return l.join("\n").replace(/\n{3,}/g, "\n\n").trimEnd() + "\n";
}
