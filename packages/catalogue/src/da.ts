// Options de la direction artistique (PRD §5.2).

export const TYPES = ["Face cam", "Faceless (mains, écran, objets)", "Lifestyle (plans de ta journée)"];

export interface Palette {
  name: string;
  colors: [string, string, string]; // signature, fond, texte
  accents: [string, string]; // 2 couleurs d'appoint (charte)
  tag: string;
}
// Les 6 premières sont celles du PRD (liées aux profils du quiz) ; les suivantes, des palettes tendance 2026.
export const PAL: Palette[] = [
  { name: "Cerise", colors: ["#6B0B0C", "#FFF8CA", "#2D120D"], accents: ["#C8A49F", "#D8C4AC"], tag: "Chaleureux" },
  { name: "Doux & nude", colors: ["#C8A49F", "#F5EDE3", "#5B4636"], accents: ["#E8C7C0", "#A7A58A"], tag: "Intime" },
  { name: "Noir & blanc chic", colors: ["#111111", "#FFFFFF", "#9A9A9A"], accents: ["#D9D4CC", "#B89A5E"], tag: "Éditorial" },
  { name: "Pop & lumineux", colors: ["#FF5DA2", "#FFE45C", "#2B2BFF"], accents: ["#FFFFFF", "#1C1C3A"], tag: "Énergique" },
  { name: "Nature", colors: ["#4F6B4A", "#EDE6D6", "#B08A5A"], accents: ["#C97B5A", "#2B3326"], tag: "Authentique" },
  { name: "Bleu océan", colors: ["#1E4E79", "#CDE3E8", "#F4F1EA"], accents: ["#E9967A", "#12263A"], tag: "Évasion" },
  { name: "Mocha mousse", colors: ["#A47864", "#F3ECE4", "#3B2A22"], accents: ["#D9BBA0", "#6E4F3E"], tag: "Tendance 2026" },
  { name: "Beurre & sauge", colors: ["#8A9A6B", "#FBF3D5", "#2F3326"], accents: ["#F2D98B", "#C7CFB0"], tag: "Tendance 2026" },
  { name: "Cherry cola", colors: ["#8B1E2D", "#F7E9DD", "#1C1214"], accents: ["#E3A6A1", "#4A1C22"], tag: "Tendance 2026" },
  { name: "Lilas digital", colors: ["#7E6BD6", "#F4F1FB", "#1F1B33"], accents: ["#C9BCF5", "#E8FF8A"], tag: "Tendance 2026" },
  { name: "Terracotta", colors: ["#C65D3B", "#FBEFE6", "#3A1F16"], accents: ["#F0B08F", "#7D8C6E"], tag: "Tendance 2026" },
  { name: "Chrome & citron", colors: ["#1A1A1A", "#F1F1EE", "#5C5C5C"], accents: ["#DFFF4F", "#BFC4C9"], tag: "Tendance 2026" },
];

export interface FontChoice {
  label: string; // style, tel qu'il apparaît dans la DA
  family: string; // nom de la police
  css: string; // pile CSS
  weight: number;
  vibe: string;
  upper?: boolean;
  tracking?: string;
}

// 8 polices Google Fonts tendance 2026 (auto-hébergées via @fontsource) + la police perso (index 8).
// Les index 0–3 restent liés aux familles du quiz (élégant, gras moderne, carnet / tech, manuscrite).
export const FONT_CHOICES: FontChoice[] = [
  { label: "Éditorial élégant", family: "Instrument Serif", css: "'Instrument Serif', Georgia, serif", weight: 400, vibe: "Magazine mode, italique raffiné" },
  { label: "Gras condensé, impact", family: "Anton", css: "Anton, Impact, sans-serif", weight: 400, vibe: "Titres qui claquent", upper: true },
  { label: "Tech, carnet de bord", family: "Space Grotesk", css: "'Space Grotesk Variable', system-ui, sans-serif", weight: 600, vibe: "Moderne, un peu geek" },
  { label: "Manuscrite douce", family: "Caveat", css: "'Caveat Variable', cursive", weight: 600, vibe: "Intime, fait main" },
  { label: "Classique chic", family: "Fraunces", css: "'Fraunces Variable', Georgia, serif", weight: 600, vibe: "Chaleureux, premium" },
  { label: "Ronde et audacieuse", family: "Unbounded", css: "'Unbounded Variable', system-ui, sans-serif", weight: 700, vibe: "Pop, Gen Z" },
  { label: "Arty minimaliste", family: "Syne", css: "'Syne Variable', system-ui, sans-serif", weight: 700, vibe: "Galerie, créatif", upper: true, tracking: "0.04em" },
  { label: "Créative moderne", family: "Bricolage Grotesque", css: "'Bricolage Grotesque Variable', system-ui, sans-serif", weight: 800, vibe: "Affirmée, indé" },
  { label: "Ma police", family: "Ma police", css: "'MaPolice', system-ui, sans-serif", weight: 700, vibe: "La tienne" },
];

/** Polices de texte (sous-titres, légendes) : -1 = Inter, sinon un index de FONT_CHOICES. */
export const TEXT_FONTS = [-1, 2, 7, 4, 6, 3];
export const INTER = "'Inter Variable', Inter, system-ui, sans-serif";

/** Duos prêts à l'emploi : police de titre + police de texte. */
export const DUOS: { name: string; t: number; b: number; vibe: string }[] = [
  { name: "Magazine", t: 0, b: -1, vibe: "Élégant et lisible" },
  { name: "Impact", t: 1, b: 2, vibe: "Fort, direct" },
  { name: "Cosy", t: 4, b: 3, vibe: "Chaleureux, fait main" },
  { name: "Pop", t: 5, b: -1, vibe: "Fun, Gen Z" },
  { name: "Galerie", t: 6, b: 4, vibe: "Arty, premium" },
  { name: "Indé", t: 7, b: 2, vibe: "Créatif, moderne" },
];

export const FONTS = FONT_CHOICES.map((f, i) => (i === 8 ? f.label : `${f.family} (${f.label.toLowerCase()})`));
export const FFAM = FONT_CHOICES.map((f) => f.css);
export const FW = FONT_CHOICES.map((f) => f.weight);
export const FSTYLE: Record<number, { textTransform?: "uppercase"; letterSpacing?: string }> = Object.fromEntries(
  FONT_CHOICES.map((f, i) => [i, { ...(f.upper ? { textTransform: "uppercase" as const } : {}), ...(f.tracking ? { letterSpacing: f.tracking } : {}) }]),
);

export const SUBS = [
  "Courts, sans fond, mot-clé en grand",
  "Phrase entière dans un bloc",
  "Mot par mot, très dynamique",
  "Pas de sous-titres",
];

export const RYTHMES = ["Rapide : je coupe tous les blancs", "Équilibré", "Doux et posé"];

/** Étape 2 du skill de montage selon le rythme (PRD §5.4). */
export const RYTHME_SKILL = [
  "Coupe tous les blancs et les hésitations.",
  "Coupe les blancs trop longs, garde un rythme naturel.",
  "Garde les respirations, coupe seulement les erreurs.",
];

export const DEFAULT_COLORS: [string, string, string] = ["#6B0B0C", "#FFF8CA", "#2D120D"];
