// Essai de bout en bout, sans Claude et sans toucher au vrai dossier Growcontent :
// un rush de test est généré (voix de synthèse française avec des hésitations, sur Mac), monté et rendu
// dans un dossier temporaire. On vérifie le projet.json, le MP4 et son niveau sonore.
//   node pack/methode/essai.ts [--garder]
import fs from "node:fs";
import fsp from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { lireProjet } from "@growcontent/contrat/fichiers";
import { executer, ffmpeg, journal } from "./outils.ts";
import { monter } from "./monter.ts";
import { LUFS, mesurerLufs } from "./rendre.ts";

const TEXTE = "Euh, aujourd'hui je vais je vais vous montrer trois astuces pour filmer plus vite. Hum, la première, c'est la lumière. Mettez-vous face à une fenêtre.";

async function genererRush(fichier: string) {
  const son = `${fichier}.aiff`;
  if (process.platform === "darwin") {
    await executer("say", ["-v", "Thomas", "-o", son, TEXTE]);
  } else {
    // Ailleurs, pas de voix de synthèse fournie : un son simple suffit à tester le rendu.
    await executer(ffmpeg(), ["-v", "error", "-y", "-f", "lavfi", "-i", "sine=frequency=220:duration=6", son]);
  }
  await executer(ffmpeg(), [
    "-v", "error", "-y",
    "-f", "lavfi", "-i", "color=c=0x27262B:s=1080x1920:r=30",
    "-i", son,
    "-shortest", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-c:a", "aac", fichier,
  ]);
  await fsp.rm(son);
}

const dossier = await fsp.mkdtemp(path.join(os.tmpdir(), "growcontent-essai-"));
try {
  await fsp.mkdir(path.join(dossier, "rushs"), { recursive: true });
  const rush = path.join(dossier, "rushs", "essai.mp4");
  journal("Génération du rush de test…");
  await genererRush(rush);
  const avant = fs.readFileSync(rush);

  const r = await monter("essai.mp4", { dossier });
  const projet = await lireProjet(dossier, r.projet.id); // relu et validé par le contrat
  const mp4 = path.join(dossier, "videos-montees", r.projet.id, "montage.mp4");
  const lufs = await mesurerLufs(mp4);
  const coupes = projet!.mots.filter((m) => m.coupe).map((m) => m.texte);

  const ok = fs.existsSync(mp4) && Math.abs(lufs - LUFS) < 1.5 && avant.equals(fs.readFileSync(rush));
  console.log(
    JSON.stringify(
      { ok, projet: `videos-montees/${r.projet.id}/projet.json`, mots: projet!.mots.length, coupes, mp4: `${(fs.statSync(mp4).size / 1e6).toFixed(1)} Mo`, lufs, rushIntact: avant.equals(fs.readFileSync(rush)), dossier },
      null,
      2,
    ),
  );
  if (!ok) process.exitCode = 1;
} finally {
  if (!process.argv.includes("--garder")) await fsp.rm(dossier, { recursive: true, force: true });
}
