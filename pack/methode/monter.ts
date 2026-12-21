// Monte un rush de bout en bout, sans Claude : transcription, coupes, projet.json selon la DA, rendu montage.mp4.
//   node pack/methode/monter.ts <rush> [--nom <nom>] [--sans-rendu]
// <rush> : nom d'un fichier de rushs/ (ou chemin complet). Le rush n'est jamais modifié.
import fs from "node:fs";
import path from "node:path";
import { parseArgs } from "node:util";
import { cheminProjet, ecrireBattementClaude, ecrireProjet, lireDa } from "@growcontent/contrat/fichiers";
import type { Projet } from "@growcontent/contrat";
import { construireProjet } from "./projet.ts";
import { DOSSIER, journal, nomDeProjet } from "./outils.ts";
import { transcrire } from "./transcrire.ts";
import { rendre } from "./rendre.ts";

export interface Resultat {
  projet: Projet;
  /** Chemins relatifs au dossier Growcontent, avec des « / » (format du contrat). */
  fichiers: string[];
}

export async function monter(rush: string, options: { nom?: string; rendu?: boolean; dossier?: string } = {}): Promise<Resultat> {
  const dossier = options.dossier ?? DOSSIER;
  const rushs = path.join(dossier, "rushs");
  const source = path.isAbsolute(rush) ? rush : path.join(rushs, rush);
  if (!fs.existsSync(source)) throw new Error(`rush introuvable : ${source}`);
  if (path.dirname(source) !== rushs) throw new Error("le rush doit être dans le dossier rushs/ de Growcontent");
  const fichier = path.basename(source);
  const nom = options.nom ?? nomDeProjet(fichier);
  const battre = (travail: string) => ecrireBattementClaude(dossier, travail).catch(() => {});

  await battre(`Je transcris ${fichier}`);
  const { getVideoMetadata } = await import("@remotion/renderer");
  const meta = await getVideoMetadata(source);
  if (!meta.durationInSeconds) throw new Error(`durée illisible : ${fichier}`);
  const mots = await transcrire(source, path.join(dossier, ".growcontent", "transcriptions", `${fichier}.json`));
  journal(`${mots.length} mots transcrits.`);

  await battre(`Je monte ${fichier}`);
  const da = await lireDa(dossier).catch(() => null);
  const projet = construireProjet(nom, path.parse(fichier).name, { fichier, duree: meta.durationInSeconds, largeur: meta.width ?? undefined, hauteur: meta.height ?? undefined }, mots, da);
  await ecrireProjet(dossier, projet);
  const fichiers = [cheminProjet(nom)];
  journal(`Projet écrit : ${cheminProjet(nom)} (${projet.mots.filter((m) => m.coupe).length} mots coupés).`);

  if (options.rendu !== false) {
    await battre(`Je rends ${fichier} en MP4`);
    const sortie = path.join(dossier, "videos-montees", nom, "montage.mp4");
    // Un battement toutes les 10 s pendant le rendu, qui peut durer plusieurs minutes.
    const minuterie = setInterval(() => battre(`Je rends ${fichier} en MP4`), 10_000);
    try {
      await rendre(projet, da, rushs, sortie);
    } finally {
      clearInterval(minuterie);
    }
    fichiers.push(`videos-montees/${nom}/montage.mp4`);
    journal(`Vidéo rendue : videos-montees/${nom}/montage.mp4`);
  }
  await battre("");
  return { projet, fichiers };
}

if (import.meta.main) {
  const { values, positionals } = parseArgs({ allowPositionals: true, options: { nom: { type: "string" }, "sans-rendu": { type: "boolean" } } });
  if (!positionals[0]) {
    journal("Usage : monter <rush> [--nom <nom>] [--sans-rendu]");
    process.exit(1);
  }
  monter(positionals[0], { nom: values.nom, rendu: !values["sans-rendu"] })
    .then((r) => console.log(JSON.stringify({ ok: true, projet: r.projet.id, fichiers: r.fichiers })))
    .catch((e) => {
      console.log(JSON.stringify({ ok: false, erreur: (e as Error).message }));
      process.exit(1);
    });
}
