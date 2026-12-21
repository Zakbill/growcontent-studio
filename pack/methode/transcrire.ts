// Transcription locale, mot à mot, en français : Whisper small (transformers.js), sur l'ordinateur du créateur.
// Aucune clé, aucun envoi : le modèle est téléchargé une fois (environ 250 Mo), puis tout tourne hors ligne.
import fs from "node:fs";
import fsp from "node:fs/promises";
import path from "node:path";
import { executer, ffmpeg, journal } from "./outils.ts";
import type { MotBrut } from "./coupes.ts";

/** Modèle Whisper small exporté avec les attentions croisées, nécessaires aux horaires mot par mot. */
export const MODELE = "onnx-community/whisper-small_timestamped";

/** Son de la vidéo en 16 kHz mono, nombres flottants : ce que Whisper attend. */
export async function extraireSon(video: string): Promise<Float32Array> {
  const { sortie } = await executer(ffmpeg(), ["-v", "error", "-i", video, "-vn", "-ac", "1", "-ar", "16000", "-f", "f32le", "-"]);
  return new Float32Array(sortie.buffer, sortie.byteOffset, Math.floor(sortie.byteLength / 4));
}

/**
 * Whisper découpe parfois un mot en morceaux (« Aujourd » + « 'hui ») : un morceau sans espace devant
 * se recolle au mot précédent.
 */
export function assembler(morceaux: { text: string; timestamp: [number, number | null] }[]): MotBrut[] {
  const mots: MotBrut[] = [];
  for (const m of morceaux) {
    const texte = m.text;
    const t0 = m.timestamp[0];
    const t1 = m.timestamp[1] ?? t0 + 0.2;
    const precedent = mots[mots.length - 1];
    if (precedent && !/^\s/.test(texte)) {
      precedent.texte += texte.trim();
      precedent.t1 = Math.max(precedent.t1, t1);
    } else if (texte.trim()) {
      mots.push({ texte: texte.trim(), t0, t1: Math.max(t1, t0 + 0.02) });
    }
  }
  return mots;
}

/** Transcrit une vidéo. Le résultat est gardé dans `cache` (si donné) pour ne pas refaire le travail. */
export async function transcrire(video: string, cache?: string): Promise<MotBrut[]> {
  if (cache && fs.existsSync(cache) && fs.statSync(cache).mtimeMs >= fs.statSync(video).mtimeMs) {
    return (JSON.parse(await fsp.readFile(cache, "utf8")) as { mots: MotBrut[] }).mots;
  }
  journal("Transcription mot à mot (en local)…");
  const son = await extraireSon(video);
  const { pipeline } = await import("@huggingface/transformers");
  const asr = await pipeline("automatic-speech-recognition", MODELE, { dtype: "q8" });
  const r = (await asr(son, { language: "french", task: "transcribe", return_timestamps: "word", chunk_length_s: 30 })) as {
    chunks?: { text: string; timestamp: [number, number | null] }[];
  };
  const mots = assembler(r.chunks ?? []);
  if (cache) {
    await fsp.mkdir(path.dirname(cache), { recursive: true });
    await fsp.writeFile(cache, JSON.stringify({ mots }));
  }
  return mots;
}
