// Génère la paire de clés qui signe les licences du studio installé (à lancer UNE fois, par Carla).
//   node cle/scripts/cles-licence.mjs
// - la clé PRIVÉE s'affiche : à coller dans le secret Cloudflare LICENCE_PRIVATE_KEY, jamais dans le dépôt ;
// - la clé PUBLIQUE est écrite dans app/serveur/licence-publique.pem : elle part avec le studio installé.
import { generateKeyPairSync } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const { publicKey, privateKey } = generateKeyPairSync("ed25519");
const prive = privateKey.export({ type: "pkcs8", format: "der" }).toString("base64");
const publique = publicKey.export({ type: "spki", format: "pem" });
const cible = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "app", "serveur", "licence-publique.pem");
fs.writeFileSync(cible, publique);
console.log("\nClé publique écrite dans app/serveur/licence-publique.pem (à committer).\n");
console.log("Clé PRIVÉE, à coller dans Cloudflare (secret LICENCE_PRIVATE_KEY), puis à effacer de ton écran :\n");
console.log(prive + "\n");
