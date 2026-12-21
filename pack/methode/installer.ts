// Installe le pack dans le dossier Growcontent du créateur : CLAUDE.md à la racine, commande /growcontent
// dans .claude/commands/. Les chemins du pack et du studio sont écrits en clair (Mac et Windows).
//   node pack/methode/installer.ts
import fs from "node:fs";
import path from "node:path";
import { DOSSIER, RACINE } from "./outils.ts";

const pack = path.join(RACINE, "pack");
const remplir = (texte: string) => texte.replaceAll("{{PACK}}", pack).replaceAll("{{STUDIO}}", RACINE);
const copies: [string, string][] = [
  [path.join(pack, "CLAUDE.md"), path.join(DOSSIER, "CLAUDE.md")],
  [path.join(pack, "commands", "growcontent.md"), path.join(DOSSIER, ".claude", "commands", "growcontent.md")],
];
for (const d of ["rushs", "videos-montees", "demandes", "reponses", "ma-da"]) fs.mkdirSync(path.join(DOSSIER, d), { recursive: true });
for (const [source, cible] of copies) {
  fs.mkdirSync(path.dirname(cible), { recursive: true });
  fs.writeFileSync(cible, remplir(fs.readFileSync(source, "utf8")));
  console.log(`Installé : ${path.relative(DOSSIER, cible) || cible}`);
}
