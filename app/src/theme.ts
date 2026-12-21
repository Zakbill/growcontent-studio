// Thème de l'interface, choisi par la créatrice et gardé sur son ordinateur.
import { useEffect, useState } from "react";

// Les couleurs de la DA du créateur ne servent qu'à la vidéo, jamais à l'interface : pas de thème « Ma DA ».
export type Theme = "noir" | "bordeaux" | "graphite" | "clair";
export const THEMES: { k: Theme; label: string; aide: string }[] = [
  { k: "noir", label: "Noir", aide: "Noir profond, accent bordeaux" },
  { k: "bordeaux", label: "Bordeaux", aide: "Sombre, teinté cerise" },
  { k: "graphite", label: "Graphite", aide: "Sombre et neutre" },
  { k: "clair", label: "Clair", aide: "Fond crème lumineux" },
];
const CLE = "gwc_editeur_theme";

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    const t = localStorage.getItem(CLE) as Theme;
    return THEMES.some((x) => x.k === t) ? t : "noir";
  });
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem(CLE, theme);
  }, [theme]);
  return [theme, setTheme] as const;
}
