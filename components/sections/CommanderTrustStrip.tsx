import { Star, Quote } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { getT } from "@/lib/messages";
import { getFeaturedReviews } from "@/lib/google-reviews";
import { monthYearLabel } from "@/lib/locale-dates";

// Trois avis Google publics, sur la page de commande et d'inscription. Ils
// viennent de lib/google-reviews : la page ne dépend pas de la base pour eux.

const TRUST_STRIP_COUNT = 3;
const TEXT_MAX_CHARS = 160; // Évite que des avis très longs cassent le layout

function StarRow({ rating, label }: { rating: number; label: string }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={label}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          size={12}
          className={n <= rating ? "text-gold fill-gold" : "text-gray-300"}
        />
      ))}
    </div>
  );
}

function truncate(text: string, max: number) {
  if (text.length <= max) return text;
  // On coupe au dernier espace pour éviter une césure brutale au milieu d'un mot.
  const sliced = text.slice(0, max);
  const lastSpace = sliced.lastIndexOf(" ");
  return (lastSpace > 0 ? sliced.slice(0, lastSpace) : sliced) + "…";
}

export default function CommanderTrustStrip({ locale = "fr" }: { locale?: Locale }) {
  const t = getT(locale);
  const reviews = getFeaturedReviews().slice(0, TRUST_STRIP_COUNT);
  if (reviews.length < TRUST_STRIP_COUNT) return null;

  return (
    <section
      aria-label={t("Ils nous ont fait confiance")}
      className="mb-8 max-w-5xl mx-auto"
    >
      <p className="text-center text-text-muted-light text-xs uppercase tracking-widest font-semibold mb-4">
        {t("Ils nous ont fait confiance pour leur sacrifice")}
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
        {reviews.map((r) => {
          const meta = `${t("Avis Google")} · ${monthYearLabel(locale, new Date(r.postedAt))}`;
          return (
            <div
              key={r.author}
              className="bg-white rounded-lg border border-gray-100 p-4 flex flex-col"
            >
              <div className="flex items-center justify-between mb-2">
                <Quote size={14} className="text-gold/40" />
                <StarRow
                  rating={r.rating}
                  label={t("{rating} sur 5 étoiles", { rating: r.rating })}
                />
              </div>
              <p lang={locale === "fr" ? undefined : "fr"} dir="ltr" className="text-text-primary text-xs md:text-[13px] leading-relaxed italic flex-1">
                &ldquo;{truncate(r.text, TEXT_MAX_CHARS)}&rdquo;
              </p>
              <div className="border-t border-gray-100 mt-3 pt-2 text-xs">
                <span className="text-text-primary font-semibold">{r.author}</span>
                <span className="text-text-muted-light"> · {meta}</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
