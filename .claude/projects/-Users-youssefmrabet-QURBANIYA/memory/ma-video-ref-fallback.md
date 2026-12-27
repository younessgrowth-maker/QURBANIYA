---
name: ma-video-ref-fallback
description: Page /ma-video (lookup vidéo par email + numéro QRB) et plan de retrait du fallback ref 4 caractères
metadata:
  type: project
---

Fonctionnalité `/ma-video` (ajoutée 2026-06-06) : page publique où un client retrouve sa vidéo nominative via **email + numéro de commande** (route `POST /api/orders/video`). Sécurité : double facteur email + préfixe uuid, réponse générique anti-énumération, rate-limit IP, URL signées 2h. Lien dans le header après FAQ.

La référence client est passée de **4 → 8 caractères** (helper centralisé `orderRef` dans `lib/utils.ts`, + `parseOrderReference`). Le 8 car. est le standard partout.

**À faire fin de saison 2026 :** retirer le fallback 4 caractères dans `parseOrderReference` (`lib/utils.ts`) pour passer en **8-strict**.

**Why:** le fallback 4 car. n'existe que pour ne pas exclure les clients de la saison 2026 dont les emails de confirmation (déjà envoyés, Aïd = 27 mai) portent un ref à 4 car. — ils ne peuvent pas deviner les 8 car. À partir de 2027, tout le monde reçoit du 8 car. dès le départ, donc le fallback (plus faible face au brute-force) devient inutile.

**How to apply:** dans `parseOrderReference`, supprimer la branche `if (/^[0-9A-F]{4}$/.test(code))`. Garder uniquement le matching 8 caractères.
