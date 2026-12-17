# Menus Circulaire

Site de menuscirculaire.ca (Next.js, hébergé sur Vercel).

- `content/semaines/` : une semaine de menus par fichier, nommé par la date du jeudi.
- `lib/semaines.ts` : les types, la semaine courante, la liste des semaines, les bannières et les totaux.
- `lib/data.ts` : le site, les forfaits et la FAQ. `lib/seo.ts` : métadonnées et fil d'Ariane.
- `app/` : les pages. `app/api/inscription` enregistre les inscriptions dans Postgres (Neon) si `DATABASE_URL` est défini.
- `public/assets/` : photos des plats et film du comptoir.

```
npm install
npm run dev
```

## Publier la semaine du jeudi

1. Copier `content/semaines/2026-12-17.ts` vers `content/semaines/AAAA-MM-JJ.ts`, la date du jeudi.
2. Remplir `slug`, `label`, `start`, `end`, `endLabel`, `people` et les 5 soupers. Chaque ligne d'épicerie porte sa
   bannière : `Maxi`, `Super C`, `IGA`, `Metro` ou `Provigo`, ou `null` si l'article reste d'un souper précédent.
3. Importer le fichier dans `content/semaines/index.ts` et l'ajouter à `semainesPubliees`.
4. `npx tsc --noEmit` et `npm run build`, puis pousser sur `main`.

Les totaux, le coût par portion et les sous-totaux par bannière sont calculés à partir des lignes : rien à additionner
à la main. La page `/semaine/AAAA-MM-JJ`, l'archive `/semaines`, les cinq pages `/epiceries/...`, la redirection
`/semaine` et le sitemap suivent tout seuls.

Garde les noms de soupers sous 45 caractères : au-delà, le titre passe à trois lignes à 390 px, ce que le design
interdit. Le titre de la page de semaine porte `h1--data`, une taille un cran plus petite qui encaisse les libellés
longs du genre « du 31 décembre au 6 janvier ».
