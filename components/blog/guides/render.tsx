import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Calendar } from "lucide-react";
import BookingCta, { BookingLink } from "@/components/blog/BookingCta";
import GuidePage, {
  GuideTable,
  SourceLink,
  guideH2,
  guideList,
  guideMetadata,
  guideP,
} from "@/components/blog/GuidePage";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import {
  BLOG_ARTICLES_I18N,
  LOCALES,
  LOCALE_CONFIG,
  blogArticlePath,
  hreflang,
  type Locale,
} from "@/lib/i18n";
import { FR_ARTICLES } from "@/lib/blog-fr";
import { og } from "@/lib/og";
import { siteUrl } from "@/lib/site";
import { isoLabel } from "@/lib/locale-dates";
import { UI } from "@/lib/ui-strings";
import * as ar from "./ar";
import * as en from "./en";
import * as es from "./es";
import * as tr from "./tr";
import type { Block, Guide, Landing, LandingMeta } from "./types";
import * as moreAr from "./more/ar";
import * as moreEn from "./more/en";
import * as moreEs from "./more/es";
import * as moreFr from "./more/fr";
import * as moreTr from "./more/tr";

export type TranslatedLocale = Exclude<Locale, "fr">;
// Fonctions, et non constantes : le compte à rebours suit la régénération.
const CONTENT: Record<TranslatedLocale, { guides: () => Guide[]; landing: () => LandingMeta }> = {
  en,
  es,
  ar,
  tr,
};
const LANDINGS: Record<Exclude<TranslatedLocale, "en" | "ar">, () => Landing> = {
  es: es.landing,
  tr: tr.landing,
};

/** Guides religieux et pages de dates ajoutés en 2027, dans chaque langue. */
const MORE: Record<Locale, () => Guide[]> = {
  fr: moreFr.guides,
  en: moreEn.guides,
  es: moreEs.guides,
  ar: moreAr.guides,
  tr: moreTr.guides,
};
/** En français, seulement les pages décrites ici : les autres ont leur propre fichier. */
export function guidesOf(locale: Locale): Guide[] {
  return locale === "fr" ? MORE.fr() : [...CONTENT[locale].guides(), ...MORE[locale]()];
}

const CTA_CLASS =
  "inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-white font-bold uppercase text-sm px-6 py-3 rounded-xl transition-colors font-inter";

export function Rich({ text }: { text: string }): ReactNode {
  // Espace insécable : le symbole € reste sur la ligne du montant.
  return text.replace(/(\d) €/g, "$1\u00a0€").split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    if (part.startsWith("**")) {
      return <strong key={i} className="text-text-primary">{part.slice(2, -2)}</strong>;
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!link) return part;
    return link[2].startsWith("/") ? (
      <Link key={i} href={link[2]} className="text-gold underline underline-offset-2">{link[1]}</Link>
    ) : (
      <SourceLink key={i} href={link[2]}>{link[1]}</SourceLink>
    );
  });
}

function BlockView({ block }: { block: Block }) {
  if (typeof block === "string") return <p className={guideP}><Rich text={block} /></p>;
  if ("ul" in block) {
    return (
      <ul className={guideList}>
        {block.ul.map((item) => <li key={item}><Rich text={item} /></li>)}
      </ul>
    );
  }
  if ("table" in block) {
    const rows = block.table.rows.map((row) => row.map((cell, i) => <Rich key={i} text={cell} />));
    return <GuideTable head={block.table.head} rows={rows} />;
  }
  return (
    <blockquote className="border-s-4 border-gold bg-gold/5 rounded-e-xl p-5 mb-4">
      <p className="text-text-primary leading-relaxed"><Rich text={block.quote} /></p>
      <footer className="text-sm text-text-muted mt-2">{block.source}</footer>
    </blockquote>
  );
}

function meta(guide: Guide, locale: Locale) {
  return { ...guide, updatedLabel: isoLabel(locale, guide.updatedIso) };
}

// ─── Articles : app/<langue>/blog/[slug] ─────────────────────────────────
type SlugProps = { params: Promise<{ slug: string }> };

/** Fabrique les exports d'une route `[slug]` pour une langue. */
export function guideRoute(locale: TranslatedLocale) {
  const find = (slug: string) =>
    guidesOf(locale).find((g) => BLOG_ARTICLES_I18N[g.slug][locale] === slug);

  return {
    generateStaticParams: () =>
      guidesOf(locale).map((g) => ({ slug: BLOG_ARTICLES_I18N[g.slug][locale] })),
    generateMetadata: async ({ params }: SlugProps): Promise<Metadata> => {
      const guide = find((await params).slug);
      return guide ? guideMetadata(meta(guide, locale), locale) : {};
    },
    Page: async ({ params }: SlugProps) => {
      const guide = find((await params).slug);
      if (!guide) notFound();
      return <GuideArticle guide={guide} locale={locale} />;
    },
  };
}

/** Exports d'une page française décrite dans more/fr.ts : app/(fr)/blog/<slug>/page.tsx */
export function frenchGuide(slug: string) {
  const find = () => MORE.fr().find((g) => g.slug === slug)!;
  return {
    generateMetadata: (): Metadata => guideMetadata(meta(find(), "fr")),
    Page: () => <GuideArticle guide={find()} locale="fr" />,
  };
}

/** Titre d'un article dans une langue, pour un lien. */
export function guideTitle(slug: string, locale: Locale): string | undefined {
  return locale === "fr"
    ? FR_ARTICLES.find((a) => a.slug === slug)?.title
    : guidesOf(locale).find((g) => g.slug === slug)?.title;
}

/** Articles liés : ceux choisis par l'article, sinon ceux de la même langue. */
function relatedGuides(guide: Guide, locale: Locale) {
  const slugs = guide.related ?? guidesOf(locale).map((g) => g.slug).filter((s) => s !== guide.slug);
  return slugs.flatMap((slug) => {
    const label = guideTitle(slug, locale);
    return label ? [{ href: blogArticlePath(slug, locale), label }] : [];
  });
}

function GuideArticle({ guide, locale }: { guide: Guide; locale: Locale }) {
  return (
    <GuidePage
      locale={locale}
      guide={meta(guide, locale)}
      h1={<>{guide.h1[0]} <span className="text-gold">{guide.h1[1]}</span></>}
      brief={guide.brief.map((b) => <Rich key={b} text={b} />)}
      action={<BookingLink className={CTA_CLASS} />}
      faq={guide.faq}
      related={relatedGuides(guide, locale)}
    >
      {guide.sections.map((s) =>
        s === "booking" ? (
          <BookingCta key="booking" source={`${locale === "fr" ? "blog" : locale}_${guide.slug}`.slice(0, 40)} />
        ) : (
          <section key={s.id}>
            <h2 id={s.id} className={guideH2}>{s.h2}</h2>
            {s.blocks.map((b, i) => <BlockView key={i} block={b} />)}
          </section>
        )
      )}
    </GuidePage>
  );
}

// ─── Index du blog et accueil d'une langue ───────────────────────────────
function alternates(path: string, locale: TranslatedLocale): Metadata["alternates"] {
  const url = (l: Locale) => `${siteUrl(l)}${LOCALE_CONFIG[l].baseUrl}${path}`;
  return {
    canonical: url(locale),
    languages: hreflang(LOCALES, url),
  };
}

export function blogIndexMetadata(locale: TranslatedLocale): Metadata {
  const { blogTitle: title, blogDescription: description } = CONTENT[locale].landing();
  const alt = alternates("/blog", locale);
  return { title, description, alternates: alt, openGraph: og({ title, description, url: String(alt?.canonical), locale }) };
}

export function BlogIndex({ locale }: { locale: TranslatedLocale }) {
  const { landing } = CONTENT[locale];
  const ui = UI[locale];
  const base = `${siteUrl(locale)}${LOCALE_CONFIG[locale].baseUrl}`;
  return (
    <div className="max-w-4xl mx-auto px-4">
      <BreadcrumbJsonLd items={[{ name: ui.home, url: base }, { name: ui.footer.blog, url: `${base}/blog` }]} />
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-black mb-4">{landing().blogTitle}</h1>
        <p className="text-text-muted max-w-xl mx-auto">{landing().blogDescription}</p>
      </div>
      <div className="space-y-6">
        {guidesOf(locale).map((g) => (
          <Link
            key={g.slug}
            href={blogArticlePath(g.slug, locale)}
            className="group block bg-white rounded-xl border border-gray-100 p-6 md:p-8 hover:border-gold/20 hover:shadow-lg transition-all duration-300"
          >
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <span className="text-xs font-semibold text-gold bg-gold/10 px-2.5 py-1 rounded-full font-inter">{g.category}</span>
              <span className="flex items-center gap-1 text-xs text-text-muted-light font-inter">
                <Calendar size={12} /> {ui.guide.updated(isoLabel(locale, g.updatedIso))}
              </span>
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-text-primary group-hover:text-gold transition-colors mb-3">{g.title}</h2>
            <p className="text-text-muted leading-relaxed mb-4">{g.description}</p>
            <span className="inline-flex items-center gap-1.5 text-gold font-semibold text-sm font-inter">
              {ui.guide.read} <ArrowRight size={14} className="rtl:rotate-180" />
            </span>
          </Link>
        ))}
      </div>
      <BookingCta source={`${locale}_blog`} />
    </div>
  );
}

export function landingMetadata(locale: TranslatedLocale): Metadata {
  const { title, description } = CONTENT[locale].landing();
  const alt = alternates("", locale);
  return {
    title,
    description,
    alternates: alt,
    openGraph: og({ title, description, url: String(alt?.canonical), locale }),
  };
}

export function LandingPage({ locale }: { locale: keyof typeof LANDINGS }) {
  const l = LANDINGS[locale]();
  const ui = UI[locale];
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: l.faq.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
  return (
    <article className="max-w-3xl mx-auto px-4">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <h1 className="text-3xl md:text-4xl lg:text-[2.75rem] font-black leading-tight mb-6 text-text-primary">
        {l.h1[0]} <span className="text-gold">{l.h1[1]}</span>
      </h1>
      <p className="text-lg text-text-muted leading-relaxed mb-8"><Rich text={l.intro} /></p>
      <p className="mb-10"><BookingLink className={CTA_CLASS} /></p>
      <div className="space-y-4">
        {l.points.map((pt) => (
          <div key={pt.title} className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
            <h2 className="font-bold text-lg text-text-primary mb-2">{pt.title}</h2>
            <p className="text-text-muted leading-relaxed"><Rich text={pt.text} /></p>
          </div>
        ))}
      </div>
      <BookingCta source={`${locale}_accueil`} />
      <section className="mb-10">
        <h2 id="faq" className={guideH2}>{l.faqTitle}</h2>
        <div className="space-y-6">
          {l.faq.map(({ q, a }) => (
            <div key={q}>
              <h3 className="font-bold text-text-primary mb-2">{q}</h3>
              <p className="text-text-muted leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-bg-secondary rounded-xl p-5 md:p-6 border border-gold/10">
        <h2 className="text-gold font-bold text-sm uppercase tracking-wider mb-3 font-inter">{ui.guide.more}</h2>
        <ul className="space-y-2 text-sm font-inter">
          {guidesOf(locale).map((g) => (
            <li key={g.slug}>
              <Link href={blogArticlePath(g.slug, locale)} className="text-text-primary hover:text-gold transition-colors">{g.title}</Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
