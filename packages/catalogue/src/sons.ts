// Bibliothèque de sons du montage. Les fichiers sont fabriqués pour Growcontent (aucun droit tiers) :
// app/public/sons/<id>.mp3.
export interface Son {
  id: string;
  n: string;
  d: string;
  duree: number; // secondes
}
export const SONS: Son[] = [
  { id: "whoosh", n: "Whoosh", d: "Un souffle rapide quand un texte ou un plan arrive.", duree: 0.45 },
  { id: "whoosh-lent", n: "Whoosh lent", d: "Un souffle plus doux, pour une transition posée.", duree: 0.9 },
  { id: "pop", n: "Pop", d: "Une petite bulle quand un élément apparaît.", duree: 0.15 },
  { id: "clic", n: "Clic", d: "Un clic sec, pour un mot ou un chiffre qui tombe.", duree: 0.06 },
  { id: "impact", n: "Impact", d: "Un coup sourd pour appuyer un moment fort.", duree: 0.7 },
  { id: "ding", n: "Ding", d: "Une clochette claire pour une bonne idée.", duree: 0.8 },
];
