// Projet avec annuler / rétablir et sauvegarde automatique dans le dossier de la créatrice.
import { useCallback, useEffect, useRef, useState } from "react";
import type { Projet } from "./projet";

interface Hist {
  passe: Projet[];
  present: Projet | null;
  futur: Projet[];
}

export function useProjet() {
  const [h, setH] = useState<Hist>({ passe: [], present: null, futur: [] });
  const [sauve, setSauve] = useState<"ok" | "en cours" | "erreur">("ok");
  const minuteur = useRef<number | undefined>(undefined);

  const ouvrir = useCallback((p: Projet | null) => setH({ passe: [], present: p, futur: [] }), []);
  const modifier = useCallback((fn: (p: Projet) => Projet) => {
    setH((x) => (x.present ? { passe: [...x.passe.slice(-99), x.present], present: fn(x.present), futur: [] } : x));
  }, []);
  const annuler = useCallback(() => setH((x) => (x.passe.length && x.present ? { passe: x.passe.slice(0, -1), present: x.passe[x.passe.length - 1], futur: [x.present, ...x.futur] } : x)), []);
  const retablir = useCallback(() => setH((x) => (x.futur.length && x.present ? { passe: [...x.passe, x.present], present: x.futur[0], futur: x.futur.slice(1) } : x)), []);

  useEffect(() => {
    const p = h.present;
    if (!p) return;
    window.clearTimeout(minuteur.current);
    setSauve("en cours");
    minuteur.current = window.setTimeout(() => {
      fetch(`/api/projets/${p.id}`, { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify(p) })
        .then((r) => setSauve(r.ok ? "ok" : "erreur"))
        .catch(() => setSauve("erreur"));
    }, 500);
  }, [h.present]);

  // Cmd/Ctrl + Z, Cmd/Ctrl + Maj + Z.
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if (!(e.metaKey || e.ctrlKey) || e.key.toLowerCase() !== "z") return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      e.preventDefault();
      if (e.shiftKey) retablir();
      else annuler();
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, [annuler, retablir]);

  return { projet: h.present, ouvrir, modifier, annuler, retablir, peutAnnuler: h.passe.length > 0, peutRetablir: h.futur.length > 0, sauve };
}
