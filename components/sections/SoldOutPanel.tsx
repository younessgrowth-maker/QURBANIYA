"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { Package, CalendarX, CheckCircle2, MessageCircle, Mail, Loader2 } from "lucide-react";
import { useLocale, usePath, useT } from "@/components/providers/LocaleProvider";
import ShareWithFriend from "@/components/ui/ShareWithFriend";
import { whatsappUrl, AID_YEAR, NEXT_AID_YEAR } from "@/lib/constants";
import { track } from "@/lib/track";
import { joinWaitlist } from "@/lib/waitlist-client";

// Panneau "Réservations complètes — inscription liste d'attente" utilisé sur
// /commander dans 3 cas :
//   - variant="upcoming" → l'édition en cours n'a pas encore ouvert.
//   - variant="soldout"  → isFull = true mais cut-off pas atteint (place
//                          peut se libérer si fournisseur débloque du stock)
//   - variant="closed"   → cut-off dépassé, l'Aïd est passé. Inscription
//                          pour ouverture de l'édition suivante.
//
// Dans tous les cas, le formulaire est identique (prénom + email + téléphone)
// et sauve dans la table waitlist. Seuls le titre, l'icône et le paragraphe
// d'intro diffèrent.
//
// Le POST est best-effort côté UX : un email déjà inscrit renvoie 200 et on
// montre quand même l'écran "Merci" pour éviter de faire douter l'utilisateur.

type Variant = "upcoming" | "soldout" | "closed";

interface Props {
  variant?: Variant;
}

export default function SoldOutPanel({ variant = "soldout" }: Props) {
  const id = useId();
  const t = useT();
  const path = usePath();
  const locale = useLocale();
  // « en_… » : la langue de l'inscrit se déduit de la source (lib/i18n, sourceLocale).
  const source = locale === "fr" ? `commander_${variant}` : `${locale}_commander_${variant}`;
  const isSoldout = variant === "soldout";
  const isUpcoming = variant === "upcoming";
  const targetYear = isUpcoming ? AID_YEAR : NEXT_AID_YEAR;
  const [prenom, setPrenom] = useState("");
  const [email, setEmail] = useState("");
  const [telephone, setTelephone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submitting) return;
    setError(null);

    setSubmitting(true);
    const message = await joinWaitlist({
      prenom,
      email,
      telephone,
      source,
    });
    setSubmitting(false);
    setError(t.loose(message ?? undefined) ?? null);
    if (!message) {
      setSubmitted(true);
      track("lead_captured", { source });
    }
  }

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto bg-white border border-gray-100/80 rounded-card p-8 md:p-12 shadow-soft text-center">
        <CheckCircle2 className="text-emerald mx-auto mb-5" size={48} />
        <h2 className="text-xl md:text-2xl font-bold text-text-primary mb-4">
          {!isSoldout
            ? t("Vous êtes inscrit(e) pour l’Aïd {year}", { year: targetYear })
            : t("Vous êtes sur la liste d’attente")}
        </h2>
        {!isSoldout ? (
          <>
            <p className="text-text-muted leading-relaxed mb-2">
              {t.rich(
                "Nous vous écrivons <b>dès que les réservations Aïd {year} ouvriront</b>, en priorité aux personnes inscrites.",
                { b: (c) => <strong className="text-text-primary">{c}</strong> },
                { year: targetYear }
              )}
            </p>
            <p className="text-text-muted leading-relaxed mb-6">
              {t("D'ici là, gardez un œil sur votre boîte mail. Aucune relance entre temps.")}
            </p>
            <ShareWithFriend year={String(targetYear)} />
          </>
        ) : (
          <>
            <p className="text-text-muted leading-relaxed mb-2">
              {t.rich(
                "Nous vous écrivons par email <b>dès qu'une place se libère</b>. Notre fournisseur peut débloquer du stock supplémentaire jusqu'à la veille de l'Aïd.",
                { b: (c) => <strong className="text-text-primary">{c}</strong> }
              )}
            </p>
            <p className="text-text-muted leading-relaxed mb-6">
              {t("Pour augmenter vos chances, contactez-nous aussi sur WhatsApp — la priorité va aux personnes que nous avons en direct.")}
            </p>
            <a
              href={whatsappUrl(t("Salam, je suis sur la liste d'attente Aïd {year}, prévenez-moi en priorité si une place se libère 🙏", { year: AID_YEAR }))}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-emerald hover:bg-emerald/90 text-white font-bold uppercase text-sm px-5 py-3 rounded-xl transition-colors font-inter"
            >
              <MessageCircle size={16} /> {t("Me prévenir sur WhatsApp")}
            </a>
          </>
        )}
      </div>
    );
  }

  const isClosed = variant === "closed";
  const bold = {
    b: (c: string) => <strong className="text-text-primary">{c}</strong>,
  };

  return (
    <div className="max-w-2xl mx-auto bg-white border border-gray-100/80 rounded-card p-5 md:p-8 shadow-soft">
      {/* Avant l'ouverture, le titre de la page dit déjà tout : le formulaire vient d'abord. */}
      {!isUpcoming && <div className="text-center mb-6">
        {isClosed ? (
          <CalendarX className="text-gold mx-auto mb-4" size={44} />
        ) : (
          <Package className="text-urgency mx-auto mb-4" size={44} />
        )}
        <h2 className="text-xl md:text-2xl font-bold text-text-primary mb-2">
          {isClosed
            ? t("Les réservations Aïd {year} sont closes", { year: AID_YEAR })
            : t("Réservations complètes pour l’Aïd {year}", { year: AID_YEAR })}
        </h2>
        <p className="text-text-muted leading-relaxed">
          {isClosed
            ? t.rich(
                "L'Aïd al-Adha {year} est passé. Les commandes pour l'<b>édition {next}</b> ouvriront en début d'année prochaine. Inscrivez-vous ci-dessous pour être prévenu(e) en priorité dès l'ouverture.",
                bold,
                { year: AID_YEAR, next: NEXT_AID_YEAR }
              )
            : t.rich(
                "Tous les moutons disponibles ont été réservés. <b>Une place peut se libérer</b> (annulation, stock supplémentaire débloqué par notre fournisseur). Inscrivez-vous sur la liste d'attente, nous vous écrivons dès qu'une réservation est de nouveau possible.",
                bold
              )}
        </p>
      </div>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor={`${id}-prenom`} className="block text-sm font-semibold text-text-primary mb-1.5">
              {t("Prénom")}
            </label>
            <input
              type="text"
              id={`${id}-prenom`}
              value={prenom}
              onChange={(e) => setPrenom(e.target.value)}
              className="w-full px-3 py-3 text-base border border-[#8C8279] rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
              placeholder={t("Mohamed")}
              autoComplete="given-name"
              required
              disabled={submitting}
            />
          </div>
          <div>
            <label htmlFor={`${id}-email`} className="block text-sm font-semibold text-text-primary mb-1.5">
              {t("Email")}
            </label>
            <input
              type="email"
              id={`${id}-email`}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-3 text-base border border-[#8C8279] rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
              placeholder={t("vous@email.com")}
              autoComplete="email"
              required
              disabled={submitting}
            />
          </div>
        </div>
        {/* Aucun message n'est envoyé par téléphone à l'ouverture : on ne le demande pas. */}
        {isSoldout && <div>
          <label htmlFor={`${id}-telephone`} className="block text-sm font-semibold text-text-primary mb-1.5">
            {t("Téléphone")} <span className="text-text-muted-light font-normal">{t("(optionnel — WhatsApp pour priorité)")}</span>
          </label>
          <input
            type="tel"
            id={`${id}-telephone`}
            value={telephone}
            onChange={(e) => setTelephone(e.target.value)}
            className="w-full px-3 py-3 text-base border border-[#8C8279] rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
            placeholder={t("06 12 34 56 78")}
            autoComplete="tel"
            disabled={submitting}
          />
        </div>}

        {error && (
          <p className="text-urgency text-sm" role="alert">
            {error}
          </p>
        )}

        <button
          data-main-action
          type="submit"
          disabled={submitting}
          className="w-full bg-primary hover:bg-primary-light disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold text-base min-h-[52px] py-3 rounded-xl transition-colors font-inter inline-flex items-center justify-center gap-2"
        >
          {submitting && <Loader2 size={16} className="animate-spin" />}
          {submitting ? t("Inscription…") : isSoldout ? t("M'inscrire sur la liste d'attente") : t("Me prévenir de l'ouverture")}
        </button>
        <p className="text-center text-sm text-text-muted">
          {isUpcoming && t("Inscription gratuite et sans engagement. Aucun mouton n'est réservé à cette étape.")}{" "}
          <Link href={path("/confidentialite")} className="underline underline-offset-2">
            {t("Utilisation de vos données")}
          </Link>
        </p>
      </form>

      <div className="mt-6 pt-6 border-t border-gray-100 text-center">
        <p className="text-sm text-text-muted-light mb-3">
          {t("Une question ? Contactez-nous directement :")}
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            data-main-action
            href={whatsappUrl(t("Salam, je voudrais des nouvelles concernant la liste d'attente Aïd {year}", { year: AID_YEAR }))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 border-2 border-emerald text-emerald hover:bg-emerald/5 font-bold text-sm min-h-11 px-4 py-2 rounded-xl transition-colors font-inter"
          >
            <MessageCircle size={14} /> WhatsApp
          </a>
          <a
            href={`mailto:support@qurbaniya.fr?subject=Liste%20d'attente%20A%C3%AFd%20${AID_YEAR}`}
            className="inline-flex items-center justify-center gap-2 border-2 border-gold text-gold-dark hover:bg-gold/5 font-bold text-sm min-h-11 px-4 py-2 rounded-xl transition-colors font-inter"
          >
            <Mail size={14} /> support@qurbaniya.fr
          </a>
        </div>
      </div>
    </div>
  );
}
