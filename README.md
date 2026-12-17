# Menus Circulaire

Site de menuscirculaire.ca (Next.js, hébergé sur Vercel).

- `lib/data.ts` : la semaine en cours, les recettes, les forfaits et la FAQ.
- `app/` : les pages. `app/api/inscription` enregistre les inscriptions dans Postgres (Neon) si `DATABASE_URL` est défini.
- `public/assets/` : photos des plats et film du comptoir.

```
npm install
npm run dev
```
