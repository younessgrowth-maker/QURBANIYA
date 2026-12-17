"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { orderSchema, type OrderFormValues } from "@/lib/validations";
import { User, Users, Heart, CreditCard, Check, Gift, X, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { track } from "@/lib/track";
import type { LucideIcon } from "lucide-react";
import { NEXT_AID_YEAR, PRICE_AMOUNT } from "@/lib/constants";

// ─── Lecture du cookie qrb_ref posé par le middleware ─────────────
function readReferralCookie(): string {
  if (typeof document === "undefined") return "";
  const match = document.cookie.match(/(?:^|;\s*)qrb_ref=([A-Z0-9]{6})/);
  return match ? match[1] : "";
}

// ─── Lecture du cookie qrb_aff (affiliation partenaire) ───────────
// Attribution silencieuse : le client ne voit rien, l'affilié est juste
// crédité côté serveur. N'affecte JAMAIS le prix payé.
function readAffiliateCookie(): string {
  if (typeof document === "undefined") return "";
  const match = document.cookie.match(/(?:^|;\s*)qrb_aff=([A-Z0-9-]{3,24})/);
  return match ? match[1] : "";
}

type ReferralState =
  | { status: "idle" }
  | { status: "checking" }
  | {
      status: "valid";
      ownerPrenom: string;
      discountEur: number;
      // "referral" = code d'un autre (−15€) · "self_promo" = son propre
      // code utilisé en promo retour client (10/20€).
      kind: "referral" | "self_promo";
    }
  | { status: "own" }
  | { status: "invalid"; reason: string };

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
  return (
    <div>
      <label htmlFor={htmlFor} className="block text-sm font-medium text-text-primary mb-1.5">
        {label}
        {optional && <span className="text-text-muted-light ml-1 font-normal">(optionnel)</span>}
      </label>
      {hint && <p className="text-text-muted-light text-xs mb-1.5">{hint}</p>}
      {children}
      {error && <p className="text-urgency text-sm mt-1.5">{error}</p>}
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

/* ── Radio card ── */
function RadioCard({ label, icon: Icon, description, selected, onSelect }: {
  label: string;
  icon: LucideIcon;
  description?: string;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <motion.button
      type="button"
      onClick={onSelect}
      animate={selected ? { scale: [1, 1.015, 1] } : {}}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "flex items-center gap-3 p-4 rounded-lg border-2 transition-all duration-250 text-left w-full hover:-translate-y-0.5 hover:shadow-soft",
        selected
          ? "border-gold bg-gold/5"
          : "border-gray-200 bg-white hover:border-gold/30"
      )}
      aria-pressed={selected}
    >
      <div className={cn(
        "w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0",
        selected ? "bg-gold/20 text-gold" : "bg-bg-tertiary text-text-muted"
      )}>
        <Icon size={18} />
      </div>
      <div>
        <span className={cn("font-semibold text-sm block", selected ? "text-gold" : "text-text-primary")}>
          {label}
        </span>
        {description && <span className="text-text-muted-light text-xs">{description}</span>}
      </div>
      <div className={cn(
        "ml-auto w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0",
        selected ? "border-gold" : "border-text-muted-light/30"
      )}>
        {selected && <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 500, damping: 15 }}
          className="w-2.5 h-2.5 rounded-full bg-gold"
        />}
      </div>
    </motion.button>
  );
}

export default function OrderForm() {
  const [submitSuccess, setSubmitSuccess] = useState(false);
  // Erreur retournée par /api/orders (inventaire plein, aid_closed, validation
  // serveur, etc.). Avant : silent fail — le spinner s'arrêtait sans message
  // visible et l'utilisateur pensait que le site était cassé.
  const [submitError, setSubmitError] = useState<{
    code?: string;
    message: string;
  } | null>(null);
  const [referralState, setReferralState] = useState<ReferralState>({ status: "idle" });
  // Guard double-submit synchrone : react-hook-form's isSubmitting set le bouton
  // disabled très vite, mais un useRef évite toute fenêtre de race entre clic
  // et passage en isSubmitting (et survit aux re-renders sans bouger).
  const inFlightRef = useRef(false);
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<OrderFormValues>({
    resolver: zodResolver(orderSchema),
    defaultValues: {
      payment_method: "stripe",
      quantity: 1,
      sacrifices: [{ niyyah: "", intention: "pour_moi" }],
      is_gift: false,
      notify_recipient: false,
      referred_by_code: "",
    },
    mode: "onSubmit",
  });

  const quantity = watch("quantity") ?? 1;
  const sacrifices = watch("sacrifices") ?? [];
  const isGift = watch("is_gift");
  const notifyRecipient = watch("notify_recipient");
  const referralCode = watch("referred_by_code") || "";
  const email = watch("email") || "";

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
          intention: "pour_moi" as const,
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
  useEffect(() => {
    const current = getValues("sacrifices") ?? [];
    if (current.length === quantity) return;
    if (current.length < quantity) {
      const toAdd = quantity - current.length;
      const extended = [
        ...current,
        ...Array.from({ length: toAdd }, () => ({
          niyyah: "",
          intention: "pour_moi" as const,
        })),
      ];
      setValue("sacrifices", extended, { shouldValidate: false });
    } else {
      setValue("sacrifices", current.slice(0, quantity), {
        shouldValidate: false,
      });
    }
  }, [quantity, getValues, setValue]);

  // Auto-fill depuis le cookie posé par le middleware (?ref=XXX)
  useEffect(() => {
    const fromCookie = readReferralCookie();
    if (fromCookie) {
      setValue("referred_by_code", fromCookie);
    }
  }, [setValue]);

  // Pré-remplissage `quantity` depuis l'URL (?qty=N) — propagation depuis
  // l'ImpactCalculator de la home pour éviter à l'utilisateur de re-sélectionner
  // le nombre de moutons qu'il vient juste de choisir. Borne 1-5 pour suivre le schema.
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


  // Validation live du code parrain (debounce 400ms)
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
    const t = setTimeout(async () => {
      try {
        const params = new URLSearchParams({ code: cleaned });
        const trimmedEmail = email.trim();
        if (trimmedEmail) params.set("email", trimmedEmail);
        const res = await fetch(`/api/referral/validate?${params.toString()}`);
        const data = await res.json();
        if (data.valid) {
          setReferralState({
            status: "valid",
            ownerPrenom: data.ownerPrenom,
            discountEur: data.discountEur,
            kind: data.kind === "self_promo" ? "self_promo" : "referral",
          });
        } else if (data.reason === "own_code") {
          setReferralState({ status: "own" });
        } else {
          setReferralState({ status: "invalid", reason: data.reason || "unknown" });
        }
      } catch {
        setReferralState({ status: "invalid", reason: "network" });
      }
    }, 400);
    return () => clearTimeout(t);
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
      const payload = affiliateCode
        ? { ...data, affiliate_code: affiliateCode }
        : data;
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await res.json().catch(() => ({}));
      if (result.checkout_url) {
        track("payment_started", { payment_method: data.payment_method });
        setSubmitSuccess(true);
        // Brief success animation before redirect
        setTimeout(() => {
          window.location.href = result.checkout_url;
        }, 800);
      } else {
        // L'API a refusé (inventaire plein, aid_closed, validation, etc.).
        // Avant : silent fail — l'utilisateur ne savait pas ce qui s'était
        // passé. Maintenant on remonte le message serveur. Cas "inventory_full"
        // = on encourage la liste d'attente sur /commander (rerender côté
        // serveur basculera vers SoldOutPanel à la prochaine visite).
        const message =
          typeof result?.error === "string" && result.error.length > 0
            ? result.error
            : "Impossible de créer la commande pour le moment. Réessaie dans quelques instants ou contacte-nous.";
        setSubmitError({ code: result?.code, message });
        inFlightRef.current = false;
      }
    } catch {
      setSubmitError({
        message:
          "Erreur réseau pendant l'envoi. Vérifie ta connexion et réessaie.",
      });
      inFlightRef.current = false;
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">

      {/* ── Informations ── */}
      <div>
        <h3 className="text-lg font-bold text-text-primary uppercase tracking-wide mb-5">
          Vos informations
        </h3>
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Prénom" error={errors.prenom?.message} htmlFor="form-prenom">
              <input
                {...register("prenom")}
                id="form-prenom"
                autoComplete="given-name"
                className={inputClass}
                placeholder="Mohamed"
              />
            </Field>
            <Field label="Nom" error={errors.nom?.message} htmlFor="form-nom">
              <input
                {...register("nom")}
                id="form-nom"
                autoComplete="family-name"
                className={inputClass}
                placeholder="Ben Ali"
              />
            </Field>
          </div>
          <Field label="Email" error={errors.email?.message} htmlFor="form-email">
            <input
              {...register("email")}
              id="form-email"
              type="email"
              autoComplete="email"
              inputMode="email"
              className={inputClass}
              placeholder="votre@email.com"
            />
          </Field>
          <Field label="Téléphone" error={errors.telephone?.message} hint="WhatsApp — pour recevoir la vidéo de votre sacrifice" htmlFor="form-telephone">
            <input
              {...register("telephone")}
              id="form-telephone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              className={inputClass}
              placeholder="+33 6 12 34 56 78"
            />
          </Field>
        </div>
      </div>

      {/* ── Nombre de sacrifices (cards visuelles sobres) ── */}
      <div>
        <h3 className="text-lg font-bold text-text-primary uppercase tracking-wide mb-2">
          Nombre de sacrifices
        </h3>
        <p className="text-sm text-text-muted mb-5 leading-relaxed">
          Un sacrifice par adulte du foyer est traditionnellement encouragé.
          Vous pourrez préciser une intention différente pour chaque sacrifice
          ci-dessous.
        </p>
        {errors.quantity && (
          <p className="text-urgency text-sm mb-3">{errors.quantity.message}</p>
        )}

        {/* Grid de cards : 2x2 mobile, 4 cols desktop. Wording neutre et
            respectueux. Une seule vignette informative \"Le plus populaire\"
            sur l'offre 2 sacrifices — repere d'usage factuel, pas une
            promesse religieuse. */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4 pt-2">
          {[
            { qty: 1, title: "Un sacrifice", subtitle: "Pour vous ou un proche", popular: false },
            { qty: 2, title: "Deux sacrifices", subtitle: "Vous et un proche", popular: true },
            { qty: 3, title: "Trois sacrifices", subtitle: "Vous et deux proches", popular: false },
            { qty: 5, title: "Cinq sacrifices", subtitle: "Pour votre foyer", popular: false },
          ].map((pack) => {
            const selected = quantity === pack.qty;
            return (
              <button
                key={pack.qty}
                type="button"
                onClick={() => setQuantity(pack.qty)}
                className={`relative text-left rounded-xl p-4 transition-all duration-200 ${
                  selected
                    ? "bg-primary text-white shadow-glow-primary scale-[1.02] border-2 border-primary"
                    : pack.popular
                    ? "bg-white border-2 border-gold/50 text-text-primary hover:border-gold hover:shadow-soft"
                    : "bg-white border-2 border-gray-200 text-text-primary hover:border-primary/40 hover:shadow-soft"
                }`}
                aria-pressed={selected}
              >
                {pack.popular && (
                  <span
                    className={`absolute -top-2.5 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-[0.08em] whitespace-nowrap shadow-sm ${
                      selected
                        ? "bg-white text-primary"
                        : "bg-gold text-white"
                    }`}
                  >
                    Le plus populaire
                  </span>
                )}
                <div className="text-2xl mb-2 leading-none" aria-hidden>
                  {"🐑".repeat(Math.min(pack.qty, 3))}
                  {pack.qty > 3 && (
                    <span
                      className={`text-sm font-bold align-middle ml-1 ${
                        selected ? "text-white" : "text-text-muted"
                      }`}
                    >
                      × {pack.qty}
                    </span>
                  )}
                </div>
                <div className="font-bold text-sm leading-tight">
                  {pack.title}
                </div>
                <div
                  className={`text-[11px] mt-0.5 leading-snug ${
                    selected ? "text-white/85" : "text-text-muted"
                  }`}
                >
                  {pack.subtitle}
                </div>
                <div className="mt-3 pt-2 border-t border-current/15">
                  <span className="text-lg font-black tabular-nums">
                    {pack.qty * PRICE_AMOUNT}€
                  </span>
                  {pack.qty > 1 && (
                    <span
                      className={`text-[10px] ml-1.5 ${
                        selected ? "text-white/70" : "text-text-muted-light"
                      }`}
                    >
                      {pack.qty} × {PRICE_AMOUNT}€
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
            <span>Autre quantité (notamment 4 sacrifices)</span>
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
                aria-label={`${q} sacrifice${q > 1 ? "s" : ""}`}
              >
                {q}
              </button>
            ))}
          </div>
        </details>

        <p className="text-xs text-text-muted-light mt-3 leading-snug">
          Au-delà de 5,{" "}
          <a
            href={`https://wa.me/33744798883?text=${encodeURIComponent("Bonjour, je souhaite réserver plus de 5 sacrifices")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald font-semibold underline underline-offset-2"
          >
            contactez-nous sur WhatsApp
          </a>
          .
        </p>
      </div>

      {/* ── Blocs dynamiques : 1 par sacrifice ── */}
      {Array.from({ length: quantity }).map((_, idx) => {
        const ordinal =
          idx === 0
            ? "1er"
            : `${idx + 1}e`;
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
            className="border-l-2 border-gold/40 pl-5 ml-1 space-y-5"
          >
            <h3 className="text-lg font-bold text-text-primary uppercase tracking-wide">
              {quantity > 1 ? `Votre ${ordinal} sacrifice` : "Votre sacrifice"}
            </h3>

            {/* Intention */}
            <div>
              <p className="text-sm font-semibold text-text-muted mb-3">
                Intention
              </p>
              {intentionError && (
                <p className="text-urgency text-sm mb-3">{intentionError}</p>
              )}
              <div className="space-y-2">
                <RadioCard
                  label="Pour moi"
                  icon={User}
                  selected={blockIntention === "pour_moi"}
                  onSelect={() =>
                    setValue(`sacrifices.${idx}.intention`, "pour_moi", {
                      shouldValidate: true,
                    })
                  }
                />
                <RadioCard
                  label="Pour ma famille"
                  icon={Users}
                  description="Épouse, parents, enfants..."
                  selected={blockIntention === "famille"}
                  onSelect={() =>
                    setValue(`sacrifices.${idx}.intention`, "famille", {
                      shouldValidate: true,
                    })
                  }
                />
                <RadioCard
                  label="En sadaqa"
                  icon={Heart}
                  description="Pour un proche décédé ou vivant"
                  selected={blockIntention === "sadaqa"}
                  onSelect={() =>
                    setValue(`sacrifices.${idx}.intention`, "sadaqa", {
                      shouldValidate: true,
                    })
                  }
                />
              </div>
            </div>

            {/* Niyyah */}
            <Field
              label={
                blockIntention === "famille"
                  ? "Nom de famille pour ce sacrifice"
                  : blockIntention === "sadaqa"
                  ? "Prénom du bénéficiaire"
                  : "Prénom pour ce sacrifice"
              }
              error={niyyahError}
              hint={
                blockIntention === "famille"
                  ? "Ce nom de famille sera mentionné lors du sacrifice"
                  : "Ce prénom sera mentionné lors du sacrifice"
              }
              htmlFor={`form-niyyah-${idx}`}
            >
              <input
                {...register(`sacrifices.${idx}.niyyah`)}
                id={`form-niyyah-${idx}`}
                autoComplete="off"
                className={inputClass}
                placeholder={
                  blockIntention === "famille"
                    ? "Ex : Famille Mrabet"
                    : blockIntention === "sadaqa"
                    ? "Prénom du proche / défunt"
                    : "Votre prénom"
                }
              />
            </Field>
          </div>
        );
      })}

      {/* ── Mode cadeau ── */}
      <div>
        <h3 className="text-lg font-bold text-text-primary uppercase tracking-wide mb-5">
          Mode
        </h3>
        <div className="flex rounded-lg border-2 border-gray-200 overflow-hidden mb-4">
          <button
            type="button"
            onClick={() => setValue("is_gift", false)}
            className={`flex-1 py-3 text-sm font-semibold font-inter transition-all ${!isGift ? "bg-primary text-white" : "bg-white text-text-muted hover:bg-gray-50"}`}
            aria-pressed={!isGift}
          >
            Pour moi
          </button>
          <button
            type="button"
            onClick={() => setValue("is_gift", true)}
            className={`flex-1 py-3 text-sm font-semibold font-inter transition-all ${isGift ? "bg-primary text-white" : "bg-white text-text-muted hover:bg-gray-50"}`}
            aria-pressed={!!isGift}
          >
            🎁 Offrir à un proche
          </button>
        </div>

        {isGift && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-4 mb-4"
          >
            <Field label="Nom du bénéficiaire" error={errors.recipient_name?.message} htmlFor="form-recipient-name">
              <input
                {...register("recipient_name")}
                id="form-recipient-name"
                autoComplete="name"
                className={inputClass}
                placeholder="Prénom et nom du bénéficiaire"
              />
            </Field>
            <Field label="Message personnalisé" optional error={errors.recipient_message?.message} hint="Apparaîtra sur la confirmation envoyée au bénéficiaire (max. 500 caractères)" htmlFor="form-recipient-message">
              <textarea
                {...register("recipient_message")}
                id="form-recipient-message"
                className={`${inputClass} resize-none`}
                rows={2}
                placeholder="Un petit message pour accompagner le cadeau..."
              />
            </Field>
            <label className="flex items-center gap-2 text-sm text-text-muted cursor-pointer">
              <input
                type="checkbox"
                {...register("notify_recipient")}
                className="rounded border-gray-300 text-primary focus:ring-primary"
              />
              Envoyer la confirmation et la vidéo au bénéficiaire par email
            </label>
            {notifyRecipient && (
              <Field label="Email du bénéficiaire" error={errors.recipient_email?.message} htmlFor="form-recipient-email">
                <input
                  {...register("recipient_email")}
                  id="form-recipient-email"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  className={inputClass}
                  placeholder="email@du.beneficiaire"
                />
              </Field>
            )}
          </motion.div>
        )}
      </div>

      {/* ── Code parrain ── */}
      <div>
        <h3 className="text-lg font-bold text-text-primary uppercase tracking-wide mb-5 flex items-center gap-2">
          <Gift size={18} className="text-gold" /> Code parrain
          <span className="text-text-muted font-normal normal-case text-sm">(optionnel)</span>
        </h3>
        <Field
          label="Vous avez un code parrain ?"
          error={errors.referred_by_code?.message}
          hint="6 caractères — vous bénéficiez de −15€"
          htmlFor="form-referral-code"
        >
          <div className="relative">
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
                referralState.status === "invalid" && referralCode.length === 6 && "border-urgency focus:border-urgency focus:ring-urgency/30"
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
              {referralState.status === "own" && (
                <Gift size={18} className="text-gold" />
              )}
              {referralState.status === "invalid" && referralCode.length === 6 && (
                <X size={18} className="text-urgency" strokeWidth={3} />
              )}
            </div>
          </div>
        </Field>

        <AnimatePresence>
          {referralState.status === "valid" && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="mt-3 flex items-center gap-3 p-3 rounded-lg bg-emerald/10 border border-emerald/30"
            >
              <Check size={18} className="text-emerald flex-shrink-0" strokeWidth={3} />
              <div className="text-sm">
                <span className="font-semibold text-emerald">Code valide</span>
                <span className="text-text-muted">
                  {referralState.kind === "self_promo"
                    ? ` · −${referralState.discountEur}€ — votre remise fidélité, merci de votre confiance`
                    : ` · −${referralState.discountEur}€ appliqués grâce à ${referralState.ownerPrenom}`}
                </span>
              </div>
            </motion.div>
          )}
          {referralState.status === "own" && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="mt-3 flex items-start gap-3 p-3 rounded-lg bg-gold/10 border border-gold/30"
            >
              <Gift size={18} className="text-gold flex-shrink-0 mt-0.5" />
              <div className="text-sm text-text-muted">
                <span className="font-semibold text-gold">Ce code est le vôtre</span> — il
                n&apos;est pas cumulable sur votre propre commande. Partagez-le à vos proches :
                ils ont −15€, et vous gagnez un avoir pour l&apos;Aïd {NEXT_AID_YEAR}.
              </div>
            </motion.div>
          )}
          {referralState.status === "invalid" && referralCode.length === 6 && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="mt-3 text-sm text-urgency"
            >
              Code parrain inconnu — vérifiez l&apos;orthographe.
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Paiement ── */}
      <div>
        <h3 className="text-lg font-bold text-text-primary uppercase tracking-wide mb-5">
          Paiement
        </h3>
        <div className="flex items-center gap-3 p-4 rounded-lg border-2 border-gold bg-gold/5">
          <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 bg-gold/20 text-gold">
            <CreditCard size={18} />
          </div>
          <div>
            <span className="font-semibold text-sm block text-gold">Carte bancaire</span>
            <span className="text-text-muted-light text-xs">
              Visa, Mastercard — paiement sécurisé via Stripe
            </span>
          </div>
        </div>
        {/* Récapitulatif total — affiche prix unitaire × quantité − discount */}
        <div className="mt-3 flex items-center justify-between p-3 rounded-lg bg-bg-secondary border border-gold/20">
          <span className="text-sm text-text-muted">
            {quantity > 1
              ? `Total · ${quantity} moutons à ${PRICE_AMOUNT}€`
              : "Total"}
            {referralState.status === "valid" && (
              <span className="text-text-muted-light">
                {" "}
                · −{referralState.discountEur}€
                {referralState.kind === "self_promo" ? " fidélité" : " parrain"}
              </span>
            )}
          </span>
          <span className="font-bold text-text-primary text-lg tabular-nums">
            {referralState.status === "valid" && (
              <span className="text-text-muted-light line-through mr-2 font-normal text-sm">
                {quantity * PRICE_AMOUNT}€
              </span>
            )}
            <span className={referralState.status === "valid" ? "text-emerald" : ""}>
              {quantity * PRICE_AMOUNT - (referralState.status === "valid" ? referralState.discountEur : 0)}€
            </span>
          </span>
        </div>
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
              ? "Réservations complètes"
              : "Commande non enregistrée"}
          </p>
          <p className="text-text-primary leading-relaxed">{submitError.message}</p>
          {submitError.code === "inventory_full" && (
            <p className="text-text-muted text-xs mt-2">
              Rechargez la page pour vous inscrire sur la liste d&apos;attente — nous vous prévenons dès qu&apos;une place se libère.
            </p>
          )}
        </div>
      )}

      {/* ── Submit ── */}
      <div>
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
              Redirection en cours...
            </motion.div>
          ) : (
            <Button type="submit" size="lg" variant="primary" className="w-full" loading={isSubmitting}>
              {(() => {
                const baseTotal = quantity * PRICE_AMOUNT;
                const finalTotal =
                  baseTotal -
                  (referralState.status === "valid"
                    ? referralState.discountEur
                    : 0);
                return `FINALISER MA COMMANDE — ${finalTotal}€`;
              })()}
            </Button>
          )}
        </AnimatePresence>
        <p className="flex items-center justify-center gap-1.5 text-text-muted-light text-xs mt-3">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          Paiement 100% sécurisé · Données chiffrées SSL
        </p>
        <p className="text-text-muted-light text-xs mt-2 text-center leading-relaxed">
          En validant votre commande, vous acceptez nos{" "}
          <Link href="/cgv" target="_blank" className="underline hover:text-text-primary">
            conditions générales de vente
          </Link>{" "}
          et notre{" "}
          <Link href="/confidentialite" target="_blank" className="underline hover:text-text-primary">
            politique de confidentialité
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
