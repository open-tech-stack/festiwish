# FestiWish

Cartes de vœux animées pour **Noël** et le **Nouvel An**. Application Next.js sans backend : les données initiales sont des JSON, les créations restent dans le navigateur (localStorage + IndexedDB).

## Démarrer

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run build && npm run start
```

## Création hors période

Les périodes officielles (fuseau `Africa/Ouagadougou`) sont dans `src/data/events.json` : Noël du 25 au 26 décembre, Nouvel An du 31 décembre au 2 janvier.

Pour forcer l'ouverture en développement, crée un fichier `.env.local` (ignoré par Git) :

```bash
NEXT_PUBLIC_FORCE_CREATION_OPEN=true
```

Avant la mise en production, mets aussi `"forceCreationOpen": false` dans `src/data/configuration.json` (il est à `true` pour le développement).

## Ajouter un modèle

1. Place l'image (WebP, 1200 px max, environ 150 Ko) dans `public/images/<evenement>/<categorie>/`.
2. Ajoute l'entrée dans `src/data/templates.json` (le chemin d'image commence par `/images/…`).
3. Les JSON sont validés au démarrage : une catégorie ou une animation inconnue fait échouer le build avec un message explicite.

## Structure

```
src/app          routes (/, /noel, /nouvel-an, /explorer, /creation, /reception, /univers)
src/components   ui · layout · home · gallery · creation · reception · animations · shared · univers
src/features     logique métier (events, creations, receptions, sharing…)
src/lib          data.ts (JSON validés) · storage (repositories) · validations · utils
src/data         JSON de la bibliothèque
```

Notes : le projet utilise `cacheComponents` ; toute lecture de `searchParams` ou de la date doit rester sous `<Suspense>` ou dans un composant client.

## Liens courts, images partagées (Vercel Blob)

Les cartes partagées par lien court (`/c/<id>`) et les images personnelles envoyées sont stockées dans **Vercel Blob** (store public, variable `BLOB_READ_WRITE_TOKEN`, ajoutée automatiquement quand le store est connecté au projet).

- Sans token, l'app reste fonctionnelle : le bouton « Créer un lien court » indique que c'est indisponible et le lien long (`/reception#d=…`) reste proposé.
- **Nettoyage automatique** : quand le stockage dépasse `BLOB_MAX_MB` (700 par défaut), les plus anciens fichiers sont supprimés jusqu'à 70 % du seuil. Les fichiers de moins d'une heure ne sont jamais touchés.
- Les envois sont limités (30 liens / 12 images par 10 min et par IP, en mémoire) : pour une vraie protection, ajoute une règle de rate limit dans le Vercel Firewall.
- Aperçu WhatsApp : `/c/<id>` expose des balises Open Graph (« Une surprise t'attend, {prénom} ») sans révéler le message.
- Pense à passer `forceCreationOpen` à `false` dans `src/data/configuration.json` avant la mise en production.

## Rate limit (Vercel Firewall)

En plus de la limite en mémoire, ajoute dans **Vercel → Projet → Firewall → Custom Rules** :

| Règle | Condition | Limite |
|---|---|---|
| Envoi d'images | Request Path égal à `/api/uploads` | 10 requêtes / 10 min / IP → Deny 10 min |
| Liens courts | Request Path égal à `/api/cards` | 25 requêtes / 10 min / IP → Deny 10 min |

Choisis « Rate Limit », clé « IP Address », algorithme « Fixed Window », puis **Review Changes → Publish**.

## Médiathèque

Les images sont dans `public/images/<amour|humour|noel|nouvel-an>/N.ext` (numérotées de 1 à N). Après ajout/suppression d'images, `src/data/media.json` (dossiers + ratios) doit être régénéré. Aucun son, jamais.

## Ouverture de la création

`src/data/configuration.json` : `openWindow` ouvre la création pour **les deux fêtes** du `from` (inclus) au `until` (exclu), fuseau `Africa/Ouagadougou`. Actuellement du 19/12/2026 au 05/01/2027 inclus. Une fois la période passée, retire `openWindow` : seules les périodes normales (25 décembre ; 31 décembre → 2 janvier) ouvrent la création. `forceCreationOpen` doit rester à `false` en production.
