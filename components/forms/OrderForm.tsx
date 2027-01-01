"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { orderSchema, type OrderFormValues } from "@/lib/validations";
import { User, Users, Heart, CreditCard, Check, X, Loader2, Gift } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocale, usePath, useT } from "@/components/providers/LocaleProvider";
import { aidLabel } from "@/lib/locale-dates";
import Button from "@/components/ui/Button";
import { ordinal } from "@/lib/i18n";
import type { Translate } from "@/lib/translate";
import { cn } from "@/lib/utils";
import { track } from "@/lib/track";
import LocalPrice from "@/components/ui/LocalPrice";
import { readOrderDraft, saveOrderDraft } from "@/lib/order-draft";
import { readTrafficSource } from "@/lib/traffic-source";
import type { LucideIcon } from "lucide-react";
import type { Intention } from "@/types";
import { CURRENT_YEAR, PRICE_AMOUNT, VIDEO_GUARANTEE_DAYS } from "@/lib/constants";
import {
  REFERRER_CREDIT_EUR,
  REFERRAL_PROGRAM_SEASON,
  isReferrerCreditSeason,
} from "@/lib/referral";

// ─── Lecture du cookie qrb_aff (affiliation partenaire) ───────────
// Attribution silencieuse : le client ne voit rien, l'affilié est juste
// crédité côté serveur. N'affecte JAMAIS le prix payé.
function readAffiliateCookie(): string {
  if (typeof document === "undefined") return "";
  const match = document.cookie.match(/(?:^|;\s*)qrb_aff=([A-Z0-9-]{3,24})/);
  return match ? match[1] : "";
}

// État du champ « avoir parrain 2026 » (cf. lib/referral.ts).
type CreditState =
  | { status: "idle" }
  | { status: "checking" }
  | { status: "valid"; discountEur: number }
  | { status: "invalid"; reason: string };

const CREDIT_ERRORS = {
  not_owner:
    "Ce code n'est pas rattaché à cette adresse email. Utilisez l'adresse de votre commande 2026.",
  not_eligible: "Ce code ne donne pas droit à un avoir.",
  already_used: "Votre avoir a déjà été utilisé.",
  rate_limited: "Vérification impossible pour le moment, réessayez dans quelques minutes.",
  network: "Vérification impossible pour le moment, réessayez dans quelques minutes.",
} as const;

/* ── Field wrapper ── */
function Field({ label, error, optional, hint, children, htmlFor }: {
  label: string;
  error?: string;
  optional?: boolean;
  hint?: string;
  children: React.ReactNode;
  /** Associe `<label for>` avec l'input enfant (id à matcher). Sans cette
   * association, les screen readers et la dictée vocale iOS ne savent pas
   * à quoi correspond le champ — accessibilité cassée. */
  htmlFor?: string;
}) {
  const t = useT();
  return (
    <div>
      <label htmlFor={htmlFor} className="block text-sm font-medium text-text-primary mb-1.5">
        {label}
        {optional && <span className="text-text-muted-light ms-1 font-normal">{t("(optionnel)")}</span>}
      </label>
      {hint && <p className="text-text-muted-light text-xs mb-1.5">{hint}</p>}
      {children}
      {error && <p className="text-urgency text-sm mt-1.5">{t.loose(error)}</p>}
    </div>
  );
}

// IMPORTANT — text-base (16px) au lieu de text-[15px] : iOS Safari zoome
// automatiquement à 16px quand un input a une font-size < 16px, déclenchant
// un décalage du viewport à chaque tap dans un champ → friction massive sur
// mobile (où on fait 60%+ des conversions). 16px = le minimum qui désactive
// ce comportement.
const inputClass =
  "w-full bg-bg-tertiary border border-gray-200 text-text-primary rounded-lg px-4 py-3.5 text-base placeholder:text-text-muted-light/60 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/50 transition-all duration-250 input-glow";

/* ── Choix d'intention ── */
const INTENTIONS = [
  { value: "pour_moi", label: "Pour moi", icon: User },
  { value: "famille", label: "Ma famille", icon: Users },
  { value: "sadaqa", label: "En sadaqa", icon: Heart },
] as const;

function IntentionCard({ label, icon: Icon, selected, onSelect }: {
  label: string;
  icon: LucideIcon;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "flex flex-col items-center justify-center gap-1.5 min-h-[76px] px-2 py-3 rounded-lg border-2 transition-all duration-250 text-center",
        selected
          ? "border-gold bg-gold/5 text-gold"
          : "border-gray-200 bg-white text-text-primary hover:border-gold/30"
      )}
      aria-pressed={selected}
    >
      <Icon size={18} aria-hidden />
      <span className="font-semibold text-sm leading-tight">{label}</span>
    </button>
  );
}

/** Nom proposé d'office selon l'intention ; le client peut toujours le changer. */
function suggestedNiyyah(
  intention: Intention,
  prenom: string,
  nom: string,
  t: Translate
): string {
  if (intention === "pour_moi") return prenom.trim();
  if (intention === "famille" && nom.trim()) return t("Famille {name}", { name: nom.trim() });
  return "";
}

export default function OrderForm({
  onCartChange,
}: {
  onCartChange?: (cart: { quantity: number; discount: number }) => void;
}) {
  const t = useT();
  const locale = useLocale();
  const path = usePath();
  const euros = (price: number) => t("{price}€", { price });
  const [submitSuccess, setSubmitSuccess] = useState(false);
  // Erreur retournée par /api/orders (inventaire plein, aid_closed, validation
  // serveur, etc.). Avant : silent fail — le spinner s'arrêtait sans message
  // visible et l'utilisateur pensait que le site était cassé.
  const [submitError, setSubmitError] = useState<{
    code?: string;
    message: string;
  } | null>(null);
  const [referralState, setReferralState] = useState<CreditState>({ status: "idle" });
  const [creditOpen, setCreditOpen] = useState(false);
  // Guard double-submit synchrone : react-hook-form's isSubmitting set le bouton
  // disabled très vite, mais un useRef évite toute fenêtre de race entre clic
  // et passage en isSubmitting (et survit aux re-renders sans bouger).
  const inFlightRef = useRef(false);
  // Retour de Stripe sans paiement : la saisie est restaurée et on l'explique.
  const [paymentCancelled, setPaymentCancelled] = useState(false);
  const [draftRestored, setDraftRestored] = useState(false);
  // Dernier nom proposé d'office : un nom tapé par le client n'est jamais écrasé.
  const suggestedRef = useRef("");
  const trackedStepsRef = useRef(new Set<string>());
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    getValues,
    reset,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<OrderFormValues>({
    resolver: zodResolver(orderSchema),
    defaultValues: {
      payment_method: "stripe",
      quantity: 1,
      sacrifices: [{ niyyah: "", intention: "pour_moi" }],
      is_gift: false,
      notify_recipient: false,
      whatsapp_consent: false,
      referred_by_code: "",
    },
    mode: "onSubmit",
  });

  const quantity = watch("quantity") ?? 1;
  const sacrifices = watch("sacrifices") ?? [];
  const isGift = watch("is_gift");
  const notifyRecipient = watch("notify_recipient");
  const whatsappConsent = watch("whatsapp_consent");
  const [consentVariant, setConsentVariant] = useState("a");
  useEffect(() => setConsentVariant(new URLSearchParams(window.location.search).get("cv") ?? "a"), []);
  const recipientName = watch("recipient_name") || "";
  const referralCode = watch("referred_by_code") || "";
  const email = watch("email") || "";
  const prenom = watch("prenom") || "";
  const nom = watch("nom") || "";
  const firstIntention = sacrifices[0]?.intention ?? "pour_moi";

  // Une étape n'est comptée qu'une fois par affichage du formulaire.
  const trackStep = (event: "order_started" | "order_contact_done") => {
    if (trackedStepsRef.current.has(event)) return;
    trackedStepsRef.current.add(event);
    track(event);
  };

  const trackContactDone = () => {
    const v = getValues();
    if (
      v.prenom?.trim() &&
      v.nom?.trim() &&
      v.email?.includes("@") &&
      (v.telephone?.match(/\d/g) ?? []).length >= 9
    ) {
      trackStep("order_contact_done");
    }
  };

  // Propose le nom du premier sacrifice à partir de l'identité déjà saisie.
  // Jamais pour un cadeau : le client indique lui-même le nom à prononcer.
  useEffect(() => {
    if (isGift) return;
    const current = getValues("sacrifices.0.niyyah") ?? "";
    if (current !== "" && current !== suggestedRef.current) return;
    const next = suggestedNiyyah(firstIntention, prenom, nom, t);
    suggestedRef.current = next;
    if (next !== current) setValue("sacrifices.0.niyyah", next);
    if (next) clearErrors("sacrifices.0.niyyah");
  }, [isGift, prenom, nom, firstIntention, getValues, setValue, clearErrors, t]);

  useEffect(() => {
    const draft = readOrderDraft();
    if (draft) {
      reset(draft);
      setDraftRestored(true);
    }
    if (new URLSearchParams(window.location.search).get("paiement") === "annule") {
      setPaymentCancelled(true);
      track("payment_cancelled");
    }
    // Bouton « retour » depuis Stripe : le navigateur peut réafficher la page
    // telle quelle, bloquée sur « Redirection en cours ».
    const onPageShow = (e: PageTransitionEvent) => {
      if (!e.persisted) return;
      inFlightRef.current = false;
      setSubmitSuccess(false);
    };
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, [reset]);

  // Le brouillon suit la saisie : un rechargement ou un onglet fermé par le
  // téléphone ne fait rien perdre.
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const subscription = watch((values) => {
      clearTimeout(timer);
      timer = setTimeout(() => saveOrderDraft(values), 400);
    });
    return () => {
      clearTimeout(timer);
      subscription.unsubscribe();
    };
  }, [watch]);

  // Synchronise atomiquement quantity ET la longueur de `sacrifices`.
  // Avant : un useEffect séparé étendait le tableau APRÈS le rendu de la
  // nouvelle quantité. Pendant le rendu intermédiaire, `sacrifices[idx]`
  // pour les nouveaux moutons était `undefined` ; le radio affichait
  // "pour_moi" via le fallback `?? "pour_moi"` mais le state du form
  // n'avait pas l'intention. Au submit, Zod échouait silencieusement
  // (errors.sacrifices.N.intention) et l'utilisateur devait recliquer le
  // radio pour vraiment poser la valeur — d'où le bug du "deuxième
  // essai". On synchronise donc dans le même tick.
  const setQuantity = (n: number) => {
    const current = getValues("sacrifices") ?? [];
    let next = current;
    if (current.length < n) {
      next = [
        ...current,
        ...Array.from({ length: n - current.length }, () => ({
          niyyah: "",
          intention: "famille" as const,
        })),
      ];
    } else if (current.length > n) {
      next = current.slice(0, n);
    }
    setValue("sacrifices", next, { shouldValidate: false });
    setValue("quantity", n, { shouldValidate: false });
  };

  // Filet de sécurité : si `quantity` est jamais modifié hors de
  // `setQuantity` (ex: defaultValues, devtools), on resynchronise.
  // La quantité est relue dans le formulaire : au retour de Stripe, le
  // brouillon vient d'être restauré et la valeur du rendu en cours est encore
  // l'ancienne. Elle effacerait les moutons 2 à 5.
  useEffect(() => {
    const quantity = getValues("quantity") ?? 1;
    const current = getValues("sacrifices") ?? [];
    if (current.length === quantity) return;
    if (current.length < quantity) {
      const toAdd = quantity - current.length;
      const extended = [
        ...current,
        ...Array.from({ length: toAdd }, () => ({
          niyyah: "",
          intention: "famille" as const,
        })),
      ];
      setValue("sacrifices", extended, { shouldValidate: false });
    } else {
      setValue("sacrifices", current.slice(0, quantity), {
        shouldValidate: false,
      });
    }
  }, [quantity, getValues, setValue]);

  const discount = referralState.status === "valid" ? referralState.discountEur : 0;
  useEffect(() => {
    onCartChange?.({ quantity, discount });
  }, [quantity, discount, onCartChange]);

  // Pré-remplissage `quantity` depuis l'URL (?qty=N), borné à 1-5 comme le schéma.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const qtyParam = params.get("qty");
    if (!qtyParam) return;
    const parsed = parseInt(qtyParam, 10);
    if (Number.isNaN(parsed) || parsed <= 1) return;
    const bounded = Math.min(5, parsed);
    setQuantity(bounded);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);


  // Vérification du code saisi pour l'avoir parrain (debounce 400ms)
  useEffect(() => {
    const cleaned = referralCode.toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (cleaned.length === 0) {
      setReferralState({ status: "idle" });
      return;
    }
    if (cleaned.length < 6) {
      setReferralState({ status: "idle" });
      return;
    }
    setReferralState({ status: "checking" });
    const timer = setTimeout(async () => {
      try {
        const params = new URLSearchParams({ code: cleaned });
        const trimmedEmail = email.trim();
        if (trimmedEmail) params.set("email", trimmedEmail);
        const res = await fetch(`/api/referral/validate?${params.toString()}`);
        const data = await res.json();
        if (data.valid) {
          setReferralState({ status: "valid", discountEur: data.discountEur });
        } else {
          setReferralState({ status: "invalid", reason: data.reason || "unknown" });
        }
      } catch {
        setReferralState({ status: "invalid", reason: "network" });
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [referralCode, email]);

  async function onSubmit(data: OrderFormValues) {
    if (inFlightRef.current) return;
    inFlightRef.current = true;
    setSubmitError(null);
    try {
      track("order_submitted", {
        payment_method: data.payment_method,
        quantity: data.quantity,
        intention: data.sacrifices?.[0]?.intention,
        is_gift: data.is_gift,
      });
      // Attribution affilié : on lit le cookie qrb_aff au moment du submit
      // et on l'injecte directement dans le payload. Plus fiable qu'un champ
      // RHF caché (l'attribution ne doit jamais être perdue). Aucune
      // incidence sur le prix : le serveur ne crée la commission qu'au
      // webhook si l'affilié est approuvé.
      const affiliateCode = readAffiliateCookie();
      const payload = {
        ...data,
        ...(affiliateCode ? { affiliate_code: affiliateCode } : {}),
        traffic: readTrafficSource(),
        // Langue des messages, de la page Stripe et des emails de la commande.
        locale,
      };
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await res.json().catch(() => ({}));
      if (result.checkout_url) {
        track("payment_started", { payment_method: data.payment_method });
        saveOrderDraft(data);
        setSubmitSuccess(true);
        window.location.href = result.checkout_url;
      } else {
        // L'API a refusé (inventaire plein, aid_closed, validation, etc.).
        // Avant : silent fail — l'utilisateur ne savait pas ce qui s'était
        // passé. Maintenant on remonte le message serveur. Cas "inventory_full"
        // = on encourage la liste d'attente sur /commander (rerender côté
        // serveur basculera vers SoldOutPanel à la prochaine visite).
        const message =
          typeof result?.error === "string" && result.error.length > 0
            ? result.error
            : t(
                "Impossible de créer la commande pour le moment. Réessayez dans quelques instants ou contactez-nous."
              );
        track("order_error", { code: result?.code ?? `http_${res.status}` });
        setSubmitError({ code: result?.code, message });
        inFlightRef.current = false;
      }
    } catch {
      track("order_error", { code: "network" });
      setSubmitError({
        message: t("Erreur réseau pendant l'envoi. Vérifiez votre connexion et réessayez."),
      });
      inFlightRef.current = false;
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit, (invalid) =>
        // Noms des champs seulement, jamais ce qui a été saisi.
        track("order_error", { code: "invalid", fields: Object.keys(invalid) })
      )}
      onFocusCapture={() => trackStep("order_started")}
      onClickCapture={() => trackStep("order_started")}
      onBlurCapture={trackContactDone}
      className="space-y-8"
    >
      {paymentCancelled && !submitError && (
        <div role="status" className="rounded-card border border-gold/30 bg-gold/5 p-4 text-sm">
          <p className="font-bold text-text-primary mb-1">{t("Votre paiement n'a pas été effectué")}</p>
          <p className="text-text-muted leading-relaxed">
            {!draftRestored
              ? t("Rien n'a été débité. Vous pouvez reprendre votre commande ci-dessous.")
              : t(
              "Rien n'a été débité. Vérifiez vos informations ci-dessous, puis reprenez quand vous le souhaitez. Si votre carte a été refusée, vérifiez son plafond de paiement auprès de votre banque ou essayez une autre carte."
            )}
          </p>
        </div>
      )}

      {/* ── Informations ── */}
      <div>
        <h3 className="text-lg font-bold text-text-primary uppercase tracking-wide mb-5">
          {t("Vos informations")}
        </h3>
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label={t("Prénom")} error={errors.prenom?.message} htmlFor="form-prenom">
              <input
                {...register("prenom")}
                id="form-prenom"
                autoComplete="given-name"
                className={inputClass}
                placeholder={t("Mohamed")}
              />
            </Field>
            <Field label={t("Nom")} error={errors.nom?.message} htmlFor="form-nom">
              <input
                {...register("nom")}
                id="form-nom"
                autoComplete="family-name"
                className={inputClass}
                placeholder={t("Ben Ali")}
              />
            </Field>
          </div>
          <Field label={t("Email")} error={errors.email?.message} hint={t("Votre vidéo sera envoyée à cette adresse")} htmlFor="form-email">
            <input
              {...register("email")}
              id="form-email"
              type="email"
              autoComplete="email"
              inputMode="email"
              className={inputClass}
              placeholder={t("votre@email.com")}
            />
          </Field>
          <Field label={t("Téléphone")} error={errors.telephone?.message} hint={t("Pour vous joindre si besoin au sujet de votre commande")} htmlFor="form-telephone">
            <input
              {...register("telephone")}
              id="form-telephone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              className={inputClass}
              placeholder={t("+33 6 12 34 56 78")}
            />
          </Field>
          {consentVariant === "b" ? (
            <div role="radiogroup" aria-labelledby="form-video-channel">
              <p id="form-video-channel" className="text-sm font-medium text-text-primary mb-1.5">
                {t("Où voulez-vous recevoir votre vidéo ?")}
              </p>
              <div className="grid grid-cols-2 gap-3">
                {([false, true] as const).map((withWhatsapp) => {
                  const selected = !!whatsappConsent === withWhatsapp;
                  return (
                    <button
                      key={String(withWhatsapp)}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setValue("whatsapp_consent", withWhatsapp)}
                      className={`min-h-[56px] rounded-xl border-2 px-3 py-2.5 text-start text-sm font-semibold transition-colors ${
                        selected ? "border-primary bg-primary/5 text-primary" : "border-gray-200 bg-white text-text-primary hover:border-primary/40"
                      }`}
                    >
                      {withWhatsapp ? t("Par email et sur WhatsApp") : t("Par email seulement")}
                    </button>
                  );
                })}
              </div>
              <p className="text-text-muted-light text-xs mt-1.5">
                {t("WhatsApp : au numéro ci-dessus, si possible, et uniquement pour cette commande.")}
              </p>
            </div>
          ) : (
            <label className="flex items-start gap-3 rounded-xl border border-gray-200 bg-white p-3.5 cursor-pointer">
              <input
                type="checkbox"
                {...register("whatsapp_consent")}
                className="mt-0.5 h-5 w-5 shrink-0 rounded border-gray-300 text-primary focus:ring-primary"
              />
              <span className="text-sm text-text-primary leading-relaxed">
                {t("Envoyez-moi aussi ma vidéo sur WhatsApp, à ce numéro, si possible")}
                <span className="block text-text-muted-light text-xs mt-0.5">
                  {t("Facultatif. Uniquement pour cette commande, jamais de publicité.")}
                </span>
              </span>
            </label>
          )}
        </div>
      </div>

      {/* ── Nombre de sacrifices (cards visuelles sobres) ── */}
      <div>
        <h3 className="text-lg font-bold text-text-primary uppercase tracking-wide mb-2">
          {t("Nombre de sacrifices")}
        </h3>
        <p className="text-sm text-text-muted mb-5 leading-relaxed">
          {t("Chaque sacrifice a sa propre intention, son nom et sa vidéo.")}
        </p>
        {errors.quantity && (
          <p className="text-urgency text-sm mb-3">{t.loose(errors.quantity.message)}</p>
        )}

        {/* Grille : 2 x 2 sur mobile, 4 colonnes sur ordinateur. */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4 pt-2">
          {([
            { qty: 1, title: "Un sacrifice", subtitle: "Pour vous ou un proche" },
            { qty: 2, title: "Deux sacrifices", subtitle: "Vous et un proche" },
            { qty: 3, title: "Trois sacrifices", subtitle: "Vous et deux proches" },
            { qty: 5, title: "Cinq sacrifices", subtitle: "Cinq noms différents" },
          ] as const).map((pack) => {
            const selected = quantity === pack.qty;
            return (
              <button
                key={pack.qty}
                type="button"
                onClick={() => setQuantity(pack.qty)}
                className={`relative text-start rounded-xl p-3.5 transition-all duration-200 ${
                  selected
                    ? "bg-primary text-white shadow-glow-primary scale-[1.02] border-2 border-primary"
                    : "bg-white border-2 border-gray-200 text-text-primary hover:border-primary/40 hover:shadow-soft"
                }`}
                aria-pressed={selected}
              >
                <div className="font-bold text-sm leading-tight">
                  {t(pack.title)}
                </div>
                <div
                  className={`text-[11px] mt-0.5 leading-snug ${
                    selected ? "text-white/85" : "text-text-muted"
                  }`}
                >
                  {t(pack.subtitle)}
                </div>
                <div className="mt-2 pt-2 border-t border-current/15">
                  <span className="text-lg font-black tabular-nums">
                    {euros(pack.qty * PRICE_AMOUNT)}
                  </span>
                  {pack.qty > 1 && (
                    <span
                      className={`text-[10px] ms-1.5 [unicode-bidi:isolate] ${
                        selected ? "text-white/70" : "text-text-muted-light"
                      }`}
                    >
                      {pack.qty} × {euros(PRICE_AMOUNT)}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Custom quantité (notamment 4 sacrifices) : disponible mais
            discret pour ne pas surcharger la grille principale. */}
        <details className="text-sm">
          <summary className="cursor-pointer text-text-muted hover:text-text-primary transition-colors inline-flex items-center gap-1.5">
            <span className="text-xs">↳</span>
            <span>{t("Autre quantité (notamment 4 sacrifices)")}</span>
          </summary>
          <div className="mt-3 flex items-center gap-2">
            {[1, 2, 3, 4, 5].map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => setQuantity(q)}
                className={`flex-1 h-12 rounded-lg font-bold text-sm transition-all duration-200 ${
                  quantity === q
                    ? "bg-primary text-white"
                    : "bg-white border border-gray-200 text-text-primary hover:border-primary/40"
                }`}
                aria-label={q > 1 ? t("{n} sacrifices", { n: q }) : t("{n} sacrifice", { n: q })}
              >
                {q}
              </button>
            ))}
          </div>
        </details>

        <p className="text-xs text-text-muted-light mt-3 leading-snug">
          {t("Au-delà de 5,")}{" "}
          <a
            href={`https://wa.me/33744798883?text=${encodeURIComponent(t("Bonjour, je souhaite réserver plus de 5 sacrifices"))}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald font-semibold underline underline-offset-2"
          >
            {t("contactez-nous sur WhatsApp")}
          </a>
          .
        </p>
      </div>

      {/* ── Mode cadeau ── */}
      <div>
        <label className="flex items-center gap-3 p-4 mb-4 rounded-lg border border-gray-200 bg-white cursor-pointer hover:border-gold/30 transition-colors">
          <input
            type="checkbox"
            checked={!!isGift}
            onChange={(e) => {
              setValue("is_gift", e.target.checked);
              if (e.target.checked) {
                // Le nom de l'acheteur, proposé d'office, ne doit jamais partir
                // avec un cadeau : le nom à prononcer est à indiquer.
                const current = getValues("sacrifices.0.niyyah") ?? "";
                if (current === suggestedRef.current || current === suggestedNiyyah(firstIntention, prenom, nom, t)) {
                  setValue("sacrifices.0.niyyah", "");
                  suggestedRef.current = "";
                }
              } else {
                // Un champ masqué ne doit pas bloquer l'envoi.
                setValue("notify_recipient", false);
                setValue("recipient_email", "");
              }
            }}
            className="w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary"
          />
          <Gift size={18} className="text-gold flex-shrink-0" aria-hidden />
          <span className="text-sm">
            <span className="font-semibold text-text-primary block">{t("J'offre ce sacrifice en cadeau")}</span>
            <span className="text-text-muted-light text-xs">{t("Ajoutez un message et prévenez votre proche par email")}</span>
          </span>
        </label>

        {isGift && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-4 mb-4"
          >
            <Field label={t("Nom du bénéficiaire")} error={errors.recipient_name?.message} htmlFor="form-recipient-name">
              <input
                {...register("recipient_name")}
                id="form-recipient-name"
                autoComplete="off"
                className={inputClass}
                placeholder={t("Prénom et nom du bénéficiaire")}
              />
            </Field>
            <Field label={t("Message personnalisé")} optional error={errors.recipient_message?.message} hint={t("Apparaîtra sur la confirmation envoyée au bénéficiaire (max. 500 caractères)")} htmlFor="form-recipient-message">
              <textarea
                {...register("recipient_message")}
                id="form-recipient-message"
                className={`${inputClass} resize-none`}
                rows={2}
                placeholder={t("Un petit message pour accompagner le cadeau...")}
              />
            </Field>
            <label className="flex items-center gap-2 text-sm text-text-muted cursor-pointer">
              <input
                type="checkbox"
                {...register("notify_recipient")}
                className="rounded border-gray-300 text-primary focus:ring-primary"
              />
              {t("Envoyer la confirmation et la vidéo au bénéficiaire par email")}
            </label>
            {notifyRecipient && (
              <Field label={t("Email du bénéficiaire")} error={errors.recipient_email?.message} htmlFor="form-recipient-email">
                <input
                  {...register("recipient_email")}
                  id="form-recipient-email"
                  type="email"
                  autoComplete="off"
                  inputMode="email"
                  className={inputClass}
                  placeholder={t("email@du.beneficiaire")}
                />
              </Field>
            )}
          </motion.div>
        )}
      </div>

      {/* ── Blocs dynamiques : 1 par sacrifice ── */}
      {Array.from({ length: quantity }).map((_, idx) => {
        const blockIntention = sacrifices[idx]?.intention ?? "pour_moi";
        const intentionError = (
          errors.sacrifices as
            | { [key: number]: { intention?: { message?: string } } | undefined }
            | undefined
        )?.[idx]?.intention?.message;
        const niyyahError = (
          errors.sacrifices as
            | { [key: number]: { niyyah?: { message?: string } } | undefined }
            | undefined
        )?.[idx]?.niyyah?.message;

        return (
          <div
            key={idx}
            className="border-s-2 border-gold/40 ps-5 ms-1 space-y-5"
          >
            <h3 className="text-lg font-bold text-text-primary uppercase tracking-wide">
              {quantity > 1
                ? t("Votre {nth} sacrifice", { nth: ordinal(idx + 1, locale) })
                : t("Votre sacrifice")}
            </h3>

            {/* Intention */}
            <div>
              <p className="text-sm font-semibold text-text-muted mb-3">
                {t("Intention")}
              </p>
              {intentionError && (
                <p className="text-urgency text-sm mb-3">{t.loose(intentionError)}</p>
              )}
              <div className="grid grid-cols-3 gap-2">
                {INTENTIONS.map((option) => (
                  <IntentionCard
                    key={option.value}
                    label={t(isGift && option.value === "pour_moi" ? "Pour mon proche" : option.label)}
                    icon={option.icon}
                    selected={blockIntention === option.value}
                    onSelect={() =>
                      setValue(`sacrifices.${idx}.intention`, option.value, {
                        shouldValidate: true,
                      })
                    }
                  />
                ))}
              </div>
            </div>

            {/* Niyyah */}
            <Field
              label={
                (idx > 0 || isGift) && blockIntention !== "sadaqa"
                  ? t("Nom prononcé lors du sacrifice")
                  : blockIntention === "famille"
                  ? t("Nom prononcé pour votre famille")
                  : blockIntention === "sadaqa"
                  ? t("Prénom du proche, vivant ou défunt")
                  : t("Prénom prononcé lors du sacrifice")
              }
              error={niyyahError}
              hint={
                isGift && idx === 0
                  ? t("Ce nom sera prononcé lors du sacrifice. Pour un cadeau, c'est en général celui de votre proche.")
                  : idx > 0
                  ? t("Le sacrifice est accompli à ce nom.")
                  : t("Le sacrifice est accompli à ce nom. Modifiez-le si besoin.")
              }
              htmlFor={`form-niyyah-${idx}`}
            >
              <input
                {...register(`sacrifices.${idx}.niyyah`)}
                id={`form-niyyah-${idx}`}
                autoComplete="off"
                className={inputClass}
                placeholder={
                  (idx > 0 || isGift) && blockIntention !== "sadaqa"
                    ? t("Ex : Fatima")
                    : blockIntention === "famille"
                    ? t("Ex : Famille Ben Ali")
                    : blockIntention === "sadaqa"
                    ? t("Prénom du proche / défunt")
                    : t("Votre prénom")
                }
              />
              {isGift && idx === 0 && !sacrifices[0]?.niyyah?.trim() && recipientName.trim() && (
                <button
                  type="button"
                  onClick={() => setValue("sacrifices.0.niyyah", recipientName.trim(), { shouldValidate: true })}
                  className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-primary underline underline-offset-4"
                >
                  {t("Utiliser « {name} »", { name: recipientName.trim() })}
                </button>
              )}
            </Field>
          </div>
        );
      })}

      {/* ── Avoir des parrains 2026 : discret, replié par défaut ── */}
      {isReferrerCreditSeason(CURRENT_YEAR) && (
        <div>
          {!creditOpen ? (
            <button
              type="button"
              onClick={() => setCreditOpen(true)}
              className="text-sm text-text-muted underline underline-offset-4 hover:text-text-primary"
            >
              {t("Vous avez parrainé un proche en {year} ? Utiliser votre avoir", {
                year: REFERRAL_PROGRAM_SEASON,
              })}
            </button>
          ) : (
            <>
              <Field
                label={t("Votre code de parrainage {year}", { year: REFERRAL_PROGRAM_SEASON })}
                error={errors.referred_by_code?.message}
                hint={t(
                  "6 caractères. Avoir de {price}€ si l'un de vos proches a commandé avec votre code en {year}, avec l'adresse email de votre commande.",
                  { price: REFERRER_CREDIT_EUR, year: REFERRAL_PROGRAM_SEASON }
                )}
                htmlFor="form-referral-code"
              >
                <div className="relative" dir="ltr">
                  <input
                    {...register("referred_by_code", {
                      onChange: (e) => {
                        e.target.value = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6);
                      },
                    })}
                    id="form-referral-code"
                    className={cn(
                      inputClass,
                      "uppercase tracking-widest font-mono pr-12",
                      referralState.status === "valid" && "border-emerald focus:border-emerald focus:ring-emerald/30",
                      referralState.status === "invalid" && "border-urgency focus:border-urgency focus:ring-urgency/30"
                    )}
                    placeholder="ABC123"
                    maxLength={6}
                    autoComplete="off"
                  />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2">
                    {referralState.status === "checking" && (
                      <Loader2 size={18} className="text-text-muted animate-spin" />
                    )}
                    {referralState.status === "valid" && (
                      <Check size={18} className="text-emerald" strokeWidth={3} />
                    )}
                    {referralState.status === "invalid" && (
                      <X size={18} className="text-urgency" strokeWidth={3} />
                    )}
                  </div>
                </div>
              </Field>
              <div aria-live="polite">
                {referralState.status === "valid" && (
                  <p className="mt-3 text-sm text-emerald">
                    {t("Avoir de {price}€ appliqué. Merci d'avoir fait connaître Qurbaniya.", {
                      price: referralState.discountEur,
                    })}
                  </p>
                )}
                {referralState.status === "invalid" && (
                  <p className="mt-3 text-sm text-urgency">
                    {t(
                      CREDIT_ERRORS[referralState.reason as keyof typeof CREDIT_ERRORS] ??
                        "Code inconnu, vérifiez l'orthographe."
                    )}
                  </p>
                )}
              </div>
            </>
          )}
        </div>
      )}

      {/* ── Paiement ── */}
      <div>
        <h3 className="text-lg font-bold text-text-primary uppercase tracking-wide mb-5">
          {t("Paiement")}
        </h3>
        <div className="flex items-center gap-3 p-4 rounded-lg border-2 border-gold bg-gold/5">
          <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 bg-gold/20 text-gold">
            <CreditCard size={18} />
          </div>
          <div>
            <span className="font-semibold text-sm block text-gold">{t("Carte bancaire")}</span>
            <span className="text-text-muted-light text-xs">
              {t("Visa, Mastercard, Apple Pay ou Google Pay, via Stripe")}
            </span>
          </div>
        </div>
        {/* Récapitulatif total — affiche prix unitaire × quantité − discount */}
        <div className="mt-3 flex items-center justify-between p-3 rounded-lg bg-bg-secondary border border-gold/20">
          <span className="text-sm text-text-muted">
            {quantity > 1
              ? t("Total · {n} moutons à {price}€", { n: quantity, price: PRICE_AMOUNT })
              : t("Total")}
            {referralState.status === "valid" && (
              <span className="text-text-muted-light">
                {" "}
                · {t("avoir de {price}€", { price: referralState.discountEur })}
              </span>
            )}
          </span>
          <span className="font-bold text-text-primary text-lg tabular-nums">
            {referralState.status === "valid" && (
              <span className="text-text-muted-light line-through me-2 font-normal text-sm">
                {euros(quantity * PRICE_AMOUNT)}
              </span>
            )}
            <span className={referralState.status === "valid" ? "text-emerald" : ""}>
              {euros(
                quantity * PRICE_AMOUNT -
                  (referralState.status === "valid" ? referralState.discountEur : 0)
              )}
            </span>
          </span>
        </div>
        <LocalPrice
          euros={
            quantity * PRICE_AMOUNT -
            (referralState.status === "valid" ? referralState.discountEur : 0)
          }
          className="mt-2 text-end text-text-muted-light text-xs"
        />
      </div>

      {/* ── Erreur serveur (inventaire plein, aid_closed, etc.) ── */}
      {submitError && !submitSuccess && (
        <div
          role="alert"
          aria-live="assertive"
          className="rounded-card border-2 border-urgency/30 bg-urgency/5 p-4 text-sm"
        >
          <p className="font-bold text-urgency mb-1">
            {submitError.code === "inventory_full"
              ? t("Réservations complètes")
              : t("Commande non enregistrée")}
          </p>
          <p className="text-text-primary leading-relaxed">{submitError.message}</p>
          {submitError.code === "inventory_full" && (
            <p className="text-text-muted text-xs mt-2">
              {t("Rechargez la page pour vous inscrire sur la liste d'attente — nous vous prévenons dès qu'une place se libère.")}
            </p>
          )}
        </div>
      )}

      {/* ── Submit ── */}
      <div>
        <ul className="mb-5 space-y-2.5 text-sm leading-snug text-text-primary">
          {[
            t("Remboursement intégral tant que le sacrifice n'a pas eu lieu."),
            t("Vidéo de chaque sacrifice par email, à son nom."),
            t("Aïd prévu le {date}, sous réserve de confirmation selon l'observation de la lune.", { date: aidLabel(locale, "long") }),
          ].map((line) => (
            <li key={line} className="flex items-start gap-2.5">
              <Check size={18} strokeWidth={3} className="flex-none text-emerald" aria-hidden="true" />
              <span>{line}</span>
            </li>
          ))}
        </ul>
        <div className="mb-5 rounded-card border-2 border-emerald bg-emerald/5 p-4 text-sm leading-snug">
          <p className="mb-1 text-base font-bold text-emerald">{t("Garantie vidéo")}</p>
          <p className="text-text-primary">
            {t("Sans vidéo {days} jours après l'Aïd, vous êtes remboursé intégralement.", { days: VIDEO_GUARANTEE_DAYS })}
          </p>
        </div>
        <AnimatePresence mode="wait">
          {submitSuccess ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full flex items-center justify-center gap-3 bg-emerald text-white font-semibold text-base px-8 py-4 rounded-button"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 15, delay: 0.1 }}
              >
                <Check size={20} strokeWidth={3} />
              </motion.div>
              {t("Redirection en cours...")}
            </motion.div>
          ) : (
            <Button data-main-action type="submit" size="lg" variant="primary" className="w-full" loading={isSubmitting}>
              {(() => {
                const baseTotal = quantity * PRICE_AMOUNT;
                const finalTotal =
                  baseTotal -
                  (referralState.status === "valid"
                    ? referralState.discountEur
                    : 0);
                return t("FINALISER MA COMMANDE — {price}€", { price: finalTotal });
              })()}
            </Button>
          )}
        </AnimatePresence>
        <p className="flex items-center justify-center gap-1.5 text-text-muted-light text-xs mt-3">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          {t("Paiement sécurisé par Stripe")}
        </p>
        <p className="text-text-muted-light text-xs mt-2 text-center leading-relaxed">
          {t("En validant votre commande, vous acceptez nos")}{" "}
          <Link href={path("/cgv")} target="_blank" className="underline hover:text-text-primary">
            {t("conditions générales de vente")}
          </Link>{" "}
          {t("et notre")}{" "}
          <Link href={path("/confidentialite")} target="_blank" className="underline hover:text-text-primary">
            {t("politique de confidentialité")}
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
