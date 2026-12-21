// La veille de la commande /growcontent : tourne en arrière-plan pendant que Claude travaille.
// - écrit le battement de Claude (.growcontent/claude.json) toutes les 10 s, pour que le studio sache qu'il écoute ;
// - regarde rushs/ et demandes/ toutes les 2 s et écrit une ligne JSON par travail nouveau sur la sortie :
//     {"travail":"rush","fichier":"lisbonne.mp4"}
//     {"travail":"demande","id":"20261221-180500-000","type":"retoucher","projet":"lisbonne","message":"…"}
// Claude lit ces lignes et fait le travail. Arrêt : Ctrl+C (ou fin de la tâche).
//   node pack/methode/veiller.ts
// Une seule passe, sans boucle (pour voir ce qui attend) : node pack/methode/veiller.ts --une-fois
import fs from "node:fs";
import path from "node:path";
import { ecrireBattementClaude, listerDemandes, listerProjets } from "@growcontent/contrat/fichiers";
import { DOSSIER, journal } from "./outils.ts";

export const EXTENSIONS_VIDEO = [".mp4", ".mov", ".m4v", ".webm"];

export type Travail =
  | { travail: "rush"; fichier: string }
  | { travail: "demande"; id: string; type: string; projet?: string; message: string; fichiers: string[] };

/** Ce qui attend Claude : les rushs sans projet, et les demandes sans réponse. Les plus anciens d'abord. */
export async function aFaire(dossier: string): Promise<Travail[]> {
  const out: Travail[] = [];
  const rushs = path.join(dossier, "rushs");
  if (fs.existsSync(rushs)) {
    const montes = new Set((await listerProjets(dossier)).map((p) => p.projet.video.fichier));
    const fichiers = fs
      .readdirSync(rushs)
      .filter((f) => !f.startsWith(".") && EXTENSIONS_VIDEO.includes(path.extname(f).toLowerCase()) && !montes.has(f))
      .map((f) => ({ f, t: fs.statSync(path.join(rushs, f)).mtimeMs }))
      .sort((a, b) => a.t - b.t);
    for (const { f } of fichiers) out.push({ travail: "rush", fichier: f });
  }
  for (const s of (await listerDemandes(dossier)).reverse()) {
    if (s.statut !== "en-attente") continue;
    const d = s.demande;
    out.push({ travail: "demande", id: d.id, type: d.type, ...(d.projet ? { projet: d.projet } : {}), message: d.message, fichiers: d.fichiers });
  }
  return out;
}

/** Une vidéo en cours de copie grossit encore : on attend qu'elle ne bouge plus pendant 3 s. */
function stable(fichier: string, vus: Map<string, { taille: number; depuis: number }>, maintenant: number): boolean {
  const taille = fs.statSync(fichier).size;
  const avant = vus.get(fichier);
  if (!avant || avant.taille !== taille) {
    vus.set(fichier, { taille, depuis: maintenant });
    return false;
  }
  return maintenant - avant.depuis >= 3000;
}

if (import.meta.main) {
  const dossier = DOSSIER;
  if (process.argv.includes("--une-fois")) {
    for (const t of await aFaire(dossier)) console.log(JSON.stringify(t));
    process.exit(0);
  }
  journal(`Je surveille ${dossier} (rushs/ et demandes/).`);
  const annonces = new Set<string>();
  const tailles = new Map<string, { taille: number; depuis: number }>();
  const battre = () => ecrireBattementClaude(dossier).catch((e) => journal(`battement impossible : ${(e as Error).message}`));
  await battre();
  setInterval(battre, 10_000);
  const regarder = async () => {
    try {
      for (const t of await aFaire(dossier)) {
        const cle = t.travail === "rush" ? `rush:${t.fichier}` : `demande:${t.id}`;
        if (annonces.has(cle)) continue;
        if (t.travail === "rush" && !stable(path.join(dossier, "rushs", t.fichier), tailles, Date.now())) continue;
        annonces.add(cle);
        console.log(JSON.stringify(t));
      }
    } catch (e) {
      journal(`lecture du dossier impossible : ${(e as Error).message}`);
    }
  };
  await regarder();
  setInterval(regarder, 2000);
  const arreter = () => process.exit(0);
  process.on("SIGINT", arreter);
  process.on("SIGTERM", arreter);
}
