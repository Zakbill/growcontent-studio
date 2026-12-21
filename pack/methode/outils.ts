// Outils partagés par la méthode de montage : dossier Growcontent, ffmpeg, exécution de commandes.
// Tout passe par path et os : les scripts marchent sur Mac et sur Windows.
import { spawn } from "node:child_process";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";

/** Dossier Growcontent : variable DOSSIER, sinon « Growcontent » dans le dossier personnel. */
export const DOSSIER = path.resolve(process.env.DOSSIER || path.join(os.homedir(), "Growcontent"));

/** Racine du dépôt du studio (là où sont app/ et pack/). */
export const RACINE = path.resolve(import.meta.dirname, "..", "..");

const require = createRequire(import.meta.url);
/** ffmpeg fourni avec le pack (ffmpeg-static), sinon celui de l'ordinateur. */
export function ffmpeg(): string {
  try {
    const p = require("ffmpeg-static") as string | null;
    if (p) return p;
  } catch {}
  return "ffmpeg";
}

/** Lance une commande et renvoie sa sortie standard (en octets). Échoue avec la fin de la sortie d'erreur. */
export function executer(cmd: string, args: string[], options: { entree?: Buffer } = {}): Promise<{ sortie: Buffer; erreurs: string }> {
  return new Promise((ok, ko) => {
    const p = spawn(cmd, args, { stdio: ["pipe", "pipe", "pipe"], windowsHide: true });
    const sortie: Buffer[] = [];
    let erreurs = "";
    p.stdout.on("data", (c: Buffer) => sortie.push(c));
    p.stderr.on("data", (c: Buffer) => (erreurs += c.toString()));
    p.on("error", ko);
    p.on("close", (code) => (code === 0 ? ok({ sortie: Buffer.concat(sortie), erreurs }) : ko(new Error(`${path.basename(cmd)} a échoué (${code}) : ${erreurs.trim().split("\n").slice(-3).join(" ")}`))));
    if (options.entree) p.stdin.end(options.entree);
    else p.stdin.end();
  });
}

/** « Ma vidéo (1).MP4 » → « ma-video-1 » : un nom de projet valide pour le contrat. */
export function nomDeProjet(fichier: string): string {
  const base = path
    .parse(fichier)
    .name.toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40)
    .replace(/-+$/, "");
  return base || "video";
}

export const journal = (m: string) => process.stderr.write(`${m}\n`);
