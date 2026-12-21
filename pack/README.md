# Le pack Claude

Ce que Claude Code utilise sur l'ordinateur du créateur pour monter ses vidéos, sans clé API.

- `CLAUDE.md` : copié à la racine du dossier Growcontent. Le rôle de Claude (monteur de Reels face caméra), le contrat de fichiers, les règles (lire `ma-da/DA.md`, ne jamais toucher aux rushs).
- `commands/growcontent.md` : la commande `/growcontent`, installée au niveau utilisateur (`~/.claude/commands/`, sur Mac comme sur Windows) : elle marche d'où que Claude Code soit lancé et retrouve seule le dossier Growcontent. Claude passe en veille et monte tout ce qui arrive. L'installation du produit (étape 11) fera la même chose que `npm run installer`.
- Ces commandes se lancent dans **Claude Code** (Terminal : `cd ~/Growcontent && claude`, puis `/growcontent`, ou l'onglet Code de l'app). Le chat de l'app Claude ne lit pas ces commandes.
- `methode/` : la méthode de montage, en scripts Node (Mac et Windows) :
  - `transcrire.ts` : transcription mot à mot en local (Whisper small, transformers.js, français) ;
  - `coupes.ts` : hésitations, répétitions, faux départs (testé sur des transcriptions fictives) ;
  - `projet.ts` : `projet.json` selon la DA, validé par le contrat ;
  - `rendre.ts` et `rendu/` : rendu MP4 avec Remotion (la même composition que l'aperçu du studio), son à -14 LUFS avec ffmpeg ;
  - `monter.ts` : tout enchaîné ; `veiller.ts` : la veille de `/growcontent` ; `repondre.ts` : réponses aux demandes ;
  - `installer.ts` : installe `CLAUDE.md` dans le dossier Growcontent et la commande au niveau utilisateur ;
  - `essai.ts` : essai de bout en bout sur un rush de test généré, dans un dossier temporaire.

## Essayer

```bash
npm run installer          # CLAUDE.md dans ~/Growcontent, /growcontent dans ~/.claude/commands
npm run monter -- mon-rush.mp4   # monte ~/Growcontent/rushs/mon-rush.mp4, sans Claude
npm run essai -w pack      # essai complet sur une voix de synthèse
```

Le dossier Growcontent est `~/Growcontent`, ou celui de la variable `DOSSIER`.
