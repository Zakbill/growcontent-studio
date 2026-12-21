// Les coupes d'un montage face caméra, à partir de la transcription mot à mot :
// hésitations (« euh »), répétitions, faux départs. Les silences, eux, sont coupés au rendu selon le rythme de la DA
// (blancsMax du projet), avec quelques images d'air autour des mots gardés.
// Rien n'est supprimé : les mots coupés sont marqués « coupe », le créateur peut les rétablir dans le studio.

export interface MotBrut {
  texte: string;
  t0: number;
  t1: number;
}
export interface MotCoupe extends MotBrut {
  coupe?: boolean;
  fort?: boolean;
  surligne?: boolean;
}

/** Images d'air gardées avant et après la parole (3 images à 30 i/s, dans la fourchette de 2 à 4). */
export const AIR = 3 / 30;

/** Mots d'hésitation coupés d'office (comparés sans accents, sans ponctuation, en minuscules). */
const HESITATIONS = new Set(["euh", "heu", "euuh", "euhh", "hum", "hmm", "hmmm", "mmh", "mh", "bah", "beh", "ben", "eh", "ah", "oh", "hein"]);
/** Mots trop courants pour être mis en avant. */
const VIDES = new Set(
  "le la les un une des de du d l à a au aux et ou mais donc or ni car je tu il elle on nous vous ils elles me te se ce ça ca cet cette ces mon ton son ma ta sa mes tes ses notre votre leur leurs qui que quoi dont où ou y en ne pas plus très tres trop bien aussi alors comme pour par sur sous dans avec sans est es suis sont ai as avons avez ont fait faire être etre avoir c j m n s t qu".split(" "),
);

/** « Euh, » → « euh » ; « Déjà ! » → « deja ». */
export function normaliser(texte: string): string {
  return texte
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9'-]+/g, "")
    .replace(/^[-']+|[-']+$/g, "");
}

export const estHesitation = (texte: string) => HESITATIONS.has(normaliser(texte));

/** Le mot `a` est-il le début coupé de `b` (« pa- » → « partir ») ? */
const debutDe = (a: string, b: string) => a.length > 0 && a.length < b.length && b.startsWith(a);

/**
 * Marque les mots à couper :
 * - les hésitations (« euh », « hum »…) ;
 * - les répétitions et faux départs : un morceau de 1 à 4 mots aussitôt redit, le dernier mot pouvant être
 *   inachevé (« je vais pa… je vais partir », « on on part ») : on garde la version finale, on coupe la première.
 */
export function couperHesitations(mots: MotBrut[]): MotCoupe[] {
  const out: MotCoupe[] = mots.map((m) => ({ ...m }));
  out.forEach((m) => {
    if (estHesitation(m.texte)) m.coupe = true;
  });
  // On compare les mots gardés seulement : « je euh je vais » est une répétition de « je ».
  const garde = () => out.map((m, i) => ({ m, i })).filter((x) => !x.m.coupe);
  let change = true;
  while (change) {
    change = false;
    const g = garde();
    const n = g.map((x) => normaliser(x.m.texte));
    for (let i = 0; i < g.length && !change; i++) {
      for (let len = Math.min(4, Math.floor((g.length - i) / 2)); len >= 1; len--) {
        const a = n.slice(i, i + len);
        const b = n.slice(i + len, i + 2 * len);
        const pareil = a.every((w, k) => w === b[k] || (k === len - 1 && debutDe(w, b[k])));
        // Une répétition se dit d'un trait : pas plus de 1,5 s entre la fin du morceau et sa reprise.
        const proche = g[i + len].m.t0 - g[i + len - 1].m.t1 <= 1.5;
        if (pareil && proche && a.some((w) => w.length > 0)) {
          for (let k = 0; k < len; k++) out[g[i + k].i].coupe = true;
          change = true;
          break;
        }
      }
    }
  }
  return out;
}

/**
 * Mots mis en avant selon le style de sous-titres de la DA :
 * - « mot clé en grand » : le mot le plus long et le plus parlant de chaque phrase ;
 * - les autres styles : rien d'automatique (le créateur ou Claude choisissent).
 */
export function marquerMotsForts(mots: MotCoupe[], style: "mot-cle" | "phrase" | "mot-par-mot" | "aucun"): MotCoupe[] {
  if (style !== "mot-cle") return mots;
  const out = mots.map((m) => ({ ...m }));
  let debut = 0;
  const finir = (fin: number) => {
    let meilleur = -1;
    for (let i = debut; i <= fin; i++) {
      const w = normaliser(out[i].texte);
      if (out[i].coupe || VIDES.has(w) || w.length < 5) continue;
      if (meilleur < 0 || w.length > normaliser(out[meilleur].texte).length) meilleur = i;
    }
    if (meilleur >= 0) out[meilleur].fort = true;
    debut = fin + 1;
  };
  out.forEach((m, i) => {
    const suivant = out[i + 1];
    if (!suivant || /[.!?…]$/.test(m.texte) || suivant.t0 - m.t1 > 0.7) finir(i);
  });
  return out;
}
