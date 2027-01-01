import Link from "next/link";
import { guideTitle } from "@/components/blog/guides/render";
import SectionTitle from "@/components/ui/SectionTitle";
import { blogArticlePath, LOCALE_CONFIG, type Locale } from "@/lib/i18n";
import { getT } from "@/lib/messages";

// Les questions les plus proches d'une commande, pas tout le blog.
const SLUGS = [
  "date-aid-al-adha",
  "prix-mouton-aid",
  "sacrifice-aid-en-ligne-comment-ca-marche",
  "sacrifice-aid-etranger",
  "un-mouton-par-famille",
  "sacrifice-aid-defunt",
  "cheveux-ongles-aid",
  "age-mouton-aid",
];

/** Liens vers les guides, sur l'accueil et la FAQ. */
export default function HomeGuides({ locale = "fr" }: { locale?: Locale }) {
  const t = getT(locale);
  return (
    <section className="py-16 px-4" aria-labelledby="guides">
      <div className="max-w-4xl mx-auto">
        <div id="guides">
          <SectionTitle title={t("Guides de l'Aïd al-Adha")} className="mb-8" />
        </div>
        <ul className="grid sm:grid-cols-2 gap-3">
          {SLUGS.map((slug) => (
            <li key={slug}>
              <Link
                href={blogArticlePath(slug, locale)}
                className="block h-full bg-white border border-gray-100 rounded-xl px-5 py-4 text-text-primary font-semibold leading-snug hover:border-gold/40 hover:text-gold transition-colors"
              >
                {guideTitle(slug, locale)}
              </Link>
            </li>
          ))}
        </ul>
        <p className="text-center mt-6">
          <Link href={`${LOCALE_CONFIG[locale].baseUrl}/blog`} className="text-gold hover:underline font-semibold">
            {t("Voir tous les guides")}
          </Link>
        </p>
      </div>
    </section>
  );
}
