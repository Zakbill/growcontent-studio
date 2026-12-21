// Surveillance du dossier Growcontent et flux en direct vers le studio (Server-Sent Events).
// Quand Claude (ou le créateur) modifie un fichier, le studio est prévenu tout de suite et se met à jour seul.
// Les fichiers du contrat sont validés avant d'être annoncés : un fichier invalide ou à moitié écrit n'est jamais poussé.
import fs from "node:fs";
import fsp from "node:fs/promises";
import path from "node:path";
import { sorteDeChemin } from "../../packages/contrat/src/schemas.ts";
import { lireJson } from "../../packages/contrat/src/fichiers.ts";
import { relatif } from "./plateforme.mjs";

/** Dossiers surveillés (les autres sous-dossiers ne concernent pas le studio en direct). */
const SURVEILLES = ["ma-da", "rushs", "videos-montees", "demandes", "reponses", ".growcontent"];
const VIDEO = /\.(mp4|mov|m4v|webm)$/i;
/** Fichiers temporaires d'une écriture en cours (on attend le renommage final). */
const TEMPORAIRE = /(\.tmp|\.part|\.crdownload|~)$|(^|\/)\.[^/]*\.sw.$/i;

/**
 * Événement à annoncer pour un fichier modifié, ou null s'il n'y a rien à dire.
 * - fichier du contrat valide → { type: "da" | "projet" | "demande" | "reponse" | "etat", chemin, donnees }
 * - vidéo dans rushs/ ou videos-montees/ → { type: "video", chemin, modifie }
 * - fichier supprimé → { type: "supprime", chemin }
 */
export async function evenementPour(dossier, rel) {
  if (TEMPORAIRE.test(rel) || rel.startsWith(".growcontent/transcriptions/")) return null;
  const haut = rel.split("/")[0];
  if (!SURVEILLES.includes(haut)) return null;
  const sorte = sorteDeChemin(rel);
  if (sorte === "inconnu") return null; // JSON sans place dans le contrat : jamais annoncé
  const absolu = path.join(dossier, ...rel.split("/"));
  if (!fs.existsSync(absolu)) return { type: "supprime", chemin: rel };
  if (sorte) {
    try {
      return { type: sorte, chemin: rel, donnees: await lireJson(dossier, rel) };
    } catch (e) {
      return { type: "invalide", chemin: rel, erreur: e.message };
    }
  }
  if (VIDEO.test(rel) && (haut === "rushs" || haut === "videos-montees")) {
    const st = await fsp.stat(absolu);
    return { type: "video", chemin: rel, modifie: Math.round(st.mtimeMs) };
  }
  return null;
}

/**
 * Surveille le dossier et appelle `annoncer(evenement)` pour chaque changement utile.
 * Les rafales d'événements sur un même fichier sont regroupées (attente de `delai` ms sans nouveau changement).
 * Renvoie { arreter, connu } : `connu(rel)` note le contenu actuel d'un fichier écrit par le studio lui-même,
 * pour ne pas lui renvoyer sa propre écriture.
 */
export function surveiller(dossier, annoncer, { delai = 120, journal = () => {} } = {}) {
  const attente = new Map();
  const derniers = new Map(); // rel → dernier contenu annoncé ou écrit par le studio
  const traiter = async (rel) => {
    try {
      const ev = await evenementPour(dossier, rel);
      if (!ev) return;
      if (ev.type === "invalide") return journal(`fichier ignoré, ${ev.erreur}`);
      if ("donnees" in ev) {
        const texte = JSON.stringify(ev.donnees);
        if (derniers.get(rel) === texte) return; // rien de neuf (ou c'est notre propre écriture)
        derniers.set(rel, texte);
      }
      annoncer(ev);
    } catch (e) {
      journal(`surveillance : ${e.message}`);
    }
  };
  const observateur = fs.watch(dossier, { recursive: true }, (_type, nom) => {
    if (!nom) return;
    const rel = relatif(dossier, path.join(dossier, nom.toString()));
    clearTimeout(attente.get(rel));
    attente.set(rel, setTimeout(() => (attente.delete(rel), traiter(rel)), delai));
  });
  observateur.on("error", (e) => journal(`surveillance : ${e.message}`));
  return {
    arreter() {
      observateur.close();
      for (const t of attente.values()) clearTimeout(t);
    },
    async connu(rel) {
      try {
        derniers.set(rel, JSON.stringify(await lireJson(dossier, rel)));
      } catch {}
    },
  };
}

/** Flux d'événements vers les studios ouverts : GET /api/evenements (text/event-stream). */
export function creerFlux() {
  const clients = new Set();
  const ping = setInterval(() => {
    for (const res of clients) res.write(": ping\n\n");
  }, 25_000);
  ping.unref();
  return {
    gerer(req, res) {
      res.writeHead(200, { "content-type": "text/event-stream; charset=utf-8", "cache-control": "no-cache", connection: "keep-alive" });
      res.write("retry: 2000\n\n");
      clients.add(res);
      req.on("close", () => clients.delete(res));
    },
    envoyer(ev) {
      const message = `event: changement\ndata: ${JSON.stringify(ev)}\n\n`;
      for (const res of clients) res.write(message);
    },
    get nombre() {
      return clients.size;
    },
  };
}
