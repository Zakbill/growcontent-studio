import { describe, expect, it } from "vitest";
import { nouveauProjet, segments, type Mot } from "./projet";

const mot = (t0: number, t1: number, texte: string, coupe = false): Mot => ({ t0, t1, texte, coupe });

describe("segments", () => {
  it("garde toute la vidéo quand rien n'est coupé et qu'il n'y a pas de blanc", () => {
    const p = { ...nouveauProjet("rush.mp4", 2), blancsMax: 0, mots: [mot(0, 1, "Salut"), mot(1, 2, "toi")] };
    expect(segments(p)).toEqual([{ o0: 0, o1: 2, m0: 0 }]);
  });

  it("retire les mots marqués coupe", () => {
    const p = { ...nouveauProjet("rush.mp4", 3), blancsMax: 0, mots: [mot(0, 1, "Salut"), mot(1, 2, "euh", true), mot(2, 3, "toi")] };
    expect(segments(p)).toEqual([
      { o0: 0, o1: 1, m0: 0 },
      { o0: 2, o1: 3, m0: 1 },
    ]);
  });

  it("retire les blancs plus longs que blancsMax, en gardant 3 images d'air", () => {
    const p = { ...nouveauProjet("rush.mp4", 5), blancsMax: 0.6, mots: [mot(0, 1, "Salut"), mot(4, 5, "toi")] };
    const s = segments(p);
    expect(s).toHaveLength(2);
    expect(s[0].o0).toBe(0);
    expect(s[0].o1).toBeCloseTo(1.1);
    expect(s[1].o0).toBeCloseTo(3.9);
    expect(s[1].o1).toBe(5);
    expect(s[1].m0).toBeCloseTo(1.1);
  });

  it("laisse les blancs plus courts que blancsMax", () => {
    const p = { ...nouveauProjet("rush.mp4", 2.4), blancsMax: 0.6, mots: [mot(0, 1, "Salut"), mot(1.4, 2.4, "toi")] };
    expect(segments(p)).toEqual([{ o0: 0, o1: 2.4, m0: 0 }]);
  });
});
