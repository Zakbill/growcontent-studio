// Le projet de montage : un simple objet de données, sauvegardé dans le dossier de la créatrice.
// La vidéo n'est jamais modifiée : on décrit ce qu'il faut garder, mettre en valeur et ajouter.

export interface Mot {
  t0: number; // début, en secondes (vidéo d'origine)
  t1: number; // fin
  texte: string;
  fort?: boolean; // affiché en grand sous la ligne
  surligne?: boolean;
  coupe?: boolean; // passage retiré du montage
  finLigne?: boolean; // retour à la ligne forcé après ce mot
}
export interface AnimPose {
  id: string;
  anim: string; // id du catalogue (« a-… »)
  t0: number; // en secondes, vidéo d'origine
  duree: number;
  texte?: string;
}
export interface SonPose {
  id: string;
  son: string; // id de la bibliothèque de sons
  t: number;
}
export interface Projet {
  version: 1;
  id: string;
  nom: string;
  video: { fichier: string; duree: number; largeur?: number; hauteur?: number };
  mots: Mot[];
  animations: AnimPose[];
  sons: SonPose[];
  sousTitres: { style: number; actifs: boolean };
  /** Retire automatiquement les blancs de plus de ce nombre de secondes (0 = jamais). */
  blancsMax: number;
}

export const FPS = 30;
export const uid = () => Math.random().toString(36).slice(2, 9);

export interface Segment {
  o0: number; // début dans la vidéo d'origine
  o1: number;
  m0: number; // début dans la vidéo montée
}
/** Passages gardés : tout sauf les mots coupés et les blancs trop longs. */
export function segments(p: Projet): Segment[] {
  const retirer: [number, number][] = [];
  const mots = p.mots;
  for (const m of mots) if (m.coupe) retirer.push([m.t0, m.t1]);
  if (p.blancsMax > 0) {
    const marge = 0.12;
    let prec = 0;
    for (const m of mots) {
      if (m.t0 - prec > p.blancsMax) retirer.push([prec + marge, m.t0 - marge]);
      prec = m.t1;
    }
    if (p.video.duree - prec > p.blancsMax) retirer.push([prec + marge, p.video.duree]);
  }
  retirer.sort((a, b) => a[0] - b[0]);
  const out: Segment[] = [];
  let pos = 0;
  let m0 = 0;
  for (const [a, b] of retirer) {
    if (a > pos + 0.02) {
      out.push({ o0: pos, o1: a, m0 });
      m0 += a - pos;
    }
    pos = Math.max(pos, b);
  }
  if (p.video.duree > pos + 0.02) out.push({ o0: pos, o1: p.video.duree, m0 });
  return out;
}
export const dureeMontee = (segs: Segment[]) => (segs.length ? segs[segs.length - 1].m0 + segs[segs.length - 1].o1 - segs[segs.length - 1].o0 : 0);

/** Temps de la vidéo montée → temps d'origine. */
export function versOrigine(segs: Segment[], m: number): number {
  for (const s of segs) if (m < s.m0 + (s.o1 - s.o0)) return s.o0 + Math.max(0, m - s.m0);
  const d = segs[segs.length - 1];
  return d ? d.o1 : 0;
}
/** Temps d'origine → temps de la vidéo montée (null si le passage est coupé). */
export function versMontee(segs: Segment[], o: number): number | null {
  for (const s of segs) if (o >= s.o0 && o < s.o1) return s.m0 + (o - s.o0);
  return null;
}

export interface Ligne {
  debut: number; // index du premier mot
  fin: number; // index du dernier mot (inclus)
  t0: number;
  t1: number;
}
/** Découpe le script en lignes : retour forcé, pause de plus de 0,7 s, ou 5 mots au plus. */
export function lignes(p: Projet): Ligne[] {
  const out: Ligne[] = [];
  let debut = 0;
  p.mots.forEach((m, i) => {
    const suivant = p.mots[i + 1];
    const pause = suivant ? suivant.t0 - m.t1 > 0.7 : true;
    const ponct = /[.!?…]$/.test(m.texte);
    if (m.finLigne || pause || ponct || i - debut >= 4 || !suivant) {
      out.push({ debut, fin: i, t0: p.mots[debut].t0, t1: m.t1 });
      debut = i + 1;
    }
  });
  return out;
}

/** 38.94 → « 0:38,9 » */
export function tc(s: number): string {
  const v = Math.max(0, s);
  const m = Math.floor(v / 60);
  const r = v - m * 60;
  return `${m}:${r.toFixed(1).padStart(4, "0").replace(".", ",")}`;
}

/** Transcription au format Whisper / Claude : { mots: [{ t0, t1, texte }] } ou segments avec words. */
export function lireTranscription(json: unknown): Mot[] {
  const j = json as Record<string, unknown>;
  const brut: unknown[] = Array.isArray(j?.mots)
    ? (j.mots as unknown[])
    : Array.isArray(j?.words)
      ? (j.words as unknown[])
      : Array.isArray(j?.segments)
        ? (j.segments as { words?: unknown[] }[]).flatMap((s) => s.words ?? [])
        : Array.isArray(j?.transcription)
          ? (j.transcription as { text: string; offsets: { from: number; to: number } }[]).map((t) => ({ t0: t.offsets.from / 1000, t1: t.offsets.to / 1000, texte: t.text }))
          : [];
  return brut
    .map((w) => {
      const o = w as Record<string, number | string>;
      return {
        t0: Number(o.t0 ?? o.start ?? o.from ?? 0),
        t1: Number(o.t1 ?? o.end ?? o.to ?? 0),
        texte: String(o.texte ?? o.word ?? o.text ?? "").trim(),
      };
    })
    .filter((m) => m.texte && m.t1 >= m.t0);
}

export function nouveauProjet(fichier: string, duree: number): Projet {
  return {
    version: 1,
    id: uid(),
    nom: fichier.replace(/\.[^.]+$/, ""),
    video: { fichier, duree },
    mots: [],
    animations: [],
    sons: [],
    sousTitres: { style: 0, actifs: true },
    blancsMax: 0.6,
  };
}

// Bafouillages : hésitations (« euh », « hum »), mots commencés puis abandonnés (« pro- ») et reprises
// (« je vais je vais » → on garde la 2e). Ils sont seulement marqués « coupés » : un clic sur le mot les remet.
const HESITATION = /^(e+u+h*|h+e+u+h*|h+u+m+|h+m+|m+h+|m{2,}|u+h+|u+m+|e+r+m+)$/;
/** Mots qu'on répète souvent exprès (« nous nous sommes », « très très », « non non »). */
const REPETITION_VOULUE = new Set(["nous", "vous", "très", "non", "oui", "si", "bon", "tout", "plus", "beaucoup", "vraiment"]);
const normal = (t: string) => t.toLowerCase().replace(/[^\p{L}\p{N}']/gu, "");

/** Index des mots à couper parce que ce sont des bafouillages. */
export function bafouillages(mots: Mot[]): number[] {
  const coupes = new Set<number>();
  const reste: number[] = [];
  mots.forEach((m, i) => {
    const n = normal(m.texte);
    if (!n || HESITATION.test(n) || /[-‐–—]$/.test(m.texte.trim())) coupes.add(i);
    else reste.push(i);
  });
  // Reprises : un groupe de 1 à 4 mots dit deux fois de suite, sans fin de phrase entre les deux.
  for (let k = 0; k < reste.length; k++) {
    for (let n = 4; n >= 1; n--) {
      if (k + 2 * n > reste.length) continue;
      const a = reste.slice(k, k + n);
      const b = reste.slice(k + n, k + 2 * n);
      if (!a.every((ia, j) => normal(mots[ia].texte) === normal(mots[b[j]].texte))) continue;
      if (/[.!?…]$/.test(mots[a[n - 1]].texte)) continue;
      if (n === 1 && REPETITION_VOULUE.has(normal(mots[a[0]].texte))) continue;
      if (mots[b[0]].t0 - mots[a[n - 1]].t1 > 1.5) continue; // trop loin : sans doute voulu
      a.forEach((ia) => coupes.add(ia));
      k += n - 1;
      break;
    }
  }
  return [...coupes].filter((i) => !mots[i].coupe).sort((x, y) => x - y);
}

/** Marque les bafouillages comme coupés. Renvoie les nouveaux mots et le nombre de mots coupés. */
export function couperBafouillages(mots: Mot[]): { mots: Mot[]; nombre: number } {
  const idx = new Set(bafouillages(mots));
  return { mots: mots.map((m, i) => (idx.has(i) ? { ...m, coupe: true } : m)), nombre: idx.size };
}
