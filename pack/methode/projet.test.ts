import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { DaSchema } from "@growcontent/contrat";
import { construireProjet } from "./projet.ts";
import { nomDeProjet } from "./outils.ts";

const da = DaSchema.parse(JSON.parse(fs.readFileSync(path.join(import.meta.dirname, "../../docs/contrat-exemple/ma-da/da.json"), "utf8")));
const mots = "Euh aujourd'hui je je vous montre mes astuces.".split(" ").map((texte, i) => ({ texte, t0: i * 0.4, t1: i * 0.4 + 0.3 }));

describe("projet.json construit selon la DA", () => {
  it("est valide, coupe les hésitations et suit le rythme et les sous-titres de la DA", () => {
    const p = construireProjet("essai", "Essai", { fichier: "essai.mp4", duree: 4 }, mots, da);
    expect(p.mots.filter((m) => m.coupe).map((m) => m.texte)).toEqual(["Euh", "je"]);
    expect(p.blancsMax).toBe(da.rythme.blancsMax);
    expect(p.sousTitres.actifs).toBe(da.sousTitres.choix !== "aucun");
  });

  it("ouvre sur l'animation préférée de la DA, avec la première phrase", () => {
    const p = construireProjet("essai", "Essai", { fichier: "essai.mp4", duree: 4 }, mots, da);
    if (da.effets.choix.length) {
      expect(p.animations[0].anim).toBe(da.effets.choix[0]);
      expect(p.animations[0].texte).toBe("aujourd'hui je vous montre mes astuces");
    }
  });

  it("marche sans DA", () => {
    expect(construireProjet("essai", "Essai", { fichier: "essai.mp4", duree: 4 }, mots, null).animations).toEqual([]);
  });

  it("donne un nom de projet valide à partir du nom du rush", () => {
    expect(nomDeProjet("Ma Vidéo (1).MP4")).toBe("ma-video-1");
    expect(nomDeProjet("###.mov")).toBe("video");
  });
});
