# Studio Growcontent (`app/`)

Le studio tourne sur l'ordinateur du créateur (rien n'est hébergé). Claude monte les vidéos ; le studio sert à les voir et à les retoucher.

- Lancer : `npm start` à la racine (construit au besoin, puis ouvre http://localhost:4401).
- Développer : `npm run dev` (Vite sur 4401 + API locale sur 4402).
- Dossier de travail : variable `DOSSIER` (par défaut `~/Growcontent`).
- Stack : Vite + React 19 + Tailwind 4, aperçu en direct avec Remotion 4.0.550 (`src/Montage.tsx`). Composants shadcn/ui dans `src/ui/`.
- Données partagées : `@growcontent/catalogue` (effets, animations, palettes, polices, sons). Sons dans `public/sons/`.

## Serveur local (`serveur/`)

- `serveur.mjs` : studio sur `/`, rushs sur `/media/<fichier>`, vidéos montées sur `/videos/<fichier>`, et l'API :
  - `GET /api/etat` : vidéos du dossier `rushs/`, projets, DA (`ma-da/ma-da.json`) ;
  - `GET|PUT /api/projets/<id>` : projets de montage (`.growcontent/projets/`) ;
  - `GET|PUT /api/transcription?fichier=` : transcriptions (`.growcontent/transcriptions/`) ;
  - `GET|PUT|DELETE /api/fichiers?chemin=` : lire, lister, écrire ou supprimer un fichier des dossiers d'échange (`ma-da/`, `rushs/`, `videos-montees/`, `demandes/`, `reponses/`, `carrousels/`, `.growcontent/`), sans pouvoir en sortir.
- `lancer.mjs` : construit `dist/` s'il manque, puis lance le serveur.
- La clé de licence n'est pas vérifiée pour l'instant (étape 10, voir `cle/`).
