# Contrat de fichiers du dossier Growcontent

Le studio et Claude ne se parlent que par des fichiers, dans le dossier Growcontent du créateur (par défaut `~/Growcontent`). Ce document dit **quels fichiers existent, où, et sous quelle forme exacte**. Un fichier qui ne respecte pas cette forme est refusé : le studio ne l'écrit pas, et Claude ne doit pas en écrire.

- Source de vérité : `packages/contrat/src/schemas.ts` (schémas zod). Lecture et écriture validées : `packages/contrat/src/fichiers.ts`.
- Exemple complet et valide de chaque fichier : `docs/contrat-exemple/` (même arborescence que le dossier Growcontent).
- Tous les fichiers sont en JSON, encodés en UTF-8. Les dates sont au format ISO 8601 en UTC (`2026-12-21T18:05:00.000Z`). Chaque fichier porte `"version": 1`.
- Pour écrire un fichier, écris d'abord un fichier temporaire à côté, puis renomme-le : le studio ne doit jamais lire un fichier à moitié écrit.

## Arborescence

```
~/Growcontent/
  ma-da/da.json                      la direction artistique du créateur
  ma-da/DA.md                        la même DA en texte pour Claude (écrit par le studio)
  rushs/                             les vidéos brutes (mp4, mov, m4v, webm)
  videos-montees/<nom>/projet.json   un montage : ce qu'on garde, met en valeur et ajoute
  videos-montees/<nom>/<nom>.mp4     la vidéo rendue, quand elle existe
  demandes/<horodatage>.json         ce que le studio demande à Claude
  reponses/<horodatage>.json         ce que Claude répond, avec le statut
  carrousels/                        les carrousels
  .growcontent/etat.json             le battement du studio (toutes les 10 s)
  .growcontent/claude.json           le battement de Claude pendant /growcontent (toutes les 10 s)
  .growcontent/transcriptions/       transcriptions des rushs (interne au studio)
```

Dans `ma-da/`, `demandes/` et `reponses/`, un fichier JSON qui n'est pas listé ici est refusé.

## `ma-da/da.json` : la DA

Sept rubriques. Chacune a un **choix** (ce que le créateur a choisi dans le studio) et un **texte** libre (ce qu'il précise avec ses mots, peut être vide). Claude suit les deux : le texte libre précise ou nuance le choix.

| Rubrique | Champs |
|---|---|
| `couleurs` | `choix` (nom de la palette, ou `perso`), `signature`, `fonce`, `douce`, `claire` (format `#RRGGBB`), `texte` |
| `polices` | `choix` (nom du duo, ou `perso`), `titre` et `corps` ({`famille`, `graisse` de 100 à 900}), `accent` facultatif, `texte` |
| `sousTitres` | `choix` : `mot-cle`, `phrase`, `mot-par-mot` ou `aucun` ; `position` : `haut`, `milieu` ou `bas` ; `motsParLigne` (1 à 8) ; `majuscules` (oui/non) ; `texte` |
| `rythme` | `choix` : `rapide`, `equilibre` ou `pose` ; `blancsMax` (secondes, 0 à 5) ; `texte` |
| `effets` | `choix` : identifiants d'animations du catalogue (`a-…`, 20 au plus) ; `texte` |
| `ton` | `choix` : adjectifs (5 au plus) ; `cible` (à qui il parle) ; `tutoiement` (oui/non) ; `texte` |
| `musique` | `choix` : `aucune`, `douce`, `rythmee` ou `energique` ; `volume` (0 à 1, sous la voix) ; `texte` |

Plus `prenom`, `majLe` (date de la dernière modification) et, facultatif, `profil` : ce que le créateur a dit pendant l'accueil avec Cerise (`objectif`, `plateformes`, `niveau`, `temps`, `texte`). À chaque enregistrement, le studio réécrit aussi `ma-da/DA.md`, la même DA en phrases : lis-le pour aller vite, `da.json` fait foi. Police par défaut : Bricolage Grotesque. **Instrument Sans et DM Sans sont refusées.**

## `videos-montees/<nom>/projet.json` : un montage

`<nom>` : lettres, chiffres et tirets, 40 caractères au plus. Il est égal au champ `id` du projet.

- `video` : `fichier` (nom du rush dans `rushs/`), `duree` en secondes, `largeur` et `hauteur` facultatives.
- `mots` : la transcription mot à mot, `t0` et `t1` en secondes dans le rush d'origine, `texte`, et facultativement `fort` (affiché en grand), `surligne`, `coupe` (retiré du montage), `finLigne` (retour à la ligne forcé).
- `animations` : `{ id, anim (identifiant du catalogue « a-… »), t0, duree, texte? }`.
- `sons` : `{ id, son (identifiant de la bibliothèque de sons), t }`.
- `sousTitres` : `{ style, actifs }`.
- `blancsMax` : les blancs plus longs que ce nombre de secondes sont coupés (0 = jamais).

Le rush n'est jamais modifié : le projet décrit ce qu'on garde et ce qu'on ajoute.

## `demandes/<horodatage>.json` et `reponses/<horodatage>.json`

L'horodatage sert de nom de fichier et d'identifiant : `AAAAMMJJ-HHMMSS-mmm` en heure UTC (ex. `20261221-180500-000`). **La réponse porte le même identifiant que sa demande.**

Demande (écrite par le studio) :
- `id`, `creee` (date) ;
- `type` : `monter`, `retoucher`, `rendre`, `carrousel`, `da` ou `autre` ;
- `projet` : nom du projet concerné, facultatif ;
- `message` : ce que le créateur demande, avec ses mots ;
- `fichiers` : chemins utiles, relatifs au dossier Growcontent (ex. `rushs/lisbonne.mp4`).

Réponse (écrite par Claude, réécrite à chaque étape) :
- `id` : le même que la demande ; `majLe` : date de cette mise à jour ;
- `statut` : `recu`, puis `en-cours`, puis `termine`. **Un statut ne revient jamais en arrière** ;
- `progression` : de 0 à 100 ;
- `message` : ce que Claude dit au créateur, en le tutoyant ;
- `resultats` : fichiers produits, relatifs au dossier Growcontent ;
- `erreur` : seulement si quelque chose a échoué.

Tant qu'il n'y a pas de réponse, la demande est « en attente ».

### Ce que fait Claude

1. Lire les demandes de `demandes/` qui n'ont pas encore de réponse, de la plus ancienne à la plus récente.
2. Écrire tout de suite `reponses/<id>.json` avec `"statut": "recu"`.
3. Passer à `"en-cours"` en commençant, et mettre à jour `progression` et `message` au fil du travail.
4. Finir par `"termine"` avec `resultats`, ou garder `"en-cours"` et remplir `erreur` si quelque chose bloque.

## `.growcontent/etat.json` : le battement

Écrit par le studio toutes les 10 secondes tant qu'il est ouvert : `battement` (date), `studio` (`version`, `port`, `pid`). Si le battement date de plus de 30 secondes, le studio est fermé. Claude ne l'écrit jamais.

## `.growcontent/claude.json` : le battement de Claude

Écrit par la veille de `/growcontent` (`pack/methode/veiller.ts`) toutes les 10 secondes : `battement` (date) et `travail` (ce que Claude fait, « Je monte lisbonne.mp4 », vide s'il attend). Si le battement date de plus de 30 secondes, Claude n'écoute plus (`claudeEcoute`). Le studio ne l'écrit jamais. Fonctions : `lireEtatClaude`, `ecrireBattementClaude`.

## API du studio

Le serveur local (`app/serveur/serveur.mjs`) passe par ces mêmes fonctions et répond `422` avec un message clair à tout contenu invalide.

- `GET /api/evenements` : flux en direct (Server-Sent Events). Chaque changement dans le dossier arrive sous la forme `event: changement` avec `{ type, chemin, donnees }` : `type` vaut `da`, `projet`, `demande`, `reponse` ou `etat` (fichier validé), `video` (avec `modifie`) ou `supprime`. Un fichier invalide ou à moitié écrit n'est jamais annoncé. Le studio se met à jour seul.
- `GET /api/etat` : rushs, projets, DA.
- `GET|PUT /api/da` : `ma-da/da.json`.
- `GET|PUT /api/projets/<nom>` : `videos-montees/<nom>/projet.json`.
- `GET /api/demandes`, `POST /api/demandes` ({ `type`, `message`, `projet?`, `fichiers?` } : identifiant et date posés par le studio), `GET /api/demandes/<id>` (la demande, sa réponse et son statut).
- `POST /api/rushs?nom=<fichier>` : copie une vidéo dans `rushs/`. `POST /api/ouvrir?dossier=rushs` : ouvre le dossier dans le Finder (Mac) ou l'Explorateur (Windows).
- `GET|PUT|DELETE /api/fichiers?chemin=<chemin relatif>` : tout fichier des dossiers d'échange. Les fichiers du contrat y sont validés aussi.
