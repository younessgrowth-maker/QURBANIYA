# 🤝 SESSION HANDOFF — Qurbaniya (brief de passation)

> Fichier de continuité pour reprendre le travail depuis une autre session
> (ex : session CLI pilotée à distance depuis le téléphone via Remote Control).
> Lis ce fichier en entier, puis confirme à Youness que tu as le contexte.

## 👤 Qui / contexte
- **Youness** (compte Claude Max), solo dev sur **Qurbaniya** — service de sacrifice (qurbani) en ligne pour l'Aïd al-Adha, sacrifices réalisés à **Madagascar** par le **Cheikh Chamsouddin**.
- Stack : **Next.js 14 App Router**, **Supabase** (Postgres), **Stripe Live**, **Resend** (emails), Vercel (hosting). Repo : `github.com/younessgrowth-maker/QURBANIYA`.
- Langue : français, tutoiement. Préférences : commits/push/PR seulement si demandé explicitement (repo partagé). Reverts littéraux ("remet comme avant" = strict).
- Société éditrice : **Y&Y** (SASU, RCS Evry 105 127 153, capital 1€, président Youness Mohamed EL YACOUBI). Infos centralisées dans `lib/legal.ts`.

## 📊 Saison Aïd 2026 — bilan (à date 30/05/2026)
- **294 commandes payées** (283 clients uniques), **300 moutons**, CA **~41 160 €**, conversion 94%.
- **294/294 vidéos livrées** — saison de livraison TERMINÉE.
- Parrainage : 49 filleuls / 35 parrains / 16,7% des ventes (système qui MARCHE, ne pas supprimer).
- **Aïd 2025** (1ère édition) : 93 clients / 102 moutons / 13 260 € (prix 130€). Vérifié depuis `customers_export-3.csv`.

## 🎬 Workflow livraison vidéos (J-day)
- Admin `/admin/videos` : drag-drop des vidéos → OCR Tesseract lit le N° sur l'étiquette → match avec la commande. Fallback : si le fichier est nommé `N°XXX.mp4`, match direct par filename (plus fiable).
- Bouton "Vider" pour corriger un mauvais upload (PR #143).
- Clic "Envoyer l'email" → `sendVideoDelivery` (Resend) part automatiquement.
- ⚠️ **WhatsApp shadow-banné** (Whapi + envois manuels). Reprendre les envois WA lentement (1 toutes les 5-10 min). Email = canal principal fiable.

## 📧 Scripts d'emailing (dossier `scripts/`)
**Lancement** : les scripts lisent `process.env`, donc charge `.env.local` avec le flag Node :
```bash
node --env-file=.env.local scripts/<nom>.mjs            # dry-run
node --env-file=.env.local scripts/<nom>.mjs --send     # envoi réel
```
(Node 24 supporte `--env-file`. `.env.local` contient déjà les clés Supabase + Resend.)
Pattern commun : dry-run par défaut, `--send` pour envoyer réellement, `--only x@y` pour tester, log dans `scripts/.logs/`.
- `send-aid-day-status.mjs` — point J-day midi
- `send-aid-day-evening.mjs` — "vidéo arrive demain matin" (filtre video_sent=false)
- `send-aid-day3-distribution.mjs` — "villages reculés"
- `send-sacrifices-done.mjs` — "votre sacrifice est accompli"
- `send-merci-final.mjs` — mail de clôture (merci + excuses + impact + avis Google + code parrainage perso) → **déjà envoyé aux 283**
- `generate-wa-send-html.mjs` — génère un HTML d'envoi WhatsApp manuel. Options : `--since DATE`, `--unsent-only`, `--from N --to N`, `--output PATH`.

## 🌐 Page /impact (Nos actions)
- `app/(marketing)/impact/page.tsx` — preuve sociale : distribution Aïd 2026 (4 photos + 2 vidéos) + section Aïd 2025 (1 photo + 1 vidéo, stats 93 familles / 102 sacrifices).
- Médias hébergés sur **Supabase storage bucket public `impact`** (`2026/` et `2025/`).
- Lien "Nos actions" dans le header (`components/layout/Header.tsx`), dans le sitemap.

## ✅ Fait récemment (PRs mergées #138 → #152)
Pages légales Y&Y activées, FAQ rasage/ongles + mouton tropical, section avis Google (retiré les témoignages internes), page /impact, migration Stripe vers société Y&Y.

## 🎟️ Promo "retour client" 2027 (self-promo) — codé, à activer
Système livré (migration `0021_self_promo.sql` + `lib/self-promo.ts`) : le **propre code de parrainage** d'un client devient une promo sur SA commande de l'édition suivante.
- Activité saison N → promo en N+1 : a commandé = **10€**, a amené ≥1 filleul payant = **20€** (remplace le 10€). Usage **unique** par saison, **uniquement** l'an suivant. Renouvellement auto (recalculé chaque édition).
- Le rôle filleul du code (−15€ quand un AUTRE l'utilise) reste inchangé.
- **À faire pour activer en 2027** : (1) exécuter la migration `0021_self_promo.sql` dans Supabase SQL Editor, (2) bumper `CURRENT_YEAR` → 2027 (+ `AID_DATE`) dans `lib/constants.ts`. Sans (1), les inserts de commande 2027 échoueraient (colonnes manquantes) — mais le tunnel est fermé hors saison, donc 0 risque d'ici là.
- Reste optionnel : visibilité admin des rédemptions self-promo (table `self_promo_redemptions`).

## 📋 Tâches en attente (rien d'urgent)
- [ ] **Cofondateur** : régulariser via LegalPlace — cession d'actions SASU→SAS (~550€ ou DIY ~250€). Pas d'apport cash décidé → cession d'actions. Attendre nouveau Kbis (3-5 sem).
- [ ] **Stripe** : mettre à jour avec le nouveau Kbis quand il arrive + ajouter cofondateur bénéficiaire.
- [ ] **Forwarding IONOS → Gmail** : la boîte `support@qurbaniya.fr` (IONOS) accumule les emails clients non lus. Configurer un transfert vers le Gmail perso.
- [ ] **TVA Stripe Tax** : régime réel simplifié → à valider avec comptable post-Aïd.
- [ ] Backlog P2 : refactor decrement_slots_by, lexique Sunnah, email confirmation refund, dead code sendPaymentReminder.

## ⚠️ Règles importantes
- **Signature emails/SAV : toujours "L'équipe Qurbaniya", JAMAIS un prénom.**
- SAV : matcher le ton du client, registre franco-arabe spirituel selon le profil. Désamorcer les SAV (ne pas demander d'avis Google à un client mécontent ou pas encore livré).
- Sacrifice valide sur 4 jours (Ayyam al-Tashrīq, 10-13 Dhul Hijjah). Mouton tropical malgache ressemble à une chèvre = normal.
- Honnêteté sur les chiffres (afficher le vérifié, pas l'approximé).
