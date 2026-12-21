// Serveur local du studio Growcontent : il tourne sur l'ordinateur du créateur, jamais en ligne.
// Il sert le studio (/), les vidéos (/media/ pour les rushs, /videos/ pour les vidéos montées)
// et une petite API qui lit et écrit les fichiers du dossier Growcontent, par lequel le studio et Claude échangent.
//   node app/serveur/serveur.mjs          → studio complet sur http://localhost:4401
//   node app/serveur/serveur.mjs --api    → API seule (port 4402), pour développer avec Vite
//   DOSSIER=/chemin/vers/Growcontent      → dossier de travail (par défaut ~/Growcontent)
// La clé de licence n'est pas encore vérifiée ici : elle arrive à l'étape 10 (dossier cle/).
import http from "node:http";
import fs from "node:fs";
import fsp from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import { exec } from "node:child_process";
import { fileURLToPath } from "node:url";

const ici = path.dirname(fileURLToPath(import.meta.url));
const apiSeule = process.argv.includes("--api");
const PORT = Number(process.env.PORT || (apiSeule ? 4402 : 4401));
const DOSSIER = path.resolve(process.env.DOSSIER || path.join(os.homedir(), "Growcontent"));
const STUDIO = path.join(ici, "..", "dist"); // construit par `npm run build`

/** Sous-dossiers d'échange entre le studio et Claude. */
export const SOUS_DOSSIERS = ["ma-da", "rushs", "videos-montees", "demandes", "reponses", "carrousels", ".growcontent"];
const RUSHS = path.join(DOSSIER, "rushs");
const MONTEES = path.join(DOSSIER, "videos-montees");
const PRIVE = path.join(DOSSIER, ".growcontent");
const MA_DA = path.join(DOSSIER, "ma-da", "ma-da.json");

const VIDEO = /\.(mp4|mov|m4v|webm)$/i;
const TYPES = { ".html": "text/html; charset=utf-8", ".txt": "text/plain; charset=utf-8", ".md": "text/markdown; charset=utf-8", ".webp": "image/webp", ".ico": "image/x-icon", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".woff2": "font/woff2", ".woff": "font/woff", ".mp3": "audio/mpeg", ".mp4": "video/mp4", ".mov": "video/quicktime", ".m4v": "video/mp4", ".webm": "video/webm", ".json": "application/json" };

for (const d of SOUS_DOSSIERS) await fsp.mkdir(path.join(DOSSIER, d), { recursive: true });
await fsp.mkdir(path.join(PRIVE, "projets"), { recursive: true });
await fsp.mkdir(path.join(PRIVE, "transcriptions"), { recursive: true });

/** Empêche de sortir du dossier autorisé (« ../ »). */
function dans(base, nom) {
  const p = path.resolve(base, nom);
  if (p !== base && !p.startsWith(base + path.sep)) throw Object.assign(new Error("chemin refusé"), { code: 403 });
  return p;
}
const json = (res, code, data) => (res.writeHead(code, { "content-type": "application/json; charset=utf-8" }), res.end(JSON.stringify(data)));
const corps = (req) =>
  new Promise((ok, ko) => {
    let b = "";
    req.on("data", (c) => (b += c));
    req.on("end", () => ok(b));
    req.on("error", ko);
  });
const lireJson = async (p) => JSON.parse(await fsp.readFile(p, "utf8"));
const ecrire = async (f, data) => {
  await fsp.mkdir(path.dirname(f), { recursive: true });
  await fsp.writeFile(f + ".tmp", typeof data === "string" ? data : JSON.stringify(data, null, 1));
  await fsp.rename(f + ".tmp", f);
};
const lireSi = async (f) => {
  try {
    return await lireJson(f);
  } catch {
    return null;
  }
};
const idSur = (id) => (/^[a-z0-9-]{1,40}$/i.test(id) ? id : null);

function envoyerFichier(req, res, fichier, statut = 200) {
  const st = fs.statSync(fichier);
  const type = TYPES[path.extname(fichier).toLowerCase()] || "application/octet-stream";
  const range = req.headers.range;
  if (range) {
    const [a, b] = range.replace("bytes=", "").split("-");
    const debut = Number(a);
    const fin = b ? Number(b) : st.size - 1;
    res.writeHead(206, { "content-type": type, "accept-ranges": "bytes", "content-range": `bytes ${debut}-${fin}/${st.size}`, "content-length": fin - debut + 1 });
    return fs.createReadStream(fichier, { start: debut, end: fin }).pipe(res);
  }
  res.writeHead(statut, { "content-type": type, "content-length": st.size, "accept-ranges": "bytes" });
  fs.createReadStream(fichier).pipe(res);
}

/** Chemin d'un fichier du dossier Growcontent, limité aux sous-dossiers d'échange. */
function cheminEchange(rel) {
  const propre = String(rel || "").replace(/^\/+/, "");
  const haut = propre.split(/[\\/]/)[0];
  if (!SOUS_DOSSIERS.includes(haut)) throw Object.assign(new Error("dossier non autorisé"), { code: 403 });
  return dans(DOSSIER, propre);
}

async function api(req, res, url) {
  const p = url.pathname;

  if (p === "/api/etat") {
    const videos = (await fsp.readdir(RUSHS, { withFileTypes: true }))
      .filter((d) => d.isFile() && VIDEO.test(d.name))
      .map((d) => ({ nom: d.name, taille: fs.statSync(path.join(RUSHS, d.name)).size }));
    const projets = [];
    for (const f of await fsp.readdir(path.join(PRIVE, "projets"))) {
      if (!f.endsWith(".json")) continue;
      try {
        const pr = await lireJson(path.join(PRIVE, "projets", f));
        projets.push({ id: pr.id, nom: pr.nom, fichier: pr.video?.fichier, modifie: fs.statSync(path.join(PRIVE, "projets", f)).mtimeMs });
      } catch {}
    }
    projets.sort((a, b) => b.modifie - a.modifie);
    return json(res, 200, { dossier: DOSSIER, rushes: RUSHS, videos, projets, da: await lireSi(MA_DA) });
  }

  const mp = p.match(/^\/api\/projets\/([^/]+)$/);
  if (mp) {
    const id = idSur(mp[1]);
    if (!id) return json(res, 400, { erreur: "identifiant invalide" });
    const f = path.join(PRIVE, "projets", `${id}.json`);
    if (req.method === "PUT") {
      await ecrire(f, JSON.parse(await corps(req)));
      return json(res, 200, { ok: true });
    }
    if (!fs.existsSync(f)) return json(res, 404, { erreur: "projet introuvable" });
    return json(res, 200, await lireJson(f));
  }

  if (p === "/api/transcription") {
    const fichier = url.searchParams.get("fichier") || "";
    dans(RUSHS, fichier);
    const f = path.join(PRIVE, "transcriptions", `${path.basename(fichier)}.json`);
    if (req.method === "PUT") {
      await ecrire(f, await corps(req));
      return json(res, 200, { ok: true });
    }
    if (req.method === "POST") {
      return json(res, 501, { erreur: "La transcription automatique n'est pas encore là. Importe celle de Claude." });
    }
    if (!fs.existsSync(f)) return json(res, 404, { erreur: "pas encore de transcription" });
    return json(res, 200, await lireJson(f));
  }

  // Fichiers d'échange avec Claude : GET lit un fichier ou liste un dossier, PUT écrit, DELETE supprime.
  if (p === "/api/fichiers") {
    const f = cheminEchange(url.searchParams.get("chemin"));
    if (req.method === "PUT") {
      await ecrire(f, await corps(req));
      return json(res, 200, { ok: true });
    }
    if (req.method === "DELETE") {
      await fsp.rm(f, { force: true });
      return json(res, 200, { ok: true });
    }
    if (!fs.existsSync(f)) return json(res, 404, { erreur: "introuvable" });
    if (fs.statSync(f).isDirectory()) {
      const entrees = (await fsp.readdir(f, { withFileTypes: true })).map((d) => {
        const st = fs.statSync(path.join(f, d.name));
        return { nom: d.name, dossier: d.isDirectory(), taille: st.size, modifie: st.mtimeMs };
      });
      return json(res, 200, { entrees });
    }
    return envoyerFichier(req, res, f);
  }

  json(res, 404, { erreur: "inconnu" });
}

http
  .createServer(async (req, res) => {
    try {
      const url = new URL(req.url, "http://localhost");
      if (url.pathname.startsWith("/api/")) return await api(req, res, url);
      for (const [prefixe, base] of [["/media/", RUSHS], ["/videos/", MONTEES]]) {
        if (!url.pathname.startsWith(prefixe)) continue;
        const f = dans(base, decodeURIComponent(url.pathname.slice(prefixe.length)));
        if (!fs.existsSync(f)) return json(res, 404, { erreur: "vidéo introuvable" });
        return envoyerFichier(req, res, f);
      }
      if (apiSeule) return json(res, 404, { erreur: "inconnu" });
      // Studio : application d'une seule page
      let f = dans(STUDIO, decodeURIComponent(url.pathname).slice(1) || "index.html");
      if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) f = path.join(STUDIO, "index.html");
      if (!fs.existsSync(f)) return json(res, 503, { erreur: "Studio pas encore construit : lance `npm run build`." });
      envoyerFichier(req, res, f);
    } catch (e) {
      json(res, e.code === 403 ? 403 : 500, { erreur: String(e.message || e) });
    }
  })
  // Par défaut, seul l'ordinateur lui-même a accès au studio.
  .listen(PORT, process.env.HOTE || "127.0.0.1", () => {
    const adresse = `http://localhost:${PORT}`;
    console.log(`\n  Studio Growcontent prêt : ${adresse}\n  Dossier : ${DOSSIER}\n`);
    if (!apiSeule && !process.env.SANS_NAVIGATEUR) {
      const ouvrir = process.platform === "darwin" ? "open" : process.platform === "win32" ? 'start ""' : "xdg-open";
      exec(`${ouvrir} ${adresse}`);
    }
  });
