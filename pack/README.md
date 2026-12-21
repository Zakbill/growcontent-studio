# Le pack Claude

Ce que Claude Code utilise sur l'ordinateur du créateur pour monter ses vidéos, sans clé API.

- `CLAUDE.md` : copié à la racine du dossier Growcontent. Le rôle de Claude (monteur de Reels face caméra), le contrat de fichiers, les règles (lire `ma-da/DA.md`, ne jamais toucher aux rushs).
- `commands/growcontent.md` : la commande `/growcontent`, copiée dans `.claude/commands/` du dossier Growcontent. Claude passe en veille et monte tout ce qui arrive.
- `methode/` : la méthode de montage, en scripts Node (Mac et Windows) :
  - `transcrire.ts` : transcription mot à mot en local (Whisper small, transformers.js, français) ;
  - `coupes.ts` : hésitations, répétitions, faux départs (testé sur des transcriptions fictives) ;
  - `projet.ts` : `projet.json` selon la DA, validé par le contrat ;
  - `rendre.ts` et `rendu/` : rendu MP4 avec Remotion (la même composition que l'aperçu du studio), son à -14 LUFS avec ffmpeg ;
  - `monter.ts` : tout enchaîné ; `veiller.ts` : la veille de `/growcontent` ; `repondre.ts` : réponses aux demandes ;
  - `installer.ts` : installe `CLAUDE.md` et la commande dans le dossier Growcontent ;
  - `essai.ts` : essai de bout en bout sur un rush de test généré, dans un dossier temporaire.

## Essayer

```bash
npm run installer          # CLAUDE.md et /growcontent dans ~/Growcontent
npm run monter -- mon-rush.mp4   # monte ~/Growcontent/rushs/mon-rush.mp4, sans Claude
npm run essai -w pack      # essai complet sur une voix de synthèse
```

Le dossier Growcontent est `~/Growcontent`, ou celui de la variable `DOSSIER`.
