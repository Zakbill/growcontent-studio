// Lance le studio Growcontent sur l'ordinateur du créateur : construit le studio s'il manque, puis ouvre le serveur local.
//   npm start                    → construit au besoin et ouvre http://localhost:4401
//   npm start -- --construire    → reconstruit avant de lancer
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
if (process.argv.includes("--construire") || !fs.existsSync(path.join(app, "dist", "index.html"))) {
  console.log("\n  Construction du studio…\n");
  execSync("npm run build", { cwd: app, stdio: "inherit" });
}
await import("./serveur.mjs");
