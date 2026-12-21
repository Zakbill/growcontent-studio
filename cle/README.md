# Clé de licence et ventes Systeme.io (étape 10)

Repris tel quel de l'ancien dépôt (`cloudflare/studio/functions`), **pas encore branché** : rien ici n'est déployé ni appelé par le studio. On le reprendra à l'étape 10.

## Ce qu'il y a

- `functions/api/webhook/systeme.js` : webhook Systeme.io. À chaque achat, il enregistre l'acheteur dans la base D1 et, si l'achat comprend le studio (`?p=studio`), crée une clé `GWC-XXXX-XXXX-XXXX` et l'envoie par e-mail (Resend). Protégé par `?k=WEBHOOK_KEY`.
- `functions/api/licence.js` : `POST /api/licence` {cle, appareil, nom}, appelé par le studio installé. 2 ordinateurs par clé, renvoie une autorisation signée Ed25519 valable 30 jours, vérifiable hors ligne avec la clé publique.
- `functions/api/compte/` : « Mon studio » (clé, téléchargement, ordinateurs, libérer un ordinateur). Dépend de la connexion par code e-mail (`sessionUser`), qui n'a pas été reprise : à revoir à l'étape 10.
- `functions/api/admin/` : liste des acheteurs, renvoyer / révoquer / recréer une clé (en-tête `x-admin-key`).
- `functions/_lib.js` : fonctions partagées (réponses JSON, e-mails Resend, signature, création des clés).
- `db/schema.sql`, `db/migrations/` : schéma de la base D1.
- `scripts/cles-licence.mjs` : crée la paire de clés de signature (publique écrite dans `app/serveur/licence-publique.pem`, privée affichée une fois pour Cloudflare).
- `wrangler.toml` : configuration Cloudflare Pages de l'ancien projet (nom et base D1 de l'ancien site), à adapter.

## Secrets

Jamais dans le dépôt. Ils vivent dans Cloudflare : `RESEND_KEY`, `ADMIN_KEY`, `MAIL_FROM`, `WEBHOOK_KEY`, `LICENCE_PRIVATE_KEY`. Variables simples : `SITE_URL`, `DOWNLOAD_URL`, `STUDIO_VERSION`.
