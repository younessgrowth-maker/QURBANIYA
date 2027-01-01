# Vidéos sur WhatsApp par l'API officielle de Meta

Tant que `WHATSAPP_TOKEN` et `WHATSAPP_PHONE_NUMBER_ID` sont vides, le site garde
l'ancien envoi (Whapi). Dans les deux cas, WhatsApp ne part que si le client a
coché la case du formulaire (`orders.whatsapp_consent`), et l'email part toujours.

## Variables Vercel

| Variable | Où la trouver |
|---|---|
| `WHATSAPP_PHONE_NUMBER_ID` | Meta for Developers → l'application → WhatsApp → Configuration de l'API |
| `WHATSAPP_TOKEN` | Jeton permanent d'un utilisateur système (Business Settings) |
| `WHATSAPP_APP_SECRET` | L'application → Paramètres → Général |
| `WHATSAPP_VERIFY_TOKEN` | Valeur libre, à recopier chez Meta avec l'adresse du webhook |
| `WHATSAPP_VIDEO_TEMPLATE` | Facultatif, `video_prete` par défaut |
| `WHATSAPP_API_VERSION` | Facultatif, à relever dans la documentation de Meta |

Webhook : `https://qurbaniya.fr/api/whatsapp/webhook`, abonné à `messages`.

## Modèle `video_prete` (catégorie Utilitaire)

Variables : `{{1}}` prénom, `{{2}}` référence de commande. Bouton : lien dynamique.

- **fr** : « Salam alaykoum {{1}}, la vidéo de votre commande {{2}} est prête. Vous pouvez la regarder et la télécharger avec le bouton ci-dessous, pendant 90 jours. L'équipe Qurbaniya »
  Bouton « Voir ma vidéo » : `https://qurbaniya.fr/ma-video?v={{1}}`
- **en** : « Assalamu alaikum {{1}}, the video for your order {{2}} is ready. You can watch and download it with the button below, for 90 days. The Qurbaniya team »
  Bouton « Watch my video » : `https://qurbaniya.com/en/my-video?v={{1}}`
- **ar** : « السلام عليكم {{1}}، فيديو حجزك رقم {{2}} جاهز. يمكنك مشاهدته وتنزيله من الزر أدناه لمدة 90 يومًا. فريق Qurbaniya »
  Bouton « مشاهدة الفيديو » : `https://qurbaniya.com/ar/my-video?v={{1}}`

## Avant l'activation

1. Ajouter Meta (WhatsApp) aux prestataires de la politique de confidentialité.
2. Envoyer un message d'essai dans chaque langue à un numéro de l'équipe.
3. Entreprise non vérifiée : environ 250 destinataires par 24 h. Faire la vérification avant l'Aïd.
