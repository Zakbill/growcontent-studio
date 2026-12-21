// Écrit la réponse de Claude à une demande du studio (reponses/<id>.json), validée par le contrat.
//   node pack/methode/repondre.ts <id> <recu|en-cours|termine> "<message au créateur>" [--progression 50] [--resultat videos-montees/x/projet.json]… [--erreur "…"]
// Le statut ne recule jamais : recu → en-cours → termine.
import { parseArgs } from "node:util";
import { ecrireReponse } from "@growcontent/contrat/fichiers";
import { DOSSIER } from "./outils.ts";

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { progression: { type: "string" }, resultat: { type: "string", multiple: true }, erreur: { type: "string" } },
});
const [id, statut, message = ""] = positionals;
if (!id || !statut) {
  console.error('Usage : repondre <id> <recu|en-cours|termine> "<message>" [--progression 50] [--resultat chemin]… [--erreur "…"]');
  process.exit(1);
}
const progression = values.progression !== undefined ? Number(values.progression) : statut === "termine" ? 100 : statut === "recu" ? 0 : 50;
try {
  const r = await ecrireReponse(DOSSIER, {
    version: 1,
    id,
    statut,
    majLe: new Date().toISOString(),
    progression,
    message,
    resultats: values.resultat ?? [],
    ...(values.erreur ? { erreur: values.erreur } : {}),
  });
  console.log(JSON.stringify({ ok: true, id: r.id, statut: r.statut }));
} catch (e) {
  console.log(JSON.stringify({ ok: false, erreur: (e as Error).message }));
  process.exit(1);
}
