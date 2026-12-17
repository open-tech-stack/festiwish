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
