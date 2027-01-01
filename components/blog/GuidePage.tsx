import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import LanguageSwitcher from "@/components/blog/LanguageSwitcher";
import { blogArticleUrl, blogHreflangAlternates, LOCALE_CONFIG, type Locale } from "@/lib/i18n";
import { og } from "@/lib/og";
import { siteUrl } from "@/lib/site";
import { UI } from "@/lib/ui-strings";

export type GuideImage = { src: string; width: number; height: number; alt: string; caption: string };

/** Le troupeau de l'Aïd 2026, image tirée de notre vidéo. */
export const HERD_IMAGE = { src: "/images/troupeau-madagascar.jpg", width: 848, height: 478 };

/**
 * Modèle des pages permanentes du blog (adresse sans année). Une page fournit
 * son contenu ; le modèle s'occupe du titre, du sommaire « En bref », de la FAQ
 * (affichée et en données structurées, à l'identique) et des liens.
 */
export type GuideMeta = {
  /** Clé de l'article dans BLOG_ARTICLES_I18N */
  slug: string;
  title: string;
  description: string;
  breadcrumb: string;
  publishedIso: string;
  updatedIso: string;
  updatedLabel: string;
  /** Photo prise par l'équipe, affichée sous le résumé et reprise au partage */
  image?: GuideImage;
};

export function guideMetadata(g: GuideMeta, locale: Locale = "fr"): Metadata {
  const url = blogArticleUrl(g.slug, locale);
  return {
    title: g.title,
    description: g.description,
    alternates: { canonical: url, languages: blogHreflangAlternates(g.slug) },
    openGraph: og({
      title: g.title,
      description: g.description,
      url,
      type: "article",
      locale,
      publishedTime: `${g.publishedIso}T00:00:00Z`,
      modifiedTime: `${g.updatedIso}T00:00:00Z`,
    }),
  };
}

export const guideH2 = "text-2xl font-bold text-text-primary mb-4 scroll-mt-32";
export const guideP = "text-text-muted leading-relaxed mb-4";
export const guideList = "space-y-2 text-text-muted leading-relaxed list-disc ps-5 mb-4";

export function SourceLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-gold underline underline-offset-2">
      {children}
    </a>
  );
}

export function GuideTable({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <table className="w-full text-sm font-inter mb-4">
      <thead>
        <tr className="border-b-2 border-gold/30">
          {head.map((h) => (
            <th key={h} className="text-start py-3 px-3 font-bold text-text-primary">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody className="text-text-muted">
        {rows.map((row, i) => (
          <tr key={i} className="border-b border-gray-100">
            {row.map((cell, j) => (
              <td key={j} className={`py-3 px-3 align-top ${j === 0 ? "font-bold text-text-primary" : ""}`}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function GuidePage({
  locale = "fr",
  guide,
  h1,
  brief,
  action,
  faq,
  related,
  children,
}: {
  locale?: Locale;
  guide: GuideMeta;
  h1: ReactNode;
  brief: ReactNode[];
  action: ReactNode;
  faq: { q: string; a: string }[];
  related: { href: string; label: string }[];
  children: ReactNode;
}) {
  const url = blogArticleUrl(guide.slug, locale);
  const ui = UI[locale];
  const base = LOCALE_CONFIG[locale].baseUrl;
  const graph = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: guide.title,
      inLanguage: LOCALE_CONFIG[locale].htmlLang,
      author: { "@type": "Organization", name: "Qurbaniya", url: "https://qurbaniya.fr" },
      datePublished: guide.publishedIso,
      dateModified: guide.updatedIso,
      image: guide.image ? `${siteUrl(locale)}${guide.image.src}` : `${siteUrl(locale)}/opengraph-image`,
      publisher: {
        "@type": "Organization",
        name: "Qurbaniya",
        logo: { "@type": "ImageObject", url: "https://qurbaniya.fr/logos/qurbaniya-logo-dark.svg" },
      },
      mainEntityOfPage: url,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
      <BreadcrumbJsonLd
        items={[
          { name: ui.home, url: `${siteUrl(locale)}${base}` },
          { name: ui.footer.blog, url: `${siteUrl(locale)}${base}/blog` },
          { name: guide.breadcrumb, url },
        ]}
      />
      <article className="max-w-3xl mx-auto px-4">
        <nav aria-label={ui.guide.breadcrumb} className="flex items-center gap-2 text-sm text-text-muted-light mb-8 font-inter">
          <Link href={base || "/"} className="hover:text-gold transition-colors">{ui.home}</Link>
          <span>/</span>
          <Link href={`${base}/blog`} className="hover:text-gold transition-colors">{ui.footer.blog}</Link>
          <span>/</span>
          <span className="text-text-primary">{guide.breadcrumb}</span>
        </nav>

        <p className="flex items-center gap-1 text-xs text-text-muted-light font-inter mb-4">
          <Calendar size={12} /> {ui.guide.updated(guide.updatedLabel)}
        </p>
        <h1 className="text-3xl md:text-4xl lg:text-[2.75rem] font-black leading-tight mb-6">{h1}</h1>

        <div className="bg-gold/5 border border-gold/20 rounded-xl p-5 md:p-6 mb-8">
          <h2 className="text-gold font-bold text-sm uppercase tracking-wider mb-3 font-inter">{ui.guide.brief}</h2>
          <ul className="space-y-2 text-text-muted leading-relaxed list-disc ps-5">
            {brief.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
        </div>
        <div className="mb-10">{action}</div>

        {guide.image && (
          <figure className="mb-10">
            <Image
              src={guide.image.src}
              width={guide.image.width}
              height={guide.image.height}
              alt={guide.image.alt}
              sizes="(min-width: 768px) 736px, 100vw"
              className="w-full h-auto rounded-xl"
            />
            <figcaption className="text-sm text-text-muted mt-2">{guide.image.caption}</figcaption>
          </figure>
        )}

        <div className="space-y-10">
          {children}

          <section>
            <h2 id="faq" className={guideH2}>{ui.guide.faq}</h2>
            <div className="space-y-3">
              {faq.map(({ q, a }) => (
                <details key={q} className="group bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
                  <summary className="font-bold text-text-primary cursor-pointer list-none flex items-center justify-between gap-4 text-sm">
                    {q}
                    <span aria-hidden="true" className="text-gold text-xl group-open:rotate-45 transition-transform">+</span>
                  </summary>
                  <p className="mt-3 text-text-muted leading-relaxed text-sm">{a}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="bg-bg-secondary rounded-xl p-5 md:p-6 border border-gold/10">
            <h2 className="text-gold font-bold text-sm uppercase tracking-wider mb-3 font-inter">{ui.guide.more}</h2>
            <ul className="space-y-2 text-sm font-inter">
              {related.map((r) => (
                <li key={r.href}>
                  <Link href={r.href} className="text-text-primary hover:text-gold transition-colors">{r.label}</Link>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-100 flex flex-wrap items-center justify-between gap-4">
          <LanguageSwitcher canonicalSlug={guide.slug} currentLocale={locale} label={ui.guide.readIn} />
          <Link href={`${base}/blog`} className="inline-flex items-center gap-2 text-gold font-semibold font-inter text-sm">
            {ui.guide.all} <ArrowRight size={14} className="rtl:rotate-180" />
          </Link>
        </div>
      </article>
    </>
  );
}
