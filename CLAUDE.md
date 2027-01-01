# CLAUDE.md — Qurbaniya

> Dernière mise à jour : 2026-12-17 (audit complet + préparation de l'édition 2027)

## Projet

**Qurbaniya** — plateforme de sacrifice en ligne pour l'Aïd al-Adha : le client commande, le sacrifice est accompli en son nom à Madagascar, il reçoit une vidéo nominative.

- **Stack :** Next.js 16 (App Router, Turbopack) · React 19 · TypeScript strict · Tailwind CSS 3.4 · Framer Motion
- **Services :** Supabase (Postgres, Auth, Storage) · Stripe Checkout · Resend (emails) · Whapi.Cloud (WhatsApp) · Vercel (hébergement, crons, analytics)
- **Domaines :** `https://qurbaniya.fr` (français, admin, emails) et `https://qurbaniya.com` (autres langues), une fois `NEXT_PUBLIC_INTL_URL` renseignée dans Vercel. Un seul projet, une seule base.
- **Langue :** français, vouvoiement obligatoire dans tout le site. Parcours complet aussi en anglais (`/en`) et en arabe (`/ar`, de droite à gauche) : accueil, commande, suivi, emails. Landings et blog traduits en `es`, `tr`.
- **Dépôt GitHub public** : ne jamais pousser un correctif de sécurité qui dépend de la base avant d'avoir appliqué la migration en production.

---

## État au 2026-12-17

- L'édition 2026 est terminée (300 moutons, complet). 
- Le code est passé à l'édition 2027 : 140 €, ouverture le 15 mars 2027, Aïd le 16 mai 2027 (**date provisoire**, à confirmer ~10 jours avant). Le site affiche « pas encore ouvert » et collecte la liste d'attente 2027.
- Le stock 2027 est créé en production (ligne `inventory` 2027, 500 moutons) : le site ouvrira seul le 15 mars 2027. L'annonce d'ouverture, elle, s'envoie à la main depuis `/admin/waitlist`.

### Reste à faire

- Décisions produit en attente : vidéo pour le destinataire d'un cadeau, numérotation stable des étiquettes.
- Relecture juridique des CGV (article 7) et de la politique de confidentialité.

---

## Passer à l'édition suivante

1. Mettre à jour les 5 valeurs du bloc « ÉDITION EN COURS » de `lib/constants.ts` (`CURRENT_YEAR`, `AID_HIJRI_YEAR`, `AID_DATE`, `ORDER_CUTOFF_DATE`, `BOOKING_START_DATE`) et `PRICE_AMOUNT` si le prix change. Remettre `AID_DATE_CONFIRMED` à `false`.
   Faisable des mois à l'avance : aucune commande n'est acceptée avant `BOOKING_START_DATE`.
2. Créer la ligne `inventory` de la nouvelle année dans Supabase. **Sans cette ligne, le site reste fermé** (liste d'attente), même après la date d'ouverture. Avec elle, il ouvre seul à la date prévue.
3. Figer la date de l'édition qui se termine dans `PAST_AID_DATES` (`lib/stripe-analytics.ts`).
4. Blog : les pages à adresse permanente (`/blog/prix-mouton-aid`, `/blog/reserver-mouton-aid` en français seulement) se mettent à jour sur place, sans créer de nouvelle URL. Relever de nouveaux prix sourcés, changer la date de mise à jour et la fourchette de `lib/market-prices.ts`. Pages de dates (`/blog/date-aid-al-adha`, `/blog/tabaski`, `/blog/jour-arafat`) : elles suivent `lib/constants.ts` ; relire les passages propres à l'année, et remplacer « prévu » par « confirmé » quand la date officielle est annoncée. Guides religieux et calendaires (Ramadan, dix premiers jours, jours du sacrifice, prière, étranger, famille, défunt, cheveux et ongles, âge, don ou sacrifice) : dans les cinq langues, `components/blog/guides/more/<langue>.ts` ; cinq d'entre eux ont leur version française dans `app/(fr)/blog/<slug>/page.tsx`. Modifier toutes les langues ensemble. Sources dans `lib/fiqh-sources.ts`, toute affirmation religieuse est vérifiée dans la source citée avant publication, et les divergences entre écoles sont signalées. Chaque année : `RAMADAN_START_ISO` et `EID_FITR_ISO` (`lib/aid-dates.ts`), `RAMADAN_SUNSETS` et `EID_SUNRISES` (`components/blog/guides/shared.ts`), les tableaux de plusieurs années, et la date de mise à jour des cartes dans `lib/blog-fr.ts`. Dans `don-association-sacrifice-aid`, relire aussi les taux et plafonds fiscaux sur la fiche F426 de Service-Public. Les autres versions traduites (en, es, ar, tr) reprennent les mêmes faits dans `components/blog/guides/<langue>.ts` : modifier les deux ensemble. Les textes du menu, du pied de page et des formulaires sont dans `lib/ui-strings.ts`.
5. Pages villes : remplacer les abattoirs de l'année passée (`local` dans `lib/cities.ts`) par la liste publiée par la préfecture, avec sa source et sa date. Sans source, retirer la ville et ajouter sa redirection : une page ville sans information propre est un abus aux yeux de Google (« doorway pages »). Page Belgique (`app/(fr)/mouton-aid-belgique`) : relire les règles des trois régions et leurs sources, surtout Bruxelles (fin de l'abattage à Anderlecht annoncée pour fin 2028) et la Wallonie (interdiction à domicile annoncée). Pages Suisse et Québec : relire aussi les règles, les sources et le prix cité.
6. Une fois le site ouvert, envoyer l'annonce d'ouverture depuis `/admin/waitlist` (liste d'attente, puis clients des éditions précédentes), puis les rappels J-30, J-10 et J-3 depuis le même écran. L'envoi est bloqué tant que les réservations sont fermées, et chaque rappel hors de sa période (`lib/announcements.ts`).
7. Messages aux clients, depuis `/admin/messages` : vérification du nom (J-25 à J-10), date confirmée (après avoir passé `AID_DATE_CONFIRMED` à `true`), début des sacrifices (quand l'équipe sur place le dit), vidéo en attente (J+3 à J+14).

Tout le reste en est dérivé : libellés de dates, année affichée, emails, WhatsApp, référence de commande, JSON-LD, pages villes, landings traduites.

---

## Architecture

```
app/
  (fr)/             Layout racine français ; contient tous les dossiers ci-dessous sauf api/, auth/ et en/ es/ ar/ tr/
  (marketing)/      Accueil, /impact, /qui-sommes-nous, /cgv, /confidentialite, /mentions-legales
  (shop)/           /commander, /confirmation, /ma-commande/[orderId], /ma-video
  (account)/        /login (magic link), /mes-commandes
  admin/            Dashboard (sélecteur d'édition ?saison=), analytics, vidéos, avis, liste d'attente
  avis/  faq/  unsubscribe/  blog/
  en/ ar/           Parcours complets : (home), (shop) order, confirmation, my-order, my-video, (blog)
  es/ ar/ tr/       Landings et blog traduits, chacun avec son layout racine (langue de <html>)
  mouton-aid-<ville>/   4 pages villes ayant leur liste d'abattoirs sourcée (les autres redirigent vers /blog/reserver-mouton-aid, next.config), plus 3 pages pays : belgique, suisse, quebec (trame commune : `components/sections/CountryLanding.tsx`)
  api/
    orders/            Création de commande + session Stripe, by-session, video, resend-confirmation
    stripe/webhook/    Paiement confirmé ou expiré (idempotent, rejoué par Stripe en cas d'échec)
    cron/              daily-check (7h UTC), abandoned-cart (chaque heure de 6h à 20h UTC, une entrée par heure), aid-reminder (10h), review-requests (11h) — vercel.json
    admin/             Relances, annonce d'ouverture, étiquettes PDF, vidéos, remboursements, affiliés, avis
    waitlist/  referral/validate/  inventory/  track/  avis/  unsubscribe/  account/orders/

components/
  sections/  ui/  layout/  forms/  admin/  seo/  blog/  providers/  analytics/

lib/
  constants.ts        Source unique : édition en cours, dates, prix, stats, WhatsApp
  booking.ts          Source unique de l'état des réservations (upcoming, open, soldout, closed)
  stock.ts            Source unique des messages de rareté (dérivés du stock réel)
  admin.ts, admin-guard.ts   Liste blanche admin (ADMIN_EMAILS) et garde des pages /admin
  rate-limit.ts       Limite de débit partagée (table rate_limit_hits) avec repli en mémoire
  resend.ts           Emails (les échecs d'envoi lèvent une erreur)
  whatsapp.ts         Messages WhatsApp (Whapi)
  referral.ts, self-promo.ts   Avoir des parrains 2026 (seule remise restante)
  announcements.ts    Annonce d'ouverture et rappels J-30, J-10, J-3 : destinataires, périodes d'envoi, anti-doublon (table announcement_sends)
  order-messages.ts   Messages de suivi aux clients : destinataires, périodes, anti-doublon (table order_message_sends)
  whatsapp-cloud.ts   Vidéos par l'API officielle de Meta (voir docs/whatsapp-meta.md)
  sitemap-entries.ts, indexnow.ts   Plan du site, et pages modifiées signalées à Bing chaque matin (cron daily-check)
  video-link.ts       Lien personnel signé vers « Ma vidéo »
  alerts.ts           Alertes de panne aux admins (table ops_alerts, un message par problème)
  order-status.ts     Étapes de suivi d'une commande
  stripe.ts, stripe-analytics.ts
  site.ts             Les deux domaines : adresse de chaque langue et redirections (appelées par proxy.ts)
  i18n.ts             Langues, slugs de blog traduits, articles réellement publiés, adresses du parcours (localePath)
  og.ts               Balises de partage (og) : à utiliser dans chaque `metadata`, sinon la page perd son image
  translate.tsx, messages/   Traduction du parcours : la clé est le texte français (en.ts, ar.ts pour les pages, emails-en.ts, emails-ar.ts pour les emails)
  supabase/           client.ts (navigateur), server.ts (session + service role), queries.ts

supabase/migrations/  0001 → 0035, source de vérité du schéma
scripts/              qa-check.js, dev-test.sh et stripe-test-forward.mjs (environnement de test) + scripts d'envoi ponctuels de l'édition 2026
proxy.ts              Garde /mes-commandes et /admin, intercepte ?code= (magic link), pose le cookie d'affiliation
```

### Variables d'environnement

```
NEXT_PUBLIC_SUPABASE_URL  NEXT_PUBLIC_SUPABASE_ANON_KEY  SUPABASE_SERVICE_ROLE_KEY
STRIPE_SECRET_KEY  STRIPE_WEBHOOK_SECRET
RESEND_API_KEY  WHAPI_TOKEN  ALERT_WHATSAPP_TO (facultatif : secours des alertes)
WHATSAPP_TOKEN  WHATSAPP_PHONE_NUMBER_ID  WHATSAPP_APP_SECRET  WHATSAPP_VERIFY_TOKEN (API de Meta, vides tant qu'elle n'est pas activée)
CRON_SECRET  UNSUBSCRIBE_SECRET
ADMIN_EMAILS  ANALYTICS_TEST_EMAILS
NEXT_PUBLIC_BASE_URL  NEXT_PUBLIC_INTL_URL (production seulement : domaine des langues étrangères)
```

Le fichier `.env.local` de développement pointe sur la **base de production** : ne pas déclencher en local les crons, le webhook, les envois d'emails ou une vraie commande.

### Environnement de test

Pour répéter une commande, un remboursement ou un cron sans toucher à la production :

```bash
npm run dev:test              # site sur http://localhost:3100, base « Qurbaniya test » + Stripe en mode test
npm run stripe:test-forward   # dans un second terminal : relaie les événements Stripe de test vers le webhook local
```

- **Session cloud** : `npm run test:cloud` crée une base locale à partir de `supabase/migrations` et écrit `.env.test.local`, sans clé Supabase ; puis `npm run dev:test`. La clé Stripe de test s'enregistre comme « network secret » sur `api.stripe.com`, jamais dans un fichier. Les emails de connexion arrivent sur `http://127.0.0.1:54324`. Limite : les vidéos ne se lisent pas dans la page, la CSP n'autorise que le stockage de production.
- Les valeurs sont dans `.env.test.local` (ignoré par git, modèle : `.env.test.example`).
- `scripts/dev-test.sh` refuse de démarrer si la base est celle de production ou si la clé Stripe n'est pas une clé de test, et empêche `.env.local` de fournir la moindre valeur.
- Le projet Supabase de test (`nirhoyjqjmrtdqenqlcp`) doit recevoir chaque nouvelle migration en même temps que la production. Sur l'offre gratuite, il se met en pause après une semaine sans activité : le réactiver depuis le dashboard.
- `RESEND_API_KEY` et `WHAPI_TOKEN` vides : les envois échouent sans bloquer la commande.

---

## Règles métier à connaître

- **Saison** : chaque commande porte `orders.season`. Crons, relances, broadcasts, étiquettes, vidéos et dashboard filtrent sur la saison, jamais sur l'année civile.
- **Stock** : table `inventory` par année. Le passage en `paid` et la réservation des places se font dans une seule transaction (RPC `mark_paid_and_reserve`).
- **Base** : toutes les tables ont la RLS activée. Seules deux policies existent : lecture publique de `inventory` et lecture de ses propres commandes dans `orders`. Tout le reste passe par le service role côté serveur. Toute nouvelle table active la RLS dans sa migration ; toute nouvelle fonction `SECURITY DEFINER` retire le droit d'exécution à `public`, `anon`, `authenticated`.
- **Remboursement** : depuis `/admin` ou depuis Stripe (webhook `charge.refunded`, à garder abonné côté Stripe). Seul un remboursement intégral passe la commande en `refunded`, libère ses places et envoie un email au client (`lib/refund-notice.ts`, un seul envoi).
- **Alertes de panne** : `alertAdmins()` (`lib/alerts.ts`) écrit aux `ADMIN_EMAILS`, sans jamais lever. Toute nouvelle tâche automatique passe par `withCronAlert`. Le cron `daily-check` compare Stripe et la base sur 72 h ; il signale, il ne corrige pas.
- **N° d'étiquette** : `orders.label_number`, attribué une fois par un trigger au passage en `paid`, jamais recalculé ni réattribué. C'est lui qui relie une vidéo à son client.
- **Provenance** : `orders.traffic_source` et `traffic_campaign` (`lib/traffic-source.ts`) disent d'où vient chaque commande ; mêmes colonnes dans `waitlist` pour les inscrits. Toute publicité porte `utm_source` et `utm_campaign`.
- **Suivi** : « Sacrifice effectué » n'est jamais déduit de la date ni du paiement : il faut la vidéo de chaque mouton (`lib/order-status.ts`).
- **Cadeau** : le nom de l'acheteur n'est jamais proposé comme nom à prononcer ; le client l'indique lui-même.
- **Urgence** : rouge, triangle et mentions de rareté seulement quand `lib/stock.ts` les justifie, réservations ouvertes.
- **Monnaie** : le prix de référence est en euros, partout (base, webhook, remboursements). Hors zone euro, `components/ui/LocalPrice.tsx` affiche un équivalent indicatif selon le pays (`lib/local-currency.ts`, taux BCE puis jeu de données libre) et Stripe propose de payer dans la monnaie locale (`adaptive_pricing`), frais de change à la charge du client. N'ajouter un pays à la liste qu'après l'avoir vu sur une page de paiement de test.
- **Bulle WhatsApp** : sur mobile, elle s'efface devant tout bouton marqué `data-main-action` (`lib/use-submit-in-view.ts`). Marquer ainsi chaque nouveau bouton d'envoi.
- **Accueil** : le propriétaire tient au design actuel (essai d'un autre premier écran retiré, #228 et #230). Ne pas le refondre sans lui montrer d'abord l'avant et l'après.
- **Choix du propriétaire** : à la fin de chaque lot visible, lui montrer plusieurs versions en images. Il choisit, et rien n'est mis en ligne avant.
- **WhatsApp** : aucune vidéo n'y part sans `orders.whatsapp_consent` (case du formulaire, jamais cochée d'avance). L'email part toujours et reste la preuve d'envoi.
- **Annulation** : remboursement intégral tant que le sacrifice n'a pas eu lieu (même règle dans la FAQ, les CGV et le JSON-LD).
- **Garantie vidéo** : sans vidéo `VIDEO_GUARANTEE_DAYS` jours après l'Aïd, remboursement intégral, mouton par mouton (FAQ fr/en/ar, formulaire, CGV article 7). C'est un engagement : vérifier dans `/admin` les vidéos manquantes avant cette date.
- **Aucune remise** : depuis l'édition 2027, ni parrainage, ni code promo, ni offre de fidélité. Seule exception, pour tenir l'engagement pris en 2026 : un client qui a parrainé au moins un client payant en 2026 a un avoir de 20 € sur sa commande 2027 en saisissant son propre code, une seule fois (`lib/referral.ts`, `lib/self-promo.ts`). Ne pas réintroduire de geste commercial.
- **Rendu** : il y a un layout racine par langue (`components/layout/RootShell.tsx` porte le `<html>` commun). Les pages publiques sont pré-rendues et régénérées toutes les 5 minutes au plus ; ne pas lire `headers()` ou `cookies()` dans un layout, cela rendrait tout dynamique.
- **Impact** : 30 repas et 5 familles par mouton (`MEALS_PER_SHEEP`, `FAMILIES_PER_SHEEP`).
- **Deux domaines** : ne jamais écrire `https://qurbaniya.fr` devant une page qui peut être traduite. Lien : `usePath()` ou `localeHref`. Adresse complète (email, balise) : `localeUrl` ou `siteUrl`. Les pages en français pour la Belgique, la Suisse ou le Québec restent sur le .fr. Vider `NEXT_PUBLIC_INTL_URL` et redéployer ramène tout sur le .fr.
- **Langue de la commande** : `orders.locale` (fr par défaut, en, ar). Elle décide de la langue de tous les emails et WhatsApp de la commande. Pour la liste d'attente, c'est le préfixe de `source` (`en_…`, `ar_…`).
- **Textes du parcours** : accueil, commande, suivi et emails partagent les mêmes composants en français, en anglais et en arabe. Changer un texte français, c'est changer la clé : modifier aussi `lib/messages/` (`en.ts` et `ar.ts`, ou `emails-en.ts` et `emails-ar.ts`), sinon la compilation échoue. Les messages passés par `t.loose` (validation, erreurs d'API) ne sont pas vérifiés. Les FAQ traduites sont dans `lib/faq-en.ts` et `lib/faq-ar.ts` : modifier les trois ensemble.
- **Arabe** : dans les composants partagés, utiliser les classes logiques (`ms-`, `pe-`, `start-`, `text-start`), jamais `ml-` ou `left-`. Dans les emails, `mirrorStyles` (`lib/resend.ts`) inverse gauche et droite. Chiffres latins, et tournures sans accord du nombre (« العدد: 3 »). La page de paiement Stripe n'existe pas en arabe : elle suit la langue du navigateur.
- **Étiquettes en arabe** : `lib/labels/arabic-text.tsx` dessine les noms arabes, que `@react-pdf` ne sait pas composer. Ne pas repasser par `Font.register`.

---

## Conventions de code

- **Imports :** alias `@/` pour la racine.
- **Composants :** fonctionnels, TypeScript strict, pas de `any`.
- **Styling :** Tailwind, couleurs dans `tailwind.config.ts` (voir `STYLE_GUIDE.md`).
- **Formulaires :** React Hook Form + Zod (`lib/validations.ts`).
- **Animations :** Framer Motion, variants dans `lib/animations.ts`. Autorisé : fade, slide, scale, blur. Interdit : bounce, rotate, shake.
- **Icônes :** Lucide React.
- **Ne jamais écrire en dur** dans un composant : une année, une date, le prix, un chiffre de stock ou d'ancienneté. Tout vient de `lib/constants.ts` et `lib/stock.ts`.
- **Référencement** : priorité à ceux qui veulent déléguer leur sacrifice (accueil, FAQ, `/blog/sacrifice-aid-en-ligne-comment-ca-marche`), pas au volume. Ne pas créer une page par variante de mot-clé ; ajouter plutôt du vécu (photos, chiffres, preuves) aux pages existantes.
- **Honnêteté** : n'afficher que ce qui est vérifiable. Pas de fausse urgence, pas de chiffre approximé, pas de taux de satisfaction non mesuré. L'ancienneté s'écrit « depuis {SERVICE_SINCE_YEAR} » (année du nom Qurbaniya). Le total « +{STATS.sacrificesCompleted} sacrifices » compte aussi les éditions faites avant 2025 par la même équipe sous un autre nom : toujours écrire « par notre équipe ».
- **Ton :** vouvoiement, chaleureux, respectueux. Signature des emails et du SAV : « L'équipe Qurbaniya », jamais un prénom.

---

## Commandes

```bash
npm run dev      # Serveur de dev (localhost:3000)
npm run build    # Build de production
npm run lint     # ESLint (eslint .)
npm run qa       # QA automatisé (unicode, images, console, env, liens)
```

Vérification minimale avant une PR : `npx tsc --noEmit`, `npm run lint`, `npm run build`.

---

## Historique

1. **Sprints 1-6 (mars 2026)** — site, tunnel de commande, blog SEO, QA.
2. **Sprint 7 (avril 2026)** — mise en production, dashboard admin, analytics maison.
3. **Avril-juin 2026** — édition 2026 : parrainage, affiliés, multi-moutons, vidéos nominatives, liste d'attente, landings traduites.
4. **Décembre 2026** — audit complet : année dynamique (#172), sécurité (#173, #176), préparation du changement d'édition (#174), honnêteté et textes légaux (#175), nettoyage et SEO.
