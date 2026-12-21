// Tout ce qui dépend du système (Mac ou Windows) : chemins par défaut et ouverture de dossiers ou de pages.
// Aucun « / » écrit en dur : les chemins passent toujours par path.
import path from "node:path";
import os from "node:os";
import { spawn } from "node:child_process";

/** Dossier Growcontent : variable DOSSIER, sinon « Growcontent » dans le dossier personnel. */
export function dossierGrowcontent(env = process.env, home = os.homedir()) {
  return path.resolve(env.DOSSIER || path.join(home, "Growcontent"));
}

/** Chemin relatif au dossier Growcontent, toujours écrit avec des « / » (format du contrat), quel que soit le système. */
export function relatif(dossier, absolu, p = path) {
  return p.relative(dossier, absolu).split(p.sep).join("/");
}

/** Commande qui ouvre un dossier ou une adresse : Finder sur Mac, Explorateur ou navigateur sur Windows. */
export function commandeOuvrir(cible, plateforme = process.platform) {
  if (plateforme === "darwin") return { cmd: "open", args: [cible] };
  if (plateforme === "win32") return /^https?:/.test(cible) ? { cmd: "cmd", args: ["/c", "start", '""', cible] } : { cmd: "explorer", args: [cible] };
  return { cmd: "xdg-open", args: [cible] };
}

export function ouvrir(cible) {
  const { cmd, args } = commandeOuvrir(cible);
  spawn(cmd, args, { detached: true, stdio: "ignore", windowsVerbatimArguments: cmd === "cmd" }).on("error", () => {}).unref();
}
