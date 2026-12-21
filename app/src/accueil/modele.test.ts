import fs from "node:fs";
import fsp from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { PAL, hexToHsl } from "@growcontent/catalogue";
import { DaSchema, daEnMarkdown } from "@growcontent/contrat";
import { ecrireDa } from "@growcontent/contrat/fichiers";
import { CHOIX_PAR_DEFAUT, DUOS_VIDEO, EFFETS_PROPOSES, choixDepuisDa, construireDa, profilVide, type ChoixDa, type Profil } from "./modele";

const quand = new Date("2026-12-21T19:30:00Z");

/** Des réponses où chaque bloc s'écarte des valeurs par défaut, texte libre compris. */
const choix: ChoixDa = {
  palette: -1,
  perso: { signature: "#2b6cb0", claire: "#f4f1ea", fonce: "#12263a" },
  couleursTexte: "Le bleu pour les mots clés",
  duo: DUOS_VIDEO.findIndex((d) => d.name === "Cosy"),
  policesTexte: "Des titres doux",
  sousTitres: "phrase",
  position: "haut",
  majuscules: true,
  sousTitresTexte: "Jamais sur mon visage",
  rythme: "rapide",
  rythmeTexte: "Très nerveux au début",
  effets: [EFFETS_PROPOSES[0].id, EFFETS_PROPOSES[3].id],
  effetsTexte: "Deux effets au plus",
  ton: ["Drôle", "Direct"],
  cible: "Les freelances débutants",
  tutoiement: false,
  tonTexte: "Avec de l'autodérision",
  musique: "energique",
  volume: 0.22,
  musiqueTexte: "Pas de paroles",
};
const profil: Profil = {
  objectif: { choix: ["Vendre mon offre"], libre: "" },
  plateformes: { choix: ["Instagram", "TikTok"], libre: "LinkedIn" },
  niveau: { choix: ["Je monte sur CapCut"], libre: "" },
  temps: { choix: [], libre: "Deux heures le dimanche" },
};

describe("chaque choix de l'accueil se retrouve dans da.json", () => {
  const da = construireDa("Inès", choix, profil, quand);

  it("est valide pour le contrat", () => {
    expect(DaSchema.safeParse(da).success).toBe(true);
  });

  it("profil", () => {
    expect(da.prenom).toBe("Inès");
    expect(da.profil).toEqual({ objectif: "Vendre mon offre", plateformes: ["Instagram", "TikTok", "LinkedIn"], niveau: "Je monte sur CapCut", temps: "Deux heures le dimanche", texte: "" });
  });

  it("couleurs et polices", () => {
    expect(da.couleurs).toMatchObject({ choix: "perso", signature: "#2B6CB0", claire: "#F4F1EA", fonce: "#12263A", texte: "Le bleu pour les mots clés" });
    expect(da.polices).toMatchObject({ choix: "Cosy", titre: { famille: "Fraunces" }, corps: { famille: "Caveat" }, texte: "Des titres doux" });
  });

  it("sous-titres, rythme, effets, ton, musique", () => {
    expect(da.sousTitres).toEqual({ choix: "phrase", position: "haut", motsParLigne: 6, majuscules: true, texte: "Jamais sur mon visage" });
    expect(da.rythme).toEqual({ choix: "rapide", blancsMax: 0.3, texte: "Très nerveux au début" });
    expect(da.effets).toEqual({ choix: choix.effets, texte: "Deux effets au plus" });
    expect(da.ton).toEqual({ choix: ["drôle", "direct"], cible: "Les freelances débutants", tutoiement: false, texte: "Avec de l'autodérision" });
    expect(da.musique).toEqual({ choix: "energique", volume: 0.22, texte: "Pas de paroles" });
  });

  it("une palette du catalogue garde ses couleurs", () => {
    const d = construireDa("Inès", { ...CHOIX_PAR_DEFAUT, palette: 5 }, undefined, quand);
    expect(d.couleurs).toMatchObject({ choix: PAL[5].name, signature: PAL[5].colors[0], claire: PAL[5].colors[1], douce: PAL[5].accents[0] });
  });

  it("la couleur foncée reste toujours foncée", () => {
    for (let i = 0; i < PAL.length; i++) {
      const f = construireDa("Inès", { ...CHOIX_PAR_DEFAUT, palette: i }, undefined, quand).couleurs.fonce;
      expect(hexToHsl(f)[2], PAL[i].name).toBeLessThan(0.5);
    }
  });

  it("Bricolage Grotesque est la police vidéo par défaut", () => {
    const d = construireDa("Inès", CHOIX_PAR_DEFAUT, profilVide(), quand);
    expect(d.polices.titre.famille).toBe("Bricolage Grotesque");
    expect(d.polices.corps.famille).toBe("Bricolage Grotesque");
  });

  it("« Modifier ma DA » retrouve exactement les mêmes choix", () => {
    expect(choixDepuisDa(da)).toEqual(choix);
  });
});

describe("chaque choix se retrouve dans DA.md", () => {
  const md = daEnMarkdown(construireDa("Inès", choix, profil, quand));
  it.each([
    "d'Inès",
    "Vendre mon offre",
    "Instagram, TikTok, LinkedIn",
    "Deux heures le dimanche",
    "#2B6CB0",
    "Le bleu pour les mots clés",
    "Fraunces",
    "Caveat",
    "Des titres doux",
    "la phrase entière dans un bloc",
    "en haut de l'écran",
    "En majuscules",
    "Jamais sur mon visage",
    "Rapide",
    "plus de 0.3 s",
    "Très nerveux au début",
    choix.effets[0],
    choix.effets[1],
    "Deux effets au plus",
    "drôle, direct",
    "Les freelances débutants",
    "Je vouvoie",
    "Avec de l'autodérision",
    "Énergique",
    "22 %",
    "Pas de paroles",
  ])("contient « %s »", (bout) => {
    expect(md).toContain(bout);
  });
});

describe("enregistrement dans le dossier", () => {
  it("écrit da.json et DA.md, toujours d'accord", async () => {
    const dossier = await fsp.mkdtemp(path.join(os.tmpdir(), "growcontent-"));
    try {
      const da = construireDa("Inès", choix, profil, quand);
      await ecrireDa(dossier, da);
      expect(JSON.parse(fs.readFileSync(path.join(dossier, "ma-da", "da.json"), "utf8"))).toEqual(da);
      expect(fs.readFileSync(path.join(dossier, "ma-da", "DA.md"), "utf8")).toBe(daEnMarkdown(da));
    } finally {
      await fsp.rm(dossier, { recursive: true, force: true });
    }
  });

  it("refuse une DA invalide, sans rien écrire", async () => {
    const dossier = await fsp.mkdtemp(path.join(os.tmpdir(), "growcontent-"));
    try {
      const da = construireDa("Inès", choix, profil, quand);
      await expect(ecrireDa(dossier, { ...da, couleurs: { ...da.couleurs, signature: "bleu" } })).rejects.toThrow(/couleurs\.signature/);
      await expect(ecrireDa(dossier, { ...da, polices: { ...da.polices, corps: { famille: "DM Sans", graisse: 500 } } })).rejects.toThrow(/police interdite/);
      expect(fs.existsSync(path.join(dossier, "ma-da", "da.json"))).toBe(false);
      expect(fs.existsSync(path.join(dossier, "ma-da", "DA.md"))).toBe(false);
    } finally {
      await fsp.rm(dossier, { recursive: true, force: true });
    }
  });

  it("refuse des couleurs perso invalides dès la construction", () => {
    expect(() => construireDa("Inès", { ...choix, perso: { ...choix.perso, signature: "pas une couleur" } })).toThrow();
  });
});
