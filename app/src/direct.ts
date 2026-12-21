// Mises à jour en direct : le serveur local prévient le studio de chaque changement dans le dossier Growcontent
// (Server-Sent Events sur /api/evenements). Le navigateur se reconnecte tout seul si le serveur redémarre.
import { useEffect, useRef } from "react";
import type { Da, Demande, Etat as EtatFichier, Projet, Reponse } from "@growcontent/contrat";

export type Evenement =
  | { type: "projet"; chemin: string; donnees: Projet }
  | { type: "da"; chemin: string; donnees: Da }
  | { type: "demande"; chemin: string; donnees: Demande }
  | { type: "reponse"; chemin: string; donnees: Reponse }
  | { type: "etat"; chemin: string; donnees: EtatFichier }
  | { type: "video"; chemin: string; modifie: number }
  | { type: "supprime"; chemin: string };

export function useDirect(surEvenement: (ev: Evenement) => void) {
  const rappel = useRef(surEvenement);
  rappel.current = surEvenement;
  useEffect(() => {
    const source = new EventSource("/api/evenements");
    source.addEventListener("changement", (m) => {
      try {
        rappel.current(JSON.parse((m as MessageEvent<string>).data) as Evenement);
      } catch {}
    });
    return () => source.close();
  }, []);
}

/** Adresse d'une vidéo, avec sa version pour que le navigateur la recharge quand le fichier change. */
export function urlVideo(base: "/media/" | "/videos/", fichier: string, version?: number) {
  return `${base}${fichier.split("/").map(encodeURIComponent).join("/")}${version ? `?v=${version}` : ""}`;
}
