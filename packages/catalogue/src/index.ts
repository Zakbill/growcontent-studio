// Catalogue Growcontent : la seule source des effets, animations, palettes et polices.
// Lu par le studio (site) et par l'éditeur (app installée sur l'ordinateur de la cliente).
export * from "./effets.ts";
export * from "./animations.ts";
export * from "./da.ts";
export * from "./couleurs.ts";
export * from "./sons.ts";

/** Version du format publié (catalogue/v1.json). À changer seulement si la forme des données change. */
export const CATALOGUE_FORMAT = 1;
