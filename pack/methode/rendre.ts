// Rendu MP4 d'un projet avec Remotion (même composition que le studio), puis voix ramenée à -14 LUFS avec ffmpeg.
import fs from "node:fs";
import fsp from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import type { Da, Projet } from "@growcontent/contrat";
import { executer, ffmpeg, journal, RACINE } from "./outils.ts";

/** Niveau sonore visé : -14 LUFS (Instagram, TikTok, YouTube), crêtes à -1 dB. */
export const LUFS = -14;

/** Rend `projet` dans `sortie` (MP4 H.264 + AAC). `rushs` est le dossier où se trouve la vidéo d'origine. */
export async function rendre(projet: Projet, da: Da | null, rushs: string, sortie: string): Promise<void> {
  const { bundle } = await import("@remotion/bundler");
  const { renderMedia, selectComposition } = await import("@remotion/renderer");

  // Dossier public du rendu : la vidéo d'origine (lien physique, sinon copie) et les sons du studio.
  // Le rush lui-même n'est jamais modifié.
  const pub = await fsp.mkdtemp(path.join(os.tmpdir(), "growcontent-rendu-"));
  try {
    await lier(path.join(rushs, projet.video.fichier), path.join(pub, projet.video.fichier));
    await lier(path.join(RACINE, "app", "public", "sons"), path.join(pub, "sons"), true);

    journal("Préparation du rendu…");
    const serveUrl = await bundle({ entryPoint: path.join(import.meta.dirname, "rendu", "index.tsx"), publicDir: pub });
    const inputProps = { projet, da };
    // Délais larges : le premier chargement (polices, vidéo) peut être lent sur un ordinateur modeste.
    const timeoutInMilliseconds = 120_000;
    const composition = await selectComposition({ serveUrl, id: "Montage", inputProps, timeoutInMilliseconds });

    const brut = path.join(pub, "brut.mp4");
    let dernier = -1;
    await renderMedia({
      serveUrl,
      composition,
      inputProps,
      codec: "h264",
      outputLocation: brut,
      timeoutInMilliseconds,
      onProgress: ({ progress }) => {
        const p = Math.floor(progress * 10) * 10;
        if (p !== dernier) journal(`Rendu : ${(dernier = p)} %`);
      },
    });

    journal(`Son ramené à ${LUFS} LUFS…`);
    await fsp.mkdir(path.dirname(sortie), { recursive: true });
    const temp = `${sortie}.part.mp4`;
    await executer(ffmpeg(), ["-v", "error", "-y", "-i", brut, "-c:v", "copy", "-af", `loudnorm=I=${LUFS}:TP=-1:LRA=11`, "-ar", "48000", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", temp]);
    await fsp.rename(temp, sortie); // le studio ne voit jamais un MP4 à moitié écrit
  } finally {
    await fsp.rm(pub, { recursive: true, force: true });
  }
}

/**
 * Met `source` dans le dossier public du rendu. Remotion recopie ce dossier sans suivre les liens symboliques :
 * on fait un lien physique (instantané, aucune place prise) et, s'il est impossible (autre disque), une copie.
 */
async function lier(source: string, cible: string, dossier = false) {
  if (!fs.existsSync(source)) return;
  if (dossier) return void (await fsp.cp(source, cible, { recursive: true }));
  try {
    await fsp.link(source, cible);
  } catch {
    await fsp.copyFile(source, cible);
  }
}

/** Niveau sonore intégré d'un fichier, en LUFS (pour vérifier le rendu). */
export async function mesurerLufs(fichier: string): Promise<number> {
  const { erreurs } = await executer(ffmpeg(), ["-hide_banner", "-nostats", "-i", fichier, "-af", "ebur128=framelog=quiet", "-f", "null", "-"]);
  const m = [...erreurs.matchAll(/I:\s+(-?[\d.]+) LUFS/g)].pop();
  if (!m) throw new Error("niveau sonore illisible");
  return Number(m[1]);
}
