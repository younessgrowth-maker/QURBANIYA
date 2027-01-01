import { og } from "@/lib/og";
import { hreflang, LOCALE_CONFIG, LOCALES } from "@/lib/i18n";
import { siteUrl } from "@/lib/site";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import BookingCta from "@/components/blog/BookingCta";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { FR_ARTICLES } from "@/lib/blog-fr";
import { isoLabel } from "@/lib/locale-dates";

export const metadata: Metadata = {
  title: "Blog — Guides et conseils sur le sacrifice de l'Aïd",
  description:
    "Guides complets sur le sacrifice de l'Aïd al-Adha : dates, prix, règles islamiques, conseils pratiques. Tout savoir avant de commander.",
  alternates: {
    canonical: "https://qurbaniya.fr/blog",
    languages: hreflang(LOCALES, (l) => `${siteUrl(l)}${LOCALE_CONFIG[l].baseUrl}/blog`),
  },
  openGraph: og({
    title: "Blog Qurbaniya — Guides sur le sacrifice de l'Aïd",
    description: "Guides complets sur le sacrifice de l'Aïd al-Adha : dates, prix, règles, conseils.",
    url: "https://qurbaniya.fr/blog",
  }),
};


export default function BlogPage() {
  return (
    <div className="max-w-4xl mx-auto px-4">
      <BreadcrumbJsonLd items={[
        { name: "Accueil", url: "https://qurbaniya.fr" },
        { name: "Blog", url: "https://qurbaniya.fr/blog" },
      ]} />
      {/* Page header */}
      <div className="text-center mb-12">
        <span className="text-gold text-xs font-bold uppercase tracking-[0.2em] mb-3 block font-inter">
          Blog
        </span>
        <h1 className="text-3xl md:text-4xl font-black uppercase mb-4">
          GUIDES & <span className="text-gold">CONSEILS</span>
        </h1>
        <p className="text-text-muted max-w-xl mx-auto">
          Tout ce que vous devez savoir sur le sacrifice de l&apos;Aïd al-Adha, les règles islamiques, et comment bien préparer votre commande.
        </p>
      </div>

      {/* Articles grid */}
      <div className="space-y-6">
        {FR_ARTICLES.map((article) => (
          <Link
            key={article.slug}
            href={`/blog/${article.slug}`}
            className="group block bg-white rounded-xl border border-gray-100 p-6 md:p-8 hover:border-gold/20 hover:shadow-lg transition-all duration-300"
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs font-semibold text-gold bg-gold/10 px-2.5 py-1 rounded-full font-inter">
                {article.category}
              </span>
              <span className="flex items-center gap-1 text-xs text-text-muted-light font-inter">
                <Calendar size={12} />
                Mis à jour le {isoLabel("fr", article.updatedIso)}
              </span>
              <span className="flex items-center gap-1 text-xs text-text-muted-light font-inter">
                <Clock size={12} />
                {article.readTime}
              </span>
            </div>

            <h2 className="text-xl md:text-2xl font-bold text-text-primary group-hover:text-gold transition-colors mb-3">
              {article.title}
            </h2>

            <p className="text-text-muted leading-relaxed mb-4">
              {article.excerpt}
            </p>

            <span className="inline-flex items-center gap-1.5 text-gold font-semibold text-sm font-inter group-hover:gap-2.5 transition-all">
              Lire l&apos;article
              <ArrowRight size={14} />
            </span>
          </Link>
        ))}
      </div>

      <BookingCta source="blog" />
    </div>
  );
}
