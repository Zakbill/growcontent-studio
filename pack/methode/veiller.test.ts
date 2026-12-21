import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { ecrireReponse, nouvelleDemande } from "@growcontent/contrat/fichiers";
import { construireProjet } from "./projet.ts";
import { aFaire } from "./veiller.ts";
import { ecrireProjet } from "@growcontent/contrat/fichiers";

let dossier: string;
beforeEach(() => {
  dossier = fs.mkdtempSync(path.join(os.tmpdir(), "gc-veille-"));
  fs.mkdirSync(path.join(dossier, "rushs"));
});
afterEach(() => fs.rmSync(dossier, { recursive: true, force: true }));

describe("ce qui attend Claude", () => {
  it("annonce les rushs sans projet, pas ceux déjà montés ni les fichiers qui ne sont pas des vidéos", async () => {
    for (const f of ["a.mp4", "b.MOV", "notes.txt", ".cache.mp4"]) fs.writeFileSync(path.join(dossier, "rushs", f), "x");
    await ecrireProjet(dossier, construireProjet("a", "a", { fichier: "a.mp4", duree: 3 }, [{ texte: "bonjour.", t0: 0, t1: 0.5 }], null));
    expect(await aFaire(dossier)).toEqual([{ travail: "rush", fichier: "b.MOV" }]);
  });

  it("annonce les demandes sans réponse seulement", async () => {
    const d1 = await nouvelleDemande(dossier, { type: "retoucher", message: "Coupe la fin" }, new Date("2026-12-21T10:00:00Z"));
    const d2 = await nouvelleDemande(dossier, { type: "autre", message: "Merci" }, new Date("2026-12-21T11:00:00Z"));
    await ecrireReponse(dossier, { version: 1, id: d2.id, statut: "recu", majLe: new Date().toISOString() });
    const t = await aFaire(dossier);
    expect(t).toEqual([{ travail: "demande", id: d1.id, type: "retoucher", message: "Coupe la fin", fichiers: [] }]);
  });
});
