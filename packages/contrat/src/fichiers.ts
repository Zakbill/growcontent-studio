// Lecture et écriture validées des fichiers du contrat, dans le dossier Growcontent (Node uniquement).
// Toute écriture passe par le schéma du fichier : un contenu invalide n'est jamais écrit.
import fs from "node:fs";
import fsp from "node:fs/promises";
import path from "node:path";
import {
  SCHEMAS,
  STATUTS,
  expliquer,
  horodatage,
  sorteDeChemin,
  type Da,
  type Demande,
  type Etat,
  type EtatClaude,
  type Projet,
  type Reponse,
  type Statut,
} from "./schemas.ts";
import { daEnMarkdown } from "./markdown.ts";

/** Fichier refusé par le contrat (contenu invalide, chemin interdit, statut qui recule…). */
export class ErreurContrat extends Error {
  code = 422;
  constructor(message: string) {
    super(message);
    this.name = "ErreurContrat";
  }
}

/** Chemin absolu d'un fichier du dossier, sans jamais pouvoir en sortir (« ../ »). */
export function cheminDans(dossier: string, rel: string): string {
  const base = path.resolve(dossier);
  const p = path.resolve(base, rel.replace(/^\/+/, ""));
  if (p !== base && !p.startsWith(base + path.sep)) throw Object.assign(new ErreurContrat("chemin refusé"), { code: 403 });
  return p;
}

/**
 * Valide un contenu pour un chemin du dossier. Renvoie le contenu validé (valeurs par défaut comprises),
 * ou le contenu tel quel si le chemin n'est pas un fichier du contrat. Lève ErreurContrat sinon.
 */
export function valider(chemin: string, donnees: unknown): unknown {
  const rel = chemin.replace(/\\/g, "/").replace(/^\/+/, "");
  const sorte = sorteDeChemin(rel);
  if (sorte === null) return donnees;
  if (sorte === "inconnu") throw new ErreurContrat(`${rel} : ce fichier n'a pas sa place dans le contrat (voir docs/contrat.md)`);
  const r = SCHEMAS[sorte].safeParse(donnees);
  if (!r.success) throw new ErreurContrat(`${rel} invalide : ${expliquer(r.error)}`);
  if (sorte === "projet" && (r.data as Projet).id !== rel.split("/")[1]) throw new ErreurContrat(`${rel} invalide : id doit être le nom du dossier`);
  if ((sorte === "demande" || sorte === "reponse") && (r.data as Demande).id !== path.basename(rel, ".json"))
    throw new ErreurContrat(`${rel} invalide : id doit être le nom du fichier`);
  return r.data;
}

async function ecrireAtomique(f: string, texte: string) {
  await fsp.mkdir(path.dirname(f), { recursive: true });
  const tmp = `${f}.${process.pid}.tmp`;
  await fsp.writeFile(tmp, texte);
  await fsp.rename(tmp, f);
}

/** Écrit un fichier JSON du dossier après validation. */
export async function ecrireJson(dossier: string, rel: string, donnees: unknown): Promise<unknown> {
  const ok = valider(rel, donnees);
  await ecrireAtomique(cheminDans(dossier, rel), JSON.stringify(ok, null, 2) + "\n");
  return ok;
}

/** Lit un fichier JSON du dossier et le valide. Renvoie null s'il n'existe pas. */
export async function lireJson(dossier: string, rel: string): Promise<unknown | null> {
  const f = cheminDans(dossier, rel);
  let texte: string;
  try {
    texte = await fsp.readFile(f, "utf8");
  } catch {
    return null;
  }
  let brut: unknown;
  try {
    brut = JSON.parse(texte);
  } catch {
    throw new ErreurContrat(`${rel} n'est pas un JSON valide`);
  }
  return valider(rel, brut);
}

const lire = <T>(dossier: string, rel: string) => lireJson(dossier, rel) as Promise<T | null>;

// ---------- DA ----------
export const CHEMIN_DA = "ma-da/da.json";
export const lireDa = (dossier: string) => lire<Da>(dossier, CHEMIN_DA);
export const CHEMIN_DA_TEXTE = "ma-da/DA.md";
/** Écrit ma-da/da.json (validé) puis ma-da/DA.md, la même DA en texte pour Claude. Les deux restent toujours d'accord. */
export async function ecrireDa(dossier: string, da: unknown): Promise<Da> {
  const ok = (await ecrireJson(dossier, CHEMIN_DA, da)) as Da;
  const f = cheminDans(dossier, CHEMIN_DA_TEXTE);
  await fsp.writeFile(`${f}.tmp`, daEnMarkdown(ok));
  await fsp.rename(`${f}.tmp`, f);
  return ok;
}

// ---------- Projets ----------
export const cheminProjet = (nom: string) => `videos-montees/${nom}/projet.json`;
export const lireProjet = (dossier: string, nom: string) => lire<Projet>(dossier, cheminProjet(nom));
export const ecrireProjet = (dossier: string, projet: unknown) => {
  const id = (projet as { id?: unknown })?.id;
  if (typeof id !== "string") throw new ErreurContrat("projet invalide : id manquant");
  return ecrireJson(dossier, cheminProjet(id), projet) as Promise<Projet>;
};
/** Projets valides de videos-montees/, du plus récent au plus ancien. Les dossiers invalides sont ignorés. */
export async function listerProjets(dossier: string): Promise<{ projet: Projet; modifie: number }[]> {
  const base = cheminDans(dossier, "videos-montees");
  if (!fs.existsSync(base)) return [];
  const out: { projet: Projet; modifie: number }[] = [];
  for (const d of await fsp.readdir(base, { withFileTypes: true })) {
    if (!d.isDirectory()) continue;
    try {
      const projet = await lireProjet(dossier, d.name);
      if (projet) out.push({ projet, modifie: fs.statSync(path.join(base, d.name, "projet.json")).mtimeMs });
    } catch {}
  }
  return out.sort((a, b) => b.modifie - a.modifie);
}

// ---------- Demandes et réponses ----------
export const cheminDemande = (id: string) => `demandes/${id}.json`;
export const cheminReponse = (id: string) => `reponses/${id}.json`;
export const lireDemande = (dossier: string, id: string) => lire<Demande>(dossier, cheminDemande(id));
export const lireReponse = (dossier: string, id: string) => lire<Reponse>(dossier, cheminReponse(id));

/** Crée une demande (identifiant et date posés ici) et l'écrit dans demandes/. */
export async function nouvelleDemande(dossier: string, d: Pick<Demande, "type" | "message"> & Partial<Pick<Demande, "projet" | "fichiers">>, quand = new Date()): Promise<Demande> {
  let id = horodatage(quand);
  // Deux demandes dans la même milliseconde : on décale la seconde.
  while (fs.existsSync(cheminDans(dossier, cheminDemande(id)))) id = horodatage((quand = new Date(quand.getTime() + 1)));
  return ecrireJson(dossier, cheminDemande(id), { version: 1, id, creee: quand.toISOString(), ...d }) as Promise<Demande>;
}

/** Écrit la réponse à une demande. Refuse une réponse sans demande, ou un statut qui recule. */
export async function ecrireReponse(dossier: string, reponse: unknown): Promise<Reponse> {
  const id = (reponse as { id?: unknown })?.id;
  if (typeof id !== "string") throw new ErreurContrat("réponse invalide : id manquant");
  const ok = valider(cheminReponse(id), reponse) as Reponse;
  if (!(await lireDemande(dossier, id))) throw new ErreurContrat(`réponse ${id} : aucune demande ${cheminDemande(id)}`);
  const avant = await lireReponse(dossier, id);
  if (avant && STATUTS.indexOf(ok.statut) < STATUTS.indexOf(avant.statut))
    throw new ErreurContrat(`réponse ${id} : le statut ne peut pas revenir de « ${avant.statut} » à « ${ok.statut} »`);
  return ecrireJson(dossier, cheminReponse(id), ok) as Promise<Reponse>;
}

export interface Suivi {
  demande: Demande;
  reponse: Reponse | null;
  /** « en-attente » tant que Claude n'a pas encore répondu. */
  statut: Statut | "en-attente";
}
/** Une demande et sa réponse, s'il y en a une. */
export async function suivreDemande(dossier: string, id: string): Promise<Suivi | null> {
  const demande = await lireDemande(dossier, id);
  if (!demande) return null;
  const reponse = await lireReponse(dossier, id);
  return { demande, reponse, statut: reponse?.statut ?? "en-attente" };
}
/** Toutes les demandes valides, de la plus récente à la plus ancienne. */
export async function listerDemandes(dossier: string): Promise<Suivi[]> {
  const base = cheminDans(dossier, "demandes");
  if (!fs.existsSync(base)) return [];
  const ids = (await fsp.readdir(base)).filter((f) => f.endsWith(".json")).map((f) => f.slice(0, -5)).sort().reverse();
  const out: Suivi[] = [];
  for (const id of ids) {
    try {
      const s = await suivreDemande(dossier, id);
      if (s) out.push(s);
    } catch {}
  }
  return out;
}

// ---------- État (battement) ----------
export const CHEMIN_ETAT = ".growcontent/etat.json";
export const lireEtat = (dossier: string) => lire<Etat>(dossier, CHEMIN_ETAT);
export const ecrireBattement = (dossier: string, studio: Etat["studio"], quand = new Date()) =>
  ecrireJson(dossier, CHEMIN_ETAT, { version: 1, battement: quand.toISOString(), studio }) as Promise<Etat>;

// ---------- Battement de Claude ----------

export const CHEMIN_CLAUDE = ".growcontent/claude.json";
export const lireEtatClaude = (dossier: string) => lire<EtatClaude>(dossier, CHEMIN_CLAUDE);
export const ecrireBattementClaude = (dossier: string, travail = "", quand = new Date()) =>
  ecrireJson(dossier, CHEMIN_CLAUDE, { version: 1, battement: quand.toISOString(), travail }) as Promise<EtatClaude>;
