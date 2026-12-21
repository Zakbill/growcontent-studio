// Installe le pack : CLAUDE.md à la racine du dossier Growcontent, et la commande /growcontent au niveau
// utilisateur (~/.claude/commands/), pour qu'elle marche d'où que Claude Code soit lancé. Elle retrouve seule
// le dossier Growcontent. Les chemins du pack, du studio et du dossier sont écrits en clair (Mac et Windows).
//   node pack/methode/installer.ts
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { DOSSIER, RACINE } from "./outils.ts";

const pack = path.join(RACINE, "pack");
const remplir = (texte: string) => texte.replaceAll("{{PACK}}", pack).replaceAll("{{STUDIO}}", RACINE).replaceAll("{{DOSSIER}}", DOSSIER);
/** Dossier des commandes de Claude Code pour l'utilisateur (CLAUDE_CONFIG_DIR s'il est réglé). */
const configClaude = process.env.CLAUDE_CONFIG_DIR || path.join(os.homedir(), ".claude");
const copies: [string, string][] = [
  [path.join(pack, "CLAUDE.md"), path.join(DOSSIER, "CLAUDE.md")],
  [path.join(pack, "commands", "growcontent.md"), path.join(configClaude, "commands", "growcontent.md")],
];
for (const d of ["rushs", "videos-montees", "demandes", "reponses", "ma-da"]) fs.mkdirSync(path.join(DOSSIER, d), { recursive: true });
for (const [source, cible] of copies) {
  fs.mkdirSync(path.dirname(cible), { recursive: true });
  fs.writeFileSync(cible, remplir(fs.readFileSync(source, "utf8")));
  console.log(`Installé : ${cible}`);
}

// Ancienne place de la commande (dans le dossier Growcontent) : elle ferait doublon avec celle de l'utilisateur.
const ancienne = path.join(DOSSIER, ".claude", "commands", "growcontent.md");
if (fs.existsSync(ancienne)) {
  fs.rmSync(ancienne);
  console.log(`Retiré (doublon) : ${ancienne}`);
}
