// Thème de l'interface, choisi par la créatrice et gardé sur son ordinateur.
import { useEffect, useState } from "react";
import type { Da } from "./da";

export type Theme = "noir" | "bordeaux" | "graphite" | "clair" | "da";
export const THEMES: { k: Theme; label: string; aide: string }[] = [
  { k: "noir", label: "Noir", aide: "Noir profond, accent bordeaux" },
  { k: "bordeaux", label: "Bordeaux", aide: "Sombre, teinté cerise" },
  { k: "graphite", label: "Graphite", aide: "Sombre et neutre" },
  { k: "clair", label: "Clair", aide: "Fond crème lumineux" },
  { k: "da", label: "Ma DA", aide: "Sombre, accent à ta couleur signature" },
];
const CLE = "gwc_editeur_theme";

export function useTheme(da: Da) {
  const [theme, setTheme] = useState<Theme>(() => (localStorage.getItem(CLE) as Theme) || "noir");
  useEffect(() => {
    const r = document.documentElement;
    r.dataset.theme = theme === "da" ? "noir" : theme;
    for (const v of ["--accent", "--accent-fort", "--accent-doux", "--sur-accent-doux", "--tete"]) r.style.removeProperty(v);
    if (theme === "da") {
      r.style.setProperty("--accent", da.signature);
      r.style.setProperty("--accent-fort", `color-mix(in srgb, ${da.signature} 85%, white)`);
      r.style.setProperty("--accent-doux", da.douce);
      r.style.setProperty("--sur-accent-doux", da.fonce);
      r.style.setProperty("--tete", `color-mix(in srgb, ${da.signature} 70%, white)`);
    }
    localStorage.setItem(CLE, theme);
  }, [theme, da]);
  return [theme, setTheme] as const;
}
