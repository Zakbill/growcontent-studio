import fs from "node:fs";
import fsp from "node:fs/promises";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
// @ts-expect-error module JavaScript du serveur, sans types
import { creerFlux, evenementPour, surveiller } from "./surveillance.mjs";
// @ts-expect-error module JavaScript du serveur, sans types
import { commandeOuvrir, dossierGrowcontent, relatif } from "./plateforme.mjs";

const EXEMPLE = path.resolve(import.meta.dirname, "../../docs/contrat-exemple");
const projetExemple = () => JSON.parse(fs.readFileSync(path.join(EXEMPLE, "videos-montees", "reel-lisbonne", "projet.json"), "utf8"));

/** Écriture atomique, comme le contrat le demande : fichier temporaire puis renommage. */
async function ecrireAtomique(f: string, texte: string) {
  await fsp.mkdir(path.dirname(f), { recursive: true });
  await fsp.writeFile(`${f}.tmp`, texte);
  await fsp.rename(`${f}.tmp`, f);
}
const attendre = (ms: number) => new Promise((ok) => setTimeout(ok, ms));

let dossier: string;
beforeEach(async () => {
  dossier = await fsp.realpath(await fsp.mkdtemp(path.join(os.tmpdir(), "growcontent-")));
  for (const d of ["ma-da", "rushs", "videos-montees", "demandes", "reponses", ".growcontent"]) await fsp.mkdir(path.join(dossier, d));
});
afterEach(async () => fsp.rm(dossier, { recursive: true, force: true }));

describe("un changement de projet.json arrive au client", () => {
  it("par le flux en direct (/api/evenements)", async () => {
    const flux = creerFlux();
    const veille = surveiller(dossier, (ev: unknown) => flux.envoyer(ev), { delai: 50 });
    const serveur = http.createServer((req, res) => flux.gerer(req, res)).listen(0, "127.0.0.1");
    await new Promise((ok) => serveur.once("listening", ok));
    const { port } = serveur.address() as { port: number };
    const reponse = await fetch(`http://127.0.0.1:${port}/api/evenements`);
    const lecteur = reponse.body!.getReader();
    try {
      await attendre(300); // laisser la surveillance démarrer
      const projet = projetExemple();
      projet.nom = "Modifié par Claude";
      await ecrireAtomique(path.join(dossier, "videos-montees", "reel-lisbonne", "projet.json"), JSON.stringify(projet));

      let recu = "";
      const limite = Date.now() + 5000;
      while (!recu.includes("Modifié par Claude") && Date.now() < limite) {
        const { value, done } = await Promise.race([lecteur.read(), attendre(5000).then(() => ({ value: undefined, done: true }))]);
        if (done) break;
        recu += new TextDecoder().decode(value);
      }
      const ligne = recu.split("\n").find((l) => l.startsWith("data: ") && l.includes("Modifié par Claude"))!;
      const ev = JSON.parse(ligne.slice(6));
      expect(ev).toMatchObject({ type: "projet", chemin: "videos-montees/reel-lisbonne/projet.json", donnees: { id: "reel-lisbonne", nom: "Modifié par Claude" } });
    } finally {
      await lecteur.cancel();
      veille.arreter();
      serveur.closeAllConnections();
      serveur.close();
    }
  });

  it("une seule fois, même si le fichier est réécrit à l'identique", async () => {
    const recus: { type: string }[] = [];
    const veille = surveiller(dossier, (ev: { type: string }) => recus.push(ev), { delai: 50 });
    try {
      await attendre(300);
      const f = path.join(dossier, "videos-montees", "reel-lisbonne", "projet.json");
      await ecrireAtomique(f, JSON.stringify(projetExemple()));
      await attendre(500);
      await ecrireAtomique(f, JSON.stringify(projetExemple(), null, 2));
      await attendre(500);
      expect(recus.filter((e) => e.type === "projet")).toHaveLength(1);
    } finally {
      veille.arreter();
    }
  });
});

describe("un fichier invalide n'est pas poussé", () => {
  it("projet.json invalide : rien n'est annoncé", async () => {
    const recus: unknown[] = [];
    const journal: string[] = [];
    const veille = surveiller(dossier, (ev: unknown) => recus.push(ev), { delai: 50, journal: (m: string) => journal.push(m) });
    try {
      await attendre(300);
      await ecrireAtomique(path.join(dossier, "videos-montees", "reel-lisbonne", "projet.json"), JSON.stringify({ ...projetExemple(), mots: "pas une liste" }));
      await ecrireAtomique(path.join(dossier, "ma-da", "da.json"), "{ pas du json");
      await attendre(600);
      expect(recus).toEqual([]);
      expect(journal.join(" ")).toMatch(/invalide|JSON/);
    } finally {
      veille.arreter();
    }
  });

  it("evenementPour ignore les fichiers temporaires et les dossiers non surveillés", async () => {
    await fsp.writeFile(path.join(dossier, "rushs", "reel.mp4.tmp"), "x");
    expect(await evenementPour(dossier, "rushs/reel.mp4.tmp")).toBeNull();
    await fsp.mkdir(path.join(dossier, "carrousels"));
    await fsp.writeFile(path.join(dossier, "carrousels", "a.json"), "{}");
    expect(await evenementPour(dossier, "carrousels/a.json")).toBeNull();
    expect(await evenementPour(dossier, "demandes/n-importe.json")).toBeNull();
  });

  it("une vidéo montée qui change est annoncée avec sa date", async () => {
    await ecrireAtomique(path.join(dossier, "videos-montees", "reel-lisbonne", "montage.mp4"), "video");
    expect(await evenementPour(dossier, "videos-montees/reel-lisbonne/montage.mp4")).toMatchObject({ type: "video", chemin: "videos-montees/reel-lisbonne/montage.mp4" });
  });
});

describe("les chemins sont construits correctement", () => {
  it("dossier par défaut dans le dossier personnel, ou variable DOSSIER", () => {
    const home = path.join(os.tmpdir(), "maison");
    expect(dossierGrowcontent({}, home)).toBe(path.join(home, "Growcontent"));
    expect(dossierGrowcontent({ DOSSIER: path.join(home, "Ailleurs") }, home)).toBe(path.join(home, "Ailleurs"));
  });

  it("chemin relatif toujours écrit avec des « / », sur Mac comme sur Windows", () => {
    expect(relatif("C:\\Users\\zak\\Growcontent", "C:\\Users\\zak\\Growcontent\\videos-montees\\reel\\projet.json", path.win32)).toBe("videos-montees/reel/projet.json");
    expect(relatif("/Users/zak/Growcontent", "/Users/zak/Growcontent/videos-montees/reel/projet.json", path.posix)).toBe("videos-montees/reel/projet.json");
  });

  it("ouvre le dossier avec le Finder sur Mac et l'Explorateur sur Windows", () => {
    expect(commandeOuvrir("/Users/zak/Growcontent/rushs", "darwin")).toEqual({ cmd: "open", args: ["/Users/zak/Growcontent/rushs"] });
    expect(commandeOuvrir("C:\\Users\\zak\\Growcontent\\rushs", "win32")).toEqual({ cmd: "explorer", args: ["C:\\Users\\zak\\Growcontent\\rushs"] });
    expect(commandeOuvrir("http://localhost:4401", "win32").cmd).toBe("cmd");
  });
});
