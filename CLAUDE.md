# Growcontent Studio

Réponds et écris en français. Dans les textes de l'interface, on tutoie le créateur.

## Le produit

- Pour les créateurs qui parlent face caméra et publient des vidéos courtes (Reels, TikTok, Shorts) de 1 min 30 au plus.
- Claude (Claude Code, sur l'ordinateur du créateur) fait le montage en local, **sans clé API** : il utilise l'abonnement Claude du créateur.
- Le studio sert à **voir et retoucher** ce que Claude a monté. Il tourne en local (http://localhost:4401), rien n'est hébergé.
- Le studio et Claude échangent uniquement par des **fichiers** dans le dossier Growcontent du créateur (par défaut `~/Growcontent`) :
  - `ma-da/` : la direction artistique (`da.json`, et `DA.md`, la même en texte pour Claude) ;
  - `rushs/` : les vidéos brutes ;
  - `videos-montees/` : les vidéos rendues ;
  - `demandes/` : ce que le studio demande à Claude ;
  - `reponses/` : ce que Claude répond ;
  - `carrousels/` : les carrousels ;
  - `.growcontent/` : données internes (battement du studio, transcriptions).

## Expérience voulue (décision de Zak, 21 déc. 2026)

Le créateur doit avoir l'impression de **créer sa vraie DA** et d'**entrer dans son propre espace**, configuré pour lui. D'où l'accueil en conversation avec Cerise (la mascotte, `app/public/mascotte-cerise.webp`) : elle pose quelques questions, puis annonce ce qu'elle fait (« Je prépare ton studio », « Je configure ta charte graphique »…) avant d'ouvrir le studio personnalisé. Ce que le créateur choisit pendant l'accueil est écrit dans `ma-da/` et sert ensuite à Claude. Code : `app/src/accueil/` (conversation, aperçu téléphone, préparation). « Ma charte » dans l'en-tête résume la DA et rouvre les blocs avec « Modifier ma DA ».

## Structure du dépôt (npm workspaces)

- `app/` : le studio (Vite + React 19 + Tailwind 4 + Remotion 4.0.550, composants dans `src/ui/`, sons dans `public/sons/`) et son serveur local `app/serveur/` (sert le studio, les vidéos et une petite API de lecture/écriture des fichiers du dossier Growcontent).
- `packages/catalogue/` : seule source des palettes, polices, effets, animations et sons.
- `packages/contrat/` : le contrat de fichiers du dossier Growcontent (schémas zod, lecture et écriture validées). Lis `docs/contrat.md` avant de lire ou d'écrire un fichier du dossier.
- `pack/` : le pack Claude (voir `pack/README.md`) : CLAUDE.md du créateur, commande `/growcontent`, méthode de montage en scripts Node (transcription locale, coupes, `projet.json`, rendu Remotion à -14 LUFS). Le rendu réutilise `app/src/Montage.tsx` : ce que montre le studio est ce qui est rendu. Points à reprendre plus tard : `docs/a-revoir.md`.
- `cle/` : clé de licence et ventes Systeme.io sur Cloudflare (étape 10). Repris de l'ancien dépôt, pas encore branché.
- `site/` : page de vente (étape 13).
- `docs/` : documentation.

Le studio sort sur Mac et Windows dès la V1 : chemins toujours construits avec `path` et `os.homedir()`, jamais de « / » écrit en dur ; la CI tourne sur les deux systèmes.

Commandes : `npm install`, `npm start` (studio sur http://localhost:4401), `npm run dev`, `npm run installer` (CLAUDE.md dans le dossier Growcontent, commande `/growcontent` dans `~/.claude/commands/`), `npm run monter -- <rush>`, `npm run typecheck`, `npm test` (Vitest). Une GitHub Action lance typecheck, tests et build à chaque push, sur macOS et Windows.

## Secrets

Aucune clé ni secret dans le dépôt, jamais (il est public). Les secrets de Cloudflare vivent dans Cloudflare. La clé de licence Prestige UI Pro est dans Infisical, **jamais dans le dépôt**.

## Règles de design

- Composants : uniquement shadcn/ui et Prestige UI (registre shadcn `@prestige`).
- Police de l'interface : Bricolage Grotesque (auto-hébergée, `@fontsource-variable/bricolage-grotesque`), et elle seule : pas de monospace ni de police système, chemins et chiffres compris.
- Jamais de texte en majuscules : ni titres, ni libellés, ni boutons (pas de capitales espacées). On écrit en casse normale.
- Interdits : les polices Instrument Sans et DM Sans ; les pastilles et petits points de couleur pour signaler un état ; le texte isolé hors d'un contrôle ou d'un panneau.
- Minimaliste et premium, « comme un outil Apple ». Une seule action principale par écran.
- Couleur cerise `#9E1B32` pour les actions uniquement.
- Thème sombre par défaut : fond `#1C1B1F`, panneaux `#27262B`.
- Les polices et couleurs de la DA du créateur ne servent qu'à la vidéo, jamais à l'interface.
