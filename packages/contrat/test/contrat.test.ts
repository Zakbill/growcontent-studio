import fs from "node:fs";
import fsp from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { DaSchema, horodatage, sorteDeChemin, studioOuvert, type Da } from "../src/schemas.ts";
import {
  ErreurContrat,
  ecrireBattement,
  ecrireDa,
  ecrireJson,
  ecrireProjet,
  ecrireReponse,
  lireDa,
  lireEtat,
  lireJson,
  listerDemandes,
  listerProjets,
  nouvelleDemande,
  suivreDemande,
} from "../src/fichiers.ts";

const EXEMPLE = path.resolve(import.meta.dirname, "../../../docs/contrat-exemple");
const lireExemple = (rel: string) => JSON.parse(fs.readFileSync(path.join(EXEMPLE, rel), "utf8"));

let dossier: string;
beforeEach(async () => (dossier = await fsp.mkdtemp(path.join(os.tmpdir(), "growcontent-"))));
afterEach(async () => fsp.rm(dossier, { recursive: true, force: true }));

describe("l'exemple complet (docs/contrat-exemple)", () => {
  const fichiers = ["ma-da/da.json", "videos-montees/reel-lisbonne/projet.json", "demandes/20261221-180500-000.json", "reponses/20261221-180500-000.json", ".growcontent/etat.json"];
  it.each(fichiers)("%s est valide", async (rel) => {
    expect(await lireJson(EXEMPLE, rel)).toBeTruthy();
  });
  it("couvre chaque sorte de fichier du contrat", () => {
    expect(new Set(fichiers.map(sorteDeChemin))).toEqual(new Set(["da", "projet", "demande", "reponse", "etat"]));
  });
});

describe("les fichiers invalides sont refusés", () => {
  const da = (): Da => lireExemple("ma-da/da.json");

  it("une couleur qui n'est pas au format #RRGGBB", async () => {
    const d = da();
    d.couleurs.signature = "rouge";
    await expect(ecrireDa(dossier, d)).rejects.toThrow(/couleurs\.signature/);
    expect(fs.existsSync(path.join(dossier, "ma-da/da.json"))).toBe(false);
  });

  it("une police interdite", async () => {
    const d = da();
    d.polices.corps.famille = "DM Sans";
    await expect(ecrireDa(dossier, d)).rejects.toThrow(/police interdite/);
    d.polices.corps.famille = "instrument sans";
    expect(DaSchema.safeParse(d).success).toBe(false);
  });

  it("une rubrique manquante", async () => {
    const { musique: _, ...sansMusique } = da();
    await expect(ecrireDa(dossier, sansMusique)).rejects.toBeInstanceOf(ErreurContrat);
  });

  it("un projet rangé dans un dossier qui ne porte pas son id", async () => {
    const p = lireExemple("videos-montees/reel-lisbonne/projet.json");
    await expect(ecrireJson(dossier, "videos-montees/autre-nom/projet.json", p)).rejects.toThrow(/nom du dossier/);
  });

  it("un JSON sans place dans le contrat", async () => {
    await expect(ecrireJson(dossier, "demandes/ma-demande.json", {})).rejects.toThrow(/pas sa place/);
    await expect(ecrireJson(dossier, "ma-da/ma-da.json", {})).rejects.toThrow(/pas sa place/);
  });

  it("un fichier qui n'est pas du JSON", async () => {
    await fsp.mkdir(path.join(dossier, "ma-da"));
    await fsp.writeFile(path.join(dossier, "ma-da/da.json"), "{ pas du json");
    await expect(lireDa(dossier)).rejects.toThrow(/JSON valide/);
  });

  it("un chemin qui sort du dossier", async () => {
    await expect(ecrireJson(dossier, "../ailleurs.json", {})).rejects.toThrow(/chemin refusé/);
  });
});

describe("une demande est suivie de sa réponse", () => {
  it("de la demande au statut terminé", async () => {
    const demande = await nouvelleDemande(dossier, { type: "monter", message: "Monte mon Reel", fichiers: ["rushs/lisbonne.mp4"] }, new Date("2026-12-21T18:05:00Z"));
    expect(demande.id).toBe("20261221-180500-000");
    expect((await suivreDemande(dossier, demande.id))?.statut).toBe("en-attente");

    const reponse = { version: 1, id: demande.id, majLe: new Date().toISOString() };
    await ecrireReponse(dossier, { ...reponse, statut: "recu" });
    await ecrireReponse(dossier, { ...reponse, statut: "en-cours", progression: 40 });
    expect((await suivreDemande(dossier, demande.id))?.statut).toBe("en-cours");
    await ecrireReponse(dossier, { ...reponse, statut: "termine", progression: 100, resultats: ["videos-montees/lisbonne/lisbonne.mp4"] });

    const suivi = await suivreDemande(dossier, demande.id);
    expect(suivi?.statut).toBe("termine");
    expect(suivi?.reponse?.resultats).toEqual(["videos-montees/lisbonne/lisbonne.mp4"]);
    expect((await listerDemandes(dossier)).map((s) => s.demande.id)).toEqual([demande.id]);
  });

  it("refuse un statut qui revient en arrière", async () => {
    const { id } = await nouvelleDemande(dossier, { type: "rendre", message: "Rends-le en MP4" });
    const r = { version: 1, id, majLe: new Date().toISOString() };
    await ecrireReponse(dossier, { ...r, statut: "termine" });
    await expect(ecrireReponse(dossier, { ...r, statut: "en-cours" })).rejects.toThrow(/revenir/);
  });

  it("refuse une réponse sans demande", async () => {
    await expect(ecrireReponse(dossier, { version: 1, id: horodatage(), statut: "recu", majLe: new Date().toISOString() })).rejects.toThrow(/aucune demande/);
  });

  it("donne deux identifiants différents à deux demandes simultanées", async () => {
    const quand = new Date("2026-12-21T18:05:00Z");
    const a = await nouvelleDemande(dossier, { type: "autre", message: "a" }, quand);
    const b = await nouvelleDemande(dossier, { type: "autre", message: "b" }, quand);
    expect(a.id).not.toBe(b.id);
  });
});

describe("projets et battement", () => {
  it("liste les projets valides et ignore les autres", async () => {
    await ecrireProjet(dossier, lireExemple("videos-montees/reel-lisbonne/projet.json"));
    await fsp.mkdir(path.join(dossier, "videos-montees/casse"), { recursive: true });
    await fsp.writeFile(path.join(dossier, "videos-montees/casse/projet.json"), "{}");
    expect((await listerProjets(dossier)).map((p) => p.projet.id)).toEqual(["reel-lisbonne"]);
  });

  it("le battement dit si le studio est ouvert", async () => {
    const t = new Date("2026-12-21T18:00:00Z");
    await ecrireBattement(dossier, { version: "0.1.0", port: 4401, pid: 123 }, t);
    const etat = (await lireEtat(dossier))!;
    expect(studioOuvert(etat, new Date(t.getTime() + 10_000))).toBe(true);
    expect(studioOuvert(etat, new Date(t.getTime() + 31_000))).toBe(false);
  });
});
