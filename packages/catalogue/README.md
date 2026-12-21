# Catalogue partagé

Seule source des effets (`effets.ts`), des animations (`animations.ts`), des palettes, polices et options de DA (`da.ts`), des sons (`sons.ts`) et des outils de couleur (`couleurs.ts`).

- Le studio (`app/`) l'importe via `@growcontent/catalogue`.
- Les fichiers des sons sont dans `app/public/sons/`.

Règle : on n'écrit jamais un effet ou une animation ailleurs qu'ici.
