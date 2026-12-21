import { describe, expect, it } from "vitest";
import { couperHesitations, marquerMotsForts, normaliser, type MotBrut } from "./coupes.ts";

/** Transcription fictive : chaque mot dure 0,3 s, 0,05 s entre deux mots. */
function phrase(texte: string): MotBrut[] {
  return texte.split(" ").map((w, i) => ({ texte: w, t0: i * 0.35, t1: i * 0.35 + 0.3 }));
}
const gardes = (mots: { texte: string; coupe?: boolean }[]) => mots.filter((m) => !m.coupe).map((m) => m.texte).join(" ");
const coupes = (mots: { texte: string; coupe?: boolean }[]) => mots.filter((m) => m.coupe).map((m) => m.texte).join(" ");

describe("coupe des hésitations", () => {
  it("coupe les « euh », « hum » et « ben », ponctuation comprise", () => {
    const m = couperHesitations(phrase("Euh, aujourd'hui hum je vous montre, ben, mon matériel"));
    expect(gardes(m)).toBe("aujourd'hui je vous montre, mon matériel");
    expect(coupes(m)).toBe("Euh, hum ben,");
  });

  it("coupe une répétition d'un mot", () => {
    expect(gardes(couperHesitations(phrase("on on part demain")))).toBe("on part demain");
  });

  it("coupe une répétition de plusieurs mots et garde la dernière", () => {
    const m = couperHesitations(phrase("je vais je vais vous montrer"));
    expect(gardes(m)).toBe("je vais vous montrer");
    expect(m.slice(0, 2).every((x) => x.coupe)).toBe(true);
  });

  it("coupe un faux départ dont le dernier mot est inachevé", () => {
    expect(gardes(couperHesitations(phrase("je vais pa je vais partir à Lisbonne")))).toBe("je vais partir à Lisbonne");
  });

  it("voit la répétition à travers une hésitation", () => {
    expect(gardes(couperHesitations(phrase("c'est euh c'est super simple")))).toBe("c'est super simple");
  });

  it("ne coupe pas deux phrases qui commencent pareil", () => {
    const texte = "c'est simple c'est rapide et c'est gratuit";
    expect(gardes(couperHesitations(phrase(texte)))).toBe(texte);
  });

  it("ne coupe pas une répétition voulue après une vraie pause", () => {
    const m: MotBrut[] = [
      { texte: "vite", t0: 0, t1: 0.3 },
      { texte: "vite", t0: 2.2, t1: 2.5 },
    ];
    expect(gardes(couperHesitations(m))).toBe("vite vite");
  });

  it("ne touche pas une phrase propre et ne modifie pas l'entrée", () => {
    const entree = phrase("Trois astuces pour filmer deux fois plus vite.");
    const avant = JSON.stringify(entree);
    expect(couperHesitations(entree).some((m) => m.coupe)).toBe(false);
    expect(JSON.stringify(entree)).toBe(avant);
  });

  it("normalise accents et ponctuation", () => {
    expect(normaliser("Déjà !")).toBe("deja");
    expect(normaliser("« Euh… »")).toBe("euh");
  });
});

describe("mots mis en avant", () => {
  it("style mot clé : un mot fort par phrase, jamais un mot coupé ou vide", () => {
    const m = marquerMotsForts(couperHesitations(phrase("Euh voici mes astuces. Et maintenant le tournage.")), "mot-cle");
    expect(m.filter((x) => x.fort).map((x) => x.texte)).toEqual(["astuces.", "maintenant"]);
  });

  it("autres styles : rien d'automatique", () => {
    expect(marquerMotsForts(phrase("voici mes astuces."), "phrase").some((x) => x.fort)).toBe(false);
  });
});
