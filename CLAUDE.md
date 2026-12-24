# Menus Circulaire : instructions pour Claude Code

## Le projet

Menus Circulaire (menucirculaire.ca) transforme les rabais des circulaires d'épicerie du Québec en plans de soupers.
Chaque jeudi, l'abonné reçoit 5 soupers simples, la liste d'épicerie par magasin et le coût total.
On ne livre pas de repas : on dit quoi acheter et comment cuisiner.

- Public : familles et personnes au Québec qui veulent manger pour moins cher sans planifier.
- Concurrents directs : Planepicerie (59,99 $/an, bibliothèque de recettes) et SOSCuisine (dès 13,95 $/mois, axé santé).
- Notre angle : le plan est décidé pour toi, ajusté à ton foyer et à ton épicerie, pour 35 $ par an.

## Stack

- Next.js 16 (App Router), React 19, TypeScript strict, CSS global dans `app/globals.css` (pas de Tailwind).
- Polices : Fraunces (titres) et Figtree (texte), via `@fontsource-variable`.
- Hébergement : Vercel, projet `menuscirculaire` (compte personnel). Chaque push sur `main` déploie en production.
- Infolettre : Brevo via `BREVO_API_KEY` et `BREVO_LIST_ID` (variables Vercel). `app/api/inscription/route.ts` crée ou met à jour le contact par REST, sans SDK. Sans `BREVO_API_KEY`, l'API répond `stocke: false` et n'enregistre rien ; un refus de Brevo renvoie 502. Le client vérifie `stocke === true` avant de confirmer : il ne faut jamais remercier un abonné dont le courriel n'est pas enregistré.
- Six attributs sont écrits dans Brevo. À l'inscription : `SOURCE` (d'où vient l'abonné) et `CONSENTEMENT_LE` (date du consentement, venue du serveur, jamais d'une valeur fournie par le client). Au questionnaire : `FOYER`, `SOUPERS`, `EPICERIE` et `TEMPS`.
- `ALLERGIES` et `ALLERGIES_CONSENTEMENT_LE` existent encore dans Brevo mais ne sont plus écrits : les allergies sont passées en phase 2. Ne pas les remettre sans relire la règle plus bas.
- **Un attribut absent de Brevo est ignoré sans erreur.** L'appel réussit, la réponse est `stocke: true`, et la valeur disparaît en silence. Tout nouvel attribut doit donc exister dans Brevo avant que le code l'envoie.

Commandes : `npm install`, `npm run dev`, `npm run build`, `npx tsc --noEmit`.

## Structure

- `lib/data.ts` : la semaine en cours (`week`), les 5 recettes (`meals`), les forfaits (`plans`), la FAQ (`faq`), `money()`.
- `components/Site.tsx` : Header, Footer, Price, Steps. `components/Interactive.tsx` (client) : EmailForm, Tonight, Grocery. `components/Legal.tsx`.
- `app/` : accueil, `semaine/[slug]`, `comment-ca-marche`, `prix`, `inscription` (+ `Signup.tsx`), `sources-et-avertissement`, `confidentialite`, `conditions`, `sitemap.ts`, `robots.ts`.
- `public/assets/plats/` : photos des 5 soupers (960 x 1200, JPEG). `public/assets/world/` : film du comptoir (`scene-01.mp4` 1080p, `scene-01-mobile.mp4`) et affiches `.webp`. `public/assets/cover.jpg` (partage social), `favicon.svg`. `public/assets/logo/logo-1-ligne.svg` : logo de l'en-tête et de la page d'attente (texte déjà tracé, aucune police à charger).

## Règles de contenu (non négociables)

- Français du Québec, tutoiement, phrases courtes. Aucun tiret cadratin (—).
- Ne jamais inventer de témoignages, de nombre d'abonnés, de statistiques ni de « recommandé par des nutritionnistes ». Pas d'étiquette « Le plus choisi ».
- Le titre « nutritionniste » est réservé aux membres de l'ODNQ : ne l'utiliser que pour une personne confirmée membre.
- Toujours rappeler de lire les étiquettes. Le rappel est au pied de page, donc sur toutes les pages, plus une mention sur le chapeau de la page de semaine et des pages d'épicerie. Aucune promesse santé ou perte de poids.
- **Allergies : phase 2.** Ne rien collecter ni afficher sans validation par une personne qualifiée et sans consentement séparé. Le site ne demande aucune allergie, n'affiche aucun allergène, et ne promet nulle part d'adapter un plan aux allergies. Les données `allergenes` de `content/semaines` restent en place, dérivées des ingrédients nommés mais jamais validées : elles attendent la phase 2.
- **Pas de promesse santé implicite : sans gluten, sans lactose, intolérances, diabète, etc. restent hors du site tant que la phase 2 n'est pas validée.** Un régime nommé par préférence (végé, végane, keto, halal) reste permis ; un régime qui répond à une condition médicale, non.
- Consentement : la case de l'étape 1 n'est jamais précochée et reste obligatoire. Le questionnaire se termine sur les quatre questions, sans champ libre.
- Le courriel ne doit apparaître dans aucune URL : il voyage par `sessionStorage` entre l'inscription et le questionnaire, et il est effacé à la fin du parcours. Une adresse en chaîne de requête finit dans l'historique, les journaux et l'en-tête `Referer`.
- Prix : en dollars canadiens, « taxes en sus ». Forfaits : Gratuit ; Essentiel 35 $/an ou 11,97 $ aux 3 mois ; Sur mesure 8,99 $/mois ou 79 $/an ; tarif fondateur 29 $/an pour les 500 premiers.
- Les prix des circulaires sont des faits de la semaine : indiquer la période de validité (jeudi au mercredi) et que le prix en magasin a le dernier mot.
- Les marques d'épiceries appartiennent à leurs propriétaires : ne pas utiliser leurs logos.

## Règles de design

- Palette (tokens dans `:root`) : papier `--paper` #FBF5EC, encre `--ink` #23201C, tomate `--tomato` #C9461F (action), sauge `--sage` #2F4A3A, beurre `--butter` #F7DC86, rose `--blush` #F3DCCD, blanc `--white` #FFFFFF (fond des cartes et du champ `field-white`).
- La palette existe aussi en hexadécimal dans `palette` (`lib/data.ts`), pour le code qui ne peut pas lire une variable CSS : les effets HorizonX l'analysent et l'envoient au nuanceur WebGL. Leur passer `var(--butter)` casse l'effet. Les deux listes doivent rester identiques.
- Contraste : tomate sur papier donne 4,42:1, sous le seuil AA du texte normal. Pour du texte en tomate sur fond papier, utiliser `--tomato-dark` (5,97:1). La tomate reste bonne sur blanc (4,80:1) et comme couleur d'ornement.
- Coins arrondis (28 px les médias, boutons en pilule), champs de couleur pleine entre les sections, pas de dégradés, pas d'ombres sur les éléments au repos, pas d'emoji ni d'icônes décoratives.
- Titres de 2 lignes maximum à toutes les largeurs. Pas de petites étiquettes en majuscules au-dessus des titres. Pas de numérotation 01/02/03.
- Une seule action principale par écran : « Recevoir mes menus ».
- Accessibilité : contraste AA, focus visible, cibles de 44 px, `aria-pressed` sur les boutons-choix, `prefers-reduced-motion` respecté.
- Vérifier chaque page à 390, 768 et 1440 px : aucun débordement horizontal (les enfants de grilles ont `min-width: 0`).

## Épiceries

Lancement : Maxi, Super C, IGA, Metro, Provigo. Ensuite : Walmart, Tigre Géant, Avril. Plus tard : Costco (rabais sur 3 à 4 semaines), marchés régionaux.
Groupes : Sobeys (IGA, Tradition, Bonichoix), Loblaw (Maxi, Provigo), Metro inc. (Metro, Super C, Adonis).

## SEO

- Une page par semaine : `/semaine/AAAA-MM-JJ` (date du jeudi), avec JSON-LD `Recipe`.
- À venir : pages par épicerie (`/epiceries/maxi`, circulaire de la semaine par épicerie), pages par intention (repas pas cher, menu de la semaine économique, quoi manger cette semaine), pages par ingrédient, guides (vrais rabais, coût par portion).
- `/inscription` et `/api/` restent en `noindex` / bloqués dans `robots.ts`. Mettre à jour `sitemap.ts` à chaque nouvelle page.

## Façon de travailler

- Petites modifications, un commit par sujet, message en français.
- `npx tsc --noEmit` et `npm run build` doivent passer avant chaque push.
- Ne jamais committer de secrets (`.env*` est ignoré).

## Blogue

- Les articles vivent dans `content/blogue/` : un fichier par article, importé dans `content/blogue/index.ts`. Le modèle est dans `lib/blogue.ts`.
- Champs : `title` (titre SEO, 60 caractères environ), `h1` (titre affiché, 2 lignes maximum sur téléphone, environ 40 caractères), `description` (150 caractères), `motCle`, `categorie`, `date`, `minutes`, `image` (une photo de `public/assets/plats/`, qui a ses versions `-480.webp` et `-960.webp`), `chapeau`, `blocs`, `faq`, `lies`.
- Dans le texte : `**gras**` et `[libellé](/chemin)`. Mettre au moins 2 liens internes par article (une page de semaine, une page d'épicerie ou un autre article).
- Le bloc `{ t: "semaine" }` affiche les soupers de la semaine en cours : l'article se met à jour seul chaque jeudi.
- La page, le sitemap, le JSON-LD `BlogPosting`, `BreadcrumbList` et `FAQPage` se génèrent seuls.
- Mêmes règles de contenu que le reste du site : aucune statistique ni citation inventée, faits vérifiables ou formulés avec prudence, aucune promesse santé.
- Rythme visé : un article par semaine, sur une intention de recherche précise (ex. « idées souper pas cher », « menu semaine famille », « rabais Maxi cette semaine »).

## Images et performance

- Toute nouvelle photo de plat : JPEG 960 x 1200 qualité 74, plus deux versions WebP `-480.webp` et `-960.webp` (même nom). Utiliser `srcSet` sur les images du haut de page.
- Les effets HorizonX sont dans `components/hx/`. Ceux sous la ligne de flottaison passent par `components/hx/Lazy.tsx`, la lumière WebGL par `LightRaysLazy`. Leurs hauteurs sont réservées dans `globals.css` : les garder à jour si on change un effet.
- Les quatre fichiers de `components/hx/` portent `@ts-nocheck` : environ 2900 lignes de code importé échappent au typage, donc `npx tsc --noEmit` ne les protège pas. En toucher une ligne demande une vérification manuelle. Ne pas y ajouter de logique propre au site : l'adaptation se fait dans les composants qui les montent.
- Les effets en `ssr: false` ne rendent rien sans JavaScript. Le `noscript` de `app/layout.tsx` replie `.hx-slot` à zéro pour qu'il ne reste pas des écrans de vide. Toute nouvelle réserve de hauteur doit porter la classe `hx-slot`.
- Pas d'animation d'entrée (`rise`) sur le titre ou l'image principale d'une page : ça retarde l'affichage mesuré par Google.
