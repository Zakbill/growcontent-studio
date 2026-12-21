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
import { fileURLToPath } from "node:url";
import { dossierGrowcontent, ouvrir } from "./plateforme.mjs";
import { creerFlux, surveiller } from "./surveillance.mjs";
// Contrat de fichiers (TypeScript lu directement par Node) : tout fichier écrit ici est validé.
import { BATTEMENT_MS, sorteDeChemin } from "../../packages/contrat/src/schemas.ts";
import {
  ErreurContrat,
  cheminDans,
  ecrireBattement,
  ecrireDa,
  ecrireJson,
  ecrireProjet,
  ecrireReponse,
  lireDa,
  lireProjet,
  listerDemandes,
  listerProjets,
  nouvelleDemande,
  suivreDemande,
} from "../../packages/contrat/src/fichiers.ts";

const ici = path.dirname(fileURLToPath(import.meta.url));
const apiSeule = process.argv.includes("--api");
const PORT = Number(process.env.PORT || (apiSeule ? 4402 : 4401));
const DOSSIER = dossierGrowcontent();
const STUDIO = path.join(ici, "..", "dist"); // construit par `npm run build`

/** Sous-dossiers d'échange entre le studio et Claude. */
export const SOUS_DOSSIERS = ["ma-da", "rushs", "videos-montees", "demandes", "reponses", "carrousels", ".growcontent"];
const RUSHS = path.join(DOSSIER, "rushs");
const MONTEES = path.join(DOSSIER, "videos-montees");
const PRIVE = path.join(DOSSIER, ".growcontent");
const VERSION = JSON.parse(fs.readFileSync(path.join(ici, "..", "package.json"), "utf8")).version;

const VIDEO = /\.(mp4|mov|m4v|webm)$/i;
const TYPES = { ".html": "text/html; charset=utf-8", ".txt": "text/plain; charset=utf-8", ".md": "text/markdown; charset=utf-8", ".webp": "image/webp", ".ico": "image/x-icon", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".woff2": "font/woff2", ".woff": "font/woff", ".mp3": "audio/mpeg", ".mp4": "video/mp4", ".mov": "video/quicktime", ".m4v": "video/mp4", ".webm": "video/webm", ".json": "application/json" };

for (const d of SOUS_DOSSIERS) await fsp.mkdir(path.join(DOSSIER, d), { recursive: true });
await fsp.mkdir(path.join(PRIVE, "transcriptions"), { recursive: true });

/** Empêche de sortir du dossier autorisé (« ../ »). */
function dans(base, nom) {
  const p = path.resolve(base, nom);
  if (p !== base && !p.startsWith(base + path.sep)) throw Object.assign(new Error("chemin refusé"), { code: 403 });
  return p;
}
const json = (res, code, data) => (res.writeHead(code, { "content-type": "application/json; charset=utf-8" }), res.end(JSON.stringify(data)));
const octets = (req) =>
  new Promise((ok, ko) => {
    const b = [];
    req.on("data", (c) => b.push(c));
    req.on("end", () => ok(Buffer.concat(b)));
    req.on("error", ko);
  });
const corps = async (req) => (await octets(req)).toString("utf8");
/** Corps JSON de la requête ; refusé s'il n'est pas du JSON. */
const corpsJson = async (req) => {
  try {
    return JSON.parse(await corps(req));
  } catch {
    throw new ErreurContrat("le contenu envoyé n'est pas un JSON valide");
  }
};
const lireJson = async (p) => JSON.parse(await fsp.readFile(p, "utf8"));
const ecrire = async (f, data) => {
  await fsp.mkdir(path.dirname(f), { recursive: true });
  await fsp.writeFile(f + ".tmp", typeof data === "string" ? data : JSON.stringify(data, null, 1));
  await fsp.rename(f + ".tmp", f);
};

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

  // Flux en direct : le studio est prévenu de chaque changement dans le dossier.
  if (p === "/api/evenements") return flux.gerer(req, res);

  if (p === "/api/etat") {
    const videos = (await fsp.readdir(RUSHS, { withFileTypes: true }))
      .filter((d) => d.isFile() && VIDEO.test(d.name))
      .map((d) => ({ nom: d.name, taille: fs.statSync(path.join(RUSHS, d.name)).size }));
    const projets = (await listerProjets(DOSSIER)).map(({ projet, modifie }) => ({ id: projet.id, nom: projet.nom, fichier: projet.video.fichier, modifie }));
    let da = null;
    let daErreur;
    try {
      da = await lireDa(DOSSIER);
    } catch (e) {
      daErreur = e.message;
    }
    return json(res, 200, { dossier: DOSSIER, rushes: RUSHS, videos, projets, da, daErreur });
  }

  // DA : ma-da/da.json
  if (p === "/api/da") {
    if (req.method === "PUT") {
      const da = await ecrireDa(DOSSIER, await corpsJson(req));
      await veille.connu("ma-da/da.json");
      return json(res, 200, { ok: true, da });
    }
    const da = await lireDa(DOSSIER);
    return da ? json(res, 200, da) : json(res, 404, { erreur: "pas encore de DA" });
  }

  // Projets de montage : videos-montees/<id>/projet.json
  const mp = p.match(/^\/api\/projets\/([^/]+)$/);
  if (mp) {
    const id = decodeURIComponent(mp[1]);
    if (req.method === "PUT") {
      const projet = await corpsJson(req);
      if (projet?.id !== id) throw new ErreurContrat("l'id du projet ne correspond pas à l'adresse");
      await ecrireProjet(DOSSIER, projet);
      await veille.connu(`videos-montees/${id}/projet.json`);
      return json(res, 200, { ok: true });
    }
    const projet = await lireProjet(DOSSIER, id);
    return projet ? json(res, 200, projet) : json(res, 404, { erreur: "projet introuvable" });
  }

  // Demandes à Claude et leurs réponses
  if (p === "/api/demandes") {
    if (req.method === "POST") {
      const { type, message, projet, fichiers } = await corpsJson(req);
      const demande = await nouvelleDemande(DOSSIER, { type, message, projet, fichiers });
      await veille.connu(`demandes/${demande.id}.json`);
      return json(res, 201, demande);
    }
    return json(res, 200, { demandes: await listerDemandes(DOSSIER) });
  }
  const md = p.match(/^\/api\/demandes\/([^/]+)$/);
  if (md) {
    const suivi = await suivreDemande(DOSSIER, decodeURIComponent(md[1]));
    return suivi ? json(res, 200, suivi) : json(res, 404, { erreur: "demande introuvable" });
  }

  if (p === "/api/transcription") {
    const fichier = url.searchParams.get("fichier") || "";
    dans(RUSHS, fichier);
    const f = path.join(PRIVE, "transcriptions", `${path.basename(fichier)}.json`);
    if (req.method === "PUT") {
      await ecrire(f, await corpsJson(req));
      return json(res, 200, { ok: true });
    }
    if (req.method === "POST") {
      return json(res, 501, { erreur: "La transcription automatique n'est pas encore là. Importe celle de Claude." });
    }
    if (!fs.existsSync(f)) return json(res, 404, { erreur: "pas encore de transcription" });
    return json(res, 200, await lireJson(f));
  }

  // Vidéo déposée dans le studio : copiée telle quelle dans rushs/ (en flux, sans tout charger en mémoire).
  if (p === "/api/rushs" && req.method === "POST") {
    const nom = path.basename(url.searchParams.get("nom") || "");
    if (!VIDEO.test(nom)) return json(res, 400, { erreur: "seules les vidéos mp4, mov, m4v et webm sont acceptées" });
    const f = dans(RUSHS, nom);
    const tmp = `${f}.${process.pid}.tmp`;
    await new Promise((ok, ko) => req.pipe(fs.createWriteStream(tmp)).on("finish", ok).on("error", ko));
    await fsp.rename(tmp, f);
    return json(res, 201, { ok: true, nom });
  }

  // Ouvre un dossier d'échange dans le Finder (ou l'explorateur de fichiers).
  if (p === "/api/ouvrir" && req.method === "POST") {
    const d = url.searchParams.get("dossier") || "";
    if (!SOUS_DOSSIERS.includes(d)) return json(res, 400, { erreur: "dossier inconnu" });
    const cible = path.join(DOSSIER, d);
    ouvrir(cible);
    return json(res, 200, { ok: true });
  }

  // Fichiers d'échange : GET lit un fichier ou liste un dossier, PUT écrit, DELETE supprime.
  // Les fichiers du contrat (docs/contrat.md) sont validés : un contenu invalide est refusé.
  if (p === "/api/fichiers") {
    const rel = url.searchParams.get("chemin") || "";
    const f = cheminEchange(rel);
    if (req.method === "PUT") {
      const propre = rel.replace(/\\/g, "/").replace(/^\/+/, "");
      const sorte = sorteDeChemin(propre);
      if (sorte === "reponse") await ecrireReponse(DOSSIER, await corpsJson(req));
      else if (sorte === "da") await ecrireDa(DOSSIER, await corpsJson(req)); // écrit aussi ma-da/DA.md
      else if (sorte !== null) await ecrireJson(DOSSIER, propre, await corpsJson(req));
      if (sorte !== null) await veille.connu(propre);
      else {
        await fsp.mkdir(path.dirname(f), { recursive: true });
        await fsp.writeFile(f + ".tmp", await octets(req));
        await fsp.rename(f + ".tmp", f);
      }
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

// Surveillance du dossier : chaque changement valide part en direct vers les studios ouverts.
const flux = creerFlux();
const veille = surveiller(DOSSIER, (ev) => flux.envoyer(ev), { journal: (m) => console.warn(`  ${m}`) });

// Battement : .growcontent/etat.json réécrit toutes les 10 s, pour que Claude sache que le studio est ouvert.
const battre = () =>
  ecrireBattement(DOSSIER, { version: VERSION, port: PORT, pid: process.pid })
    .then(() => veille.connu(".growcontent/etat.json"))
    .catch((e) => console.error("battement :", e.message));
await battre();
setInterval(battre, BATTEMENT_MS).unref();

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
      const code = e instanceof ErreurContrat || e.code === 422 ? e.code : e.code === 403 ? 403 : 500;
      json(res, code, { erreur: String(e.message || e) });
    }
  })
  // Par défaut, seul l'ordinateur lui-même a accès au studio.
  .listen(PORT, process.env.HOTE || "127.0.0.1", () => {
    const adresse = `http://localhost:${PORT}`;
    console.log(`\n  Studio Growcontent prêt : ${adresse}\n  Dossier : ${DOSSIER}\n`);
    if (!apiSeule && !process.env.SANS_NAVIGATEUR) {
      ouvrir(adresse);
    }
  });
