import { z } from "zod";
import { latinDigits } from "@/lib/utils";
import { SERVICE_SINCE_YEAR } from "@/lib/constants";

export const orderSchema = z
  .object({
    prenom: z.string().trim().min(2, "Prénom requis (min. 2 caractères)").max(50, "Prénom trop long"),
    nom: z.string().trim().min(2, "Nom requis (min. 2 caractères)").max(50, "Nom trop long"),
    // Trim + lowercase l'email pour cohérence partout (dédup, anti-self-referral,
    // lookup admin) — un même client tapant " MOHAMED@gmail.com " et
    // "mohamed@gmail.com" doit être traité comme 1 seule personne.
    email: z.string().trim().toLowerCase().email("Email invalide"),
    telephone: z
      .string()
      .trim()
      .overwrite(latinDigits)
      .min(1, "Téléphone requis, pour vous joindre si besoin")
      .regex(/^[+\d\s().-]+$/, "Format invalide (chiffres, +, espaces, tirets uniquement)")
      .refine((val) => (val.match(/\d/g) ?? []).length >= 9, {
        message: "Numéro invalide (au moins 9 chiffres)",
      }),
    // ─── Quantité (nombre de moutons) ───
    // Borné 1-5 côté UI et schema (cf. supabase migration 0018).
    quantity: z
      .number()
      .int()
      .min(1, "Au moins 1 sacrifice requis")
      .max(5, "Maximum 5 sacrifices par commande — contactez-nous via WhatsApp pour davantage"),
    // ─── Sacrifices ─── (migration 0019)
    // Array d'objets {niyyah, intention} de longueur = quantity. Permet à
    // chaque mouton d'avoir sa propre intention et son nom (cas typique :
    // 1 pour soi, 1 pour parents décédés, 1 en sadaqa).
    sacrifices: z
      .array(
        z.object({
          niyyah: z
            .string()
            .trim()
            .min(2, "Indiquez le nom pour ce sacrifice")
            .max(80, "Nom trop long (max. 80 caractères)"),
          intention: z.enum(["pour_moi", "famille", "sadaqa"], {
            message: "Veuillez choisir une intention",
          }),
        })
      )
      .min(1, "Au moins 1 sacrifice requis")
      .max(5, "Maximum 5 sacrifices"),
    payment_method: z.enum(["stripe"]),
    // ─── Mode cadeau ───
    // Note: pas de .default() ici — react-hook-form fournit les valeurs par
    // défaut via defaultValues. Mettre .default() ici crée un mismatch entre
    // input/output types qui casse le Resolver.
    is_gift: z.boolean().optional(),
    recipient_name: z
      .string()
      .trim()
      .max(100, "Nom trop long")
      .optional()
      .or(z.literal("")),
    recipient_message: z
      .string()
      .trim()
      .max(500, "Message trop long (max. 500 caractères)")
      .optional()
      .or(z.literal("")),
    notify_recipient: z.boolean().optional(),
    // Accord pour recevoir aussi les vidéos sur WhatsApp : jamais coché d'avance.
    whatsapp_consent: z.boolean().optional(),
    recipient_email: z
      .string()
      .trim()
      .toLowerCase()
      .email("Email destinataire invalide")
      .optional()
      .or(z.literal("")),
    // ─── Avoir des parrains 2026 ───
    // Un parrain 2026 peut saisir son propre code (cf. lib/referral.ts). Validé côté
    // serveur dans /api/orders avant création de la session Stripe.
    referred_by_code: z
      .string()
      .trim()
      .toUpperCase()
      .regex(/^[A-Z0-9]{6}$/, "Code invalide (6 caractères)")
      .optional()
      .or(z.literal("")),
    // Code affilié partenaire (cookie qrb_aff, jamais saisi par le client).
    // Validé réellement côté serveur contre la table affiliates approuvés.
    affiliate_code: z
      .string()
      .trim()
      .toUpperCase()
      .regex(/^[A-Z0-9-]{3,24}$/, "Code affilié invalide")
      .optional()
      .or(z.literal("")),
  })
  .superRefine((data, ctx) => {
    // sacrifices.length doit correspondre à quantity (sinon UI désynchronisée
    // ou utilisateur trichant le payload côté client).
    if (data.sacrifices.length !== data.quantity) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `Vous avez choisi ${data.quantity} sacrifice(s) mais ${data.sacrifices.length} renseigné(s)`,
        path: ["sacrifices"],
      });
    }
    // En mode cadeau, le nom du bénéficiaire est obligatoire.
    if (data.is_gift && !data.recipient_name?.trim()) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Nom du bénéficiaire requis pour un cadeau",
        path: ["recipient_name"],
      });
    }
    // Si l'utilisateur coche "envoyer la vidéo au destinataire par email",
    // l'email du destinataire devient obligatoire.
    if (data.is_gift && data.notify_recipient && !data.recipient_email?.trim()) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Email du bénéficiaire requis pour l'envoi automatique",
        path: ["recipient_email"],
      });
    }
    // Le navigateur propose souvent l'adresse de l'acheteur : le proche ne
    // recevrait rien, sans que personne ne le sache.
    if (
      data.is_gift &&
      data.notify_recipient &&
      data.recipient_email?.trim().toLowerCase() === data.email.trim().toLowerCase()
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Cette adresse est la vôtre. Indiquez celle de votre proche, ou décochez l'envoi par email.",
        path: ["recipient_email"],
      });
    }
  });

export type OrderFormValues = z.infer<typeof orderSchema>;

export const reviewSchema = z.object({
  prenom: z
    .string()
    .trim()
    .min(2, "Prénom requis (min. 2 caractères)")
    .max(50, "Prénom trop long"),
  ville: z
    .string()
    .trim()
    .max(50, "Ville trop longue")
    .optional()
    .or(z.literal("")),
  rating: z.number().int().min(1, "Note requise").max(5),
  text: z
    .string()
    .trim()
    .min(30, "Témoignage trop court (min. 30 caractères)")
    .max(1000, "Témoignage trop long (max. 1000 caractères)"),
  email: z
    .string()
    .email("Email invalide")
    .optional()
    .or(z.literal("")),
  year: z
    .number()
    .int()
    .min(SERVICE_SINCE_YEAR)
    .max(2030)
    .optional(),
  // Honeypot anti-spam — doit rester vide
  website: z.string().max(0).optional().or(z.literal("")),
});

export type ReviewFormValues = z.infer<typeof reviewSchema>;
