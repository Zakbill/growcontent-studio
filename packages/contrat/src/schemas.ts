// Contrat de fichiers du dossier Growcontent : la forme exacte de chaque fichier que le studio et Claude
// s'échangent. Un fichier qui ne respecte pas ces schémas est refusé (par le serveur du studio comme par Claude).
// Ce module ne dépend que de zod : il tourne dans le navigateur comme dans Node.
import { z } from "zod";

const hex = z.string().regex(/^#[0-9a-fA-F]{6}$/, "couleur attendue au format #RRGGBB");
const dateIso = z.iso.datetime({ message: "date attendue au format ISO 8601 (ex. 2026-12-21T18:44:49.000Z)" });
/** Texte libre : ce que le créateur précise avec ses mots, à côté de son choix. */
const texteLibre = z.string().max(2000).default("");

/** Polices interdites partout (charte Growcontent). */
export const POLICES_INTERDITES = ["Instrument Sans", "DM Sans"] as const;
const police = z
  .object({
    famille: z.string().min(1).max(80),
    graisse: z.number().int().min(100).max(900),
  })
  .refine((p) => !POLICES_INTERDITES.some((x) => x.toLowerCase() === p.famille.trim().toLowerCase()), {
    message: `police interdite (${POLICES_INTERDITES.join(", ")})`,
    path: ["famille"],
  });

// ---------- ma-da/da.json ----------

export const DaSchema = z.object({
  version: z.literal(1),
  prenom: z.string().max(80).default(""),
  majLe: dateIso,
  /** Ce que le créateur a dit de lui pendant l'accueil avec Cerise (facultatif). */
  profil: z
    .object({
      objectif: z.string().max(200),
      plateformes: z.array(z.string().min(1).max(60)).max(8),
      niveau: z.string().max(200),
      temps: z.string().max(200),
      texte: texteLibre,
    })
    .optional(),
  couleurs: z.object({
    /** Nom de la palette du catalogue (ex. « Cerise »), ou « perso ». */
    choix: z.string().min(1),
    signature: hex,
    fonce: hex,
    douce: hex,
    claire: hex,
    texte: texteLibre,
  }),
  polices: z.object({
    /** Nom du duo choisi (ex. « Indé »), ou « perso ». */
    choix: z.string().min(1),
    /** Police des titres et accroches. */
    titre: police,
    /** Police des sous-titres et légendes. */
    corps: police,
    /** Police des mots mis en valeur (italique, accent), facultative. */
    accent: police.optional(),
    texte: texteLibre,
  }),
  sousTitres: z.object({
    choix: z.enum(["mot-cle", "phrase", "mot-par-mot", "aucun"]),
    position: z.enum(["haut", "milieu", "bas"]),
    motsParLigne: z.number().int().min(1).max(8),
    majuscules: z.boolean(),
    texte: texteLibre,
  }),
  rythme: z.object({
    choix: z.enum(["rapide", "equilibre", "pose"]),
    /** Blancs plus longs que ce nombre de secondes coupés automatiquement (0 = jamais). */
    blancsMax: z.number().min(0).max(5),
    texte: texteLibre,
  }),
  effets: z.object({
    /** Identifiants d'animations du catalogue (« a-… »), du plus au moins utilisé. */
    choix: z.array(z.string().regex(/^a-[a-z0-9-]+$/)).max(20),
    texte: texteLibre,
  }),
  ton: z.object({
    /** Quelques adjectifs (ex. « chaleureux », « direct »). */
    choix: z.array(z.string().min(1).max(40)).max(5),
    cible: z.string().max(300),
    tutoiement: z.boolean(),
    texte: texteLibre,
  }),
  musique: z.object({
    choix: z.enum(["aucune", "douce", "rythmee", "energique"]),
    /** Volume de la musique sous la voix, de 0 à 1. */
    volume: z.number().min(0).max(1),
    texte: texteLibre,
  }),
});
export type Da = z.infer<typeof DaSchema>;

// ---------- videos-montees/<nom>/projet.json ----------

export const MotSchema = z.object({
  t0: z.number().min(0),
  t1: z.number().min(0),
  texte: z.string(),
  fort: z.boolean().optional(),
  surligne: z.boolean().optional(),
  coupe: z.boolean().optional(),
  finLigne: z.boolean().optional(),
});
export const AnimPoseSchema = z.object({
  id: z.string().min(1),
  anim: z.string().regex(/^a-[a-z0-9-]+$/),
  t0: z.number().min(0),
  duree: z.number().positive(),
  texte: z.string().optional(),
});
export const SonPoseSchema = z.object({
  id: z.string().min(1),
  son: z.string().min(1),
  t: z.number().min(0),
});
/** Nom d'un projet = nom de son dossier dans videos-montees/. */
export const NOM_PROJET = /^[a-z0-9][a-z0-9-]{0,39}$/i;
export const ProjetSchema = z.object({
  version: z.literal(1),
  id: z.string().regex(NOM_PROJET, "identifiant : lettres, chiffres et tirets, 40 caractères au plus"),
  nom: z.string().min(1).max(120),
  video: z.object({
    /** Nom du rush dans rushs/. */
    fichier: z.string().min(1),
    duree: z.number().positive(),
    largeur: z.number().int().positive().optional(),
    hauteur: z.number().int().positive().optional(),
  }),
  mots: z.array(MotSchema),
  animations: z.array(AnimPoseSchema),
  sons: z.array(SonPoseSchema),
  sousTitres: z.object({ style: z.number().int().min(0), actifs: z.boolean() }),
  /** Retire automatiquement les blancs de plus de ce nombre de secondes (0 = jamais). */
  blancsMax: z.number().min(0),
});
export type Mot = z.infer<typeof MotSchema>;
export type AnimPose = z.infer<typeof AnimPoseSchema>;
export type SonPose = z.infer<typeof SonPoseSchema>;
export type Projet = z.infer<typeof ProjetSchema>;

// ---------- demandes/<horodatage>.json et reponses/<horodatage>.json ----------

/** Horodatage qui sert de nom de fichier et d'identifiant : 20261221-184449-123 (heure UTC). */
export const HORODATAGE = /^\d{8}-\d{6}-\d{3}$/;
export function horodatage(d: Date = new Date()): string {
  const p = (n: number, l = 2) => String(n).padStart(l, "0");
  return `${d.getUTCFullYear()}${p(d.getUTCMonth() + 1)}${p(d.getUTCDate())}-${p(d.getUTCHours())}${p(d.getUTCMinutes())}${p(d.getUTCSeconds())}-${p(d.getUTCMilliseconds(), 3)}`;
}

export const TYPES_DEMANDE = ["monter", "retoucher", "rendre", "carrousel", "da", "autre"] as const;
export const DemandeSchema = z.object({
  version: z.literal(1),
  id: z.string().regex(HORODATAGE),
  creee: dateIso,
  type: z.enum(TYPES_DEMANDE),
  /** Projet concerné (nom du dossier dans videos-montees/), s'il y en a un. */
  projet: z.string().regex(NOM_PROJET).optional(),
  /** Ce que le créateur demande, avec ses mots. */
  message: z.string().min(1).max(5000),
  /** Fichiers utiles, en chemins relatifs au dossier Growcontent (ex. « rushs/reel-1.mp4 »). */
  fichiers: z.array(z.string().min(1)).max(50).default([]),
});
export type Demande = z.infer<typeof DemandeSchema>;

/** Statuts d'une demande, dans l'ordre : on ne revient jamais en arrière. */
export const STATUTS = ["recu", "en-cours", "termine"] as const;
export type Statut = (typeof STATUTS)[number];
export const ReponseSchema = z.object({
  version: z.literal(1),
  /** Même identifiant que la demande : reponses/<id>.json répond à demandes/<id>.json. */
  id: z.string().regex(HORODATAGE),
  statut: z.enum(STATUTS),
  majLe: dateIso,
  /** Avancement, de 0 à 100. */
  progression: z.number().int().min(0).max(100).default(0),
  /** Ce que Claude dit au créateur (tutoiement). */
  message: z.string().max(5000).default(""),
  /** Fichiers produits, en chemins relatifs au dossier Growcontent. */
  resultats: z.array(z.string().min(1)).max(50).default([]),
  /** Rempli seulement si quelque chose a échoué. */
  erreur: z.string().max(2000).optional(),
});
export type Reponse = z.infer<typeof ReponseSchema>;

// ---------- .growcontent/etat.json ----------

/** Le studio réécrit ce fichier toutes les 10 secondes tant qu'il est ouvert. */
export const BATTEMENT_MS = 10_000;
/** Au-delà de ce délai sans battement, le studio est considéré comme fermé. */
export const STUDIO_FERME_APRES_MS = 30_000;
export const EtatSchema = z.object({
  version: z.literal(1),
  battement: dateIso,
  studio: z.object({
    version: z.string().min(1),
    port: z.number().int().min(1).max(65535),
    pid: z.number().int().positive(),
  }),
});
export type Etat = z.infer<typeof EtatSchema>;

/** Le studio est-il ouvert, d'après son dernier battement ? */
export function studioOuvert(etat: Etat, maintenant: Date = new Date()): boolean {
  return maintenant.getTime() - new Date(etat.battement).getTime() <= STUDIO_FERME_APRES_MS;
}

// ---------- Quel schéma pour quel chemin ----------

// ---------- .growcontent/claude.json ----------

/** Battement de Claude, écrit par la commande /growcontent toutes les 10 s pendant qu'elle surveille le dossier. */
export const EtatClaudeSchema = z.object({
  version: z.literal(1),
  battement: dateIso,
  /** Ce que Claude fait en ce moment (« Je monte lisbonne.mp4 »), vide s'il attend. */
  travail: z.string().max(300).default(""),
});
export type EtatClaude = z.infer<typeof EtatClaudeSchema>;
/** Claude surveille le dossier si son battement date de moins de 30 s. */
export const claudeEcoute = (e: EtatClaude, maintenant: Date = new Date()) => maintenant.getTime() - new Date(e.battement).getTime() <= STUDIO_FERME_APRES_MS;

export type Sorte = "da" | "projet" | "demande" | "reponse" | "etat" | "claude";
export const SCHEMAS = { da: DaSchema, projet: ProjetSchema, demande: DemandeSchema, reponse: ReponseSchema, etat: EtatSchema, claude: EtatClaudeSchema } as const;

/**
 * Sorte de fichier du contrat pour un chemin relatif au dossier Growcontent, ou null si le chemin n'est pas
 * un fichier du contrat. Renvoie « inconnu » pour un JSON rangé dans un dossier du contrat sans y avoir sa place :
 * il doit être refusé.
 */
export function sorteDeChemin(rel: string): Sorte | "inconnu" | null {
  const c = rel.replace(/\\/g, "/").replace(/^\/+/, "");
  if (c === "ma-da/da.json") return "da";
  if (c === ".growcontent/etat.json") return "etat";
  if (c === ".growcontent/claude.json") return "claude";
  let m = c.match(/^videos-montees\/([^/]+)\/projet\.json$/);
  if (m) return NOM_PROJET.test(m[1]) ? "projet" : "inconnu";
  m = c.match(/^(demandes|reponses)\/([^/]+)\.json$/);
  if (m) return HORODATAGE.test(m[2]) ? (m[1] === "demandes" ? "demande" : "reponse") : "inconnu";
  if (/^(ma-da|demandes|reponses)\/.*\.json$/.test(c)) return "inconnu";
  return null;
}

/** Message lisible pour une erreur de validation : « couleurs.signature : couleur attendue… ». */
export function expliquer(e: z.ZodError): string {
  return e.issues.map((i) => `${i.path.join(".") || "(fichier)"} : ${i.message}`).join(" ; ");
}
