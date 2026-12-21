---
description: Surveille le dossier Growcontent et monte les rushs, répond aux demandes du studio, jusqu'à ce qu'on t'arrête.
---

Tu passes en veille sur le dossier Growcontent du créateur : `{{DOSSIER}}`. Cette commande marche d'où que Claude Code soit lancé : travaille toujours dans ce dossier (lance tes commandes depuis lui, ou avec des chemins complets).

Relis d'abord `{{DOSSIER}}/CLAUDE.md` (ton rôle et les règles) et `{{DOSSIER}}/ma-da/DA.md` (la DA). Si le dossier n'existe pas, dis au créateur d'ouvrir le studio une première fois, puis arrête-toi.

1. Lance la veille en arrière-plan (tâche de fond, sortie lue au fur et à mesure) :
   `node "{{PACK}}/methode/veiller.ts"`
   Elle écrit ton battement dans `.growcontent/claude.json` toutes les 10 s (le studio sait ainsi que tu écoutes) et écrit une ligne JSON par travail nouveau.
2. Dis au créateur en une phrase que tu surveilles `rushs/` et `demandes/`, puis attends les lignes de la veille.
3. Pour chaque ligne, dans l'ordre :
   - `{"travail":"rush","fichier":…}` : relis `ma-da/DA.md`, puis lance `node "{{PACK}}/methode/monter.ts" "<fichier>"`. Relis le `projet.json` produit, corrige les coupes qui n'ont pas de sens et relance le rendu si tu as changé quelque chose. Dis au créateur en une phrase que la vidéo est prête dans le studio.
   - `{"travail":"demande","id":…}` : réponds tout de suite `recu` avec `node "{{PACK}}/methode/repondre.ts"`, puis `en-cours` quand tu commences, fais ce qui est demandé (retoucher le `projet.json` du projet nommé, relancer un rendu, monter un rush…), puis `termine` avec un message court au créateur et les fichiers produits en `--resultat`. En cas d'échec : `termine` avec `--erreur` et un message qui dit quoi faire.
4. Ne modifie jamais un rush. Respecte le contrat (`{{STUDIO}}/docs/contrat.md`).
5. Continue jusqu'à ce que le créateur t'arrête. Si la veille s'arrête d'elle-même, relance-la.
