// Outils couleur : conversions, normalisation, contraste WCAG, générateur de palettes (PRD §5.2).

export const HEX_RE = /^#[0-9a-fA-F]{6}$/;

/** « 6b0b0c » → « #6B0B0C » ; renvoie null si invalide. */
export function normHex(v: string): string | null {
  let s = v.trim();
  if (!s.startsWith("#")) s = "#" + s;
  s = s.toUpperCase();
  return HEX_RE.test(s) ? s : null;
}

export function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function rgbToHex(r: number, g: number, b: number): string {
  return "#" + [r, g, b].map((x) => Math.round(Math.max(0, Math.min(255, x))).toString(16).padStart(2, "0")).join("").toUpperCase();
}

export function hexToHsl(hex: string): [number, number, number] {
  const [r, g, b] = hexToRgb(hex).map((x) => x / 255);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h: number;
  if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
  else if (max === g) h = (b - r) / d + 2;
  else h = (r - g) / d + 4;
  return [h * 60, s, l];
}

export function hslToHex(h: number, s: number, l: number): string {
  h = ((h % 360) + 360) % 360;
  s = Math.max(0, Math.min(1, s));
  l = Math.max(0, Math.min(1, l));
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  let rgb: [number, number, number];
  if (h < 60) rgb = [c, x, 0];
  else if (h < 120) rgb = [x, c, 0];
  else if (h < 180) rgb = [0, c, x];
  else if (h < 240) rgb = [0, x, c];
  else if (h < 300) rgb = [x, 0, c];
  else rgb = [c, 0, x];
  return rgbToHex((rgb[0] + m) * 255, (rgb[1] + m) * 255, (rgb[2] + m) * 255);
}

/** 6 propositions [signature, fond, texte] à partir de la couleur signature. La 5e est toujours blanc / noir. */
export function genPal(c1: string): [string, string, string][] {
  const [H, S] = hexToHsl(c1);
  return [
    [c1, hslToHex(H, Math.max(S, 0.3) * 0.6, 0.93), hslToHex(H, S * 0.5, 0.16)],
    [c1, hslToHex(H + 180, 0.35, 0.92), hslToHex(H + 180, 0.5, 0.22)],
    [c1, hslToHex(40, 0.45, 0.9), hslToHex(25, 0.4, 0.17)],
    [c1, hslToHex(H + 40, 0.7, 0.88), hslToHex(H - 140, 0.55, 0.25)],
    [c1, "#FFFFFF", "#111111"],
    [c1, hslToHex(H, 0.2, 0.22), hslToHex(H, 0.3, 0.94)],
  ];
}

function lum(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a: string, b: string): number {
  const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}
