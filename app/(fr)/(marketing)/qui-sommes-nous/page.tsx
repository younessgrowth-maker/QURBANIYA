import { og } from "@/lib/og";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Building2, ExternalLink, MessageCircle, RotateCcw, Star, Tag, Video } from "lucide-react";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { PRICE_AMOUNT, VIDEO_GUARANTEE_DAYS, whatsappUrl } from "@/lib/constants";
import { GOOGLE_PROFILE_URL, getAverageRating, getTotalReviews } from "@/lib/google-reviews";
import { LEGAL } from "@/lib/legal";

// Page de confiance : uniquement des éléments que le visiteur peut vérifier
// lui-même (registre officiel, avis Google, images prises sur place).

const URL = "https://qurbaniya.fr/qui-sommes-nous";
const REGISTRY_URL = `https://annuaire-entreprises.data.gouv.fr/entreprise/${LEGAL.siren}`;

export const metadata: Metadata = {
  title: "Qui sommes-nous ? Nos preuves, à vérifier vous-même",
  description:
    "L'entreprise derrière Qurbaniya, le cheikh, l'équipe à Madagascar, les avis clients et la façon de vérifier que votre sacrifice de l'Aïd a bien été accompli.",
  alternates: { canonical: URL },
  openGraph: og({
    title: "Qui sommes-nous ? | Qurbaniya",
    description: "Entreprise, cheikh, équipe sur place, avis : tout ce que vous pouvez vérifier.",
    url: URL,
  }),
};

const STEPS = [
  {
    icon: Tag,
    title: "Un nom et un numéro",
    text: "Vous indiquez le nom de la personne pour qui le sacrifice est accompli. Une fois payée, votre commande reçoit un numéro qui ne change plus.",
  },
  {
    icon: Video,
    title: "Une vidéo à ce nom",
    text: "Le sacrifice est filmé et la vidéo vous est envoyée par email, et sur WhatsApp quand c'est possible. Nous visons le jour de l'Aïd, et au plus tard les 3 jours qui suivent.",
  },
  {
    icon: RotateCcw,
    title: "Un remboursement possible",
    text: `Tant que le sacrifice n'a pas eu lieu, vous pouvez annuler et être remboursé(e) intégralement. Vous l'êtes aussi si votre vidéo manque toujours ${VIDEO_GUARANTEE_DAYS} jours après l'Aïd.`,
  },
];

export default function QuiSommesNousPage() {
  const rating = getAverageRating().toFixed(1).replace(".", ",");

  return (
    <main className="bg-bg-primary pt-36 pb-16 px-4">
      <BreadcrumbJsonLd
        items={[
          { name: "Accueil", url: "https://qurbaniya.fr" },
          { name: "Qui sommes-nous", url: URL },
        ]}
      />
      <div className="max-w-4xl mx-auto">
        <Breadcrumb items={[{ label: "Qui sommes-nous" }]} />

        <header className="text-center max-w-2xl mx-auto mb-12">
          <h1 className="text-3xl md:text-5xl font-black text-text-primary leading-tight mb-4">
            Qui sommes-nous&nbsp;?
          </h1>
          <p className="text-text-muted leading-relaxed text-base md:text-lg">
            Confier son sacrifice à distance demande de la confiance. Voici qui nous sommes et ce
            que vous pouvez vérifier par vous-même, avant et après votre commande.
          </p>
        </header>

        <section className="bg-white border border-gray-100 rounded-card shadow-soft p-6 md:p-8 mb-8">
          <h2 className="text-xl md:text-2xl font-bold text-text-primary mb-4 flex items-center gap-3">
            <Building2 size={22} className="text-gold flex-shrink-0" aria-hidden />
            Une entreprise française
          </h2>
          <p className="text-text-muted leading-relaxed mb-5">
            Qurbaniya est la marque de la société {LEGAL.raisonSociale}. Son existence se vérifie
            dans l&apos;annuaire officiel des entreprises, tenu par l&apos;État.
          </p>
          <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-3 text-sm mb-5">
            <div>
              <dt className="text-text-muted-light">SIREN</dt>
              <dd className="text-text-primary font-semibold tabular-nums">{LEGAL.sirenFormatte}</dd>
            </div>
            <div>
              <dt className="text-text-muted-light">Siège</dt>
              <dd className="text-text-primary font-semibold">{LEGAL.siegeSocial.complet}</dd>
            </div>
          </dl>
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold">
            <a
              href={REGISTRY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold-dark hover:underline inline-flex items-center gap-1.5"
            >
              Voir la fiche officielle <ExternalLink size={14} aria-hidden />
            </a>
            <Link href="/mentions-legales" className="text-gold-dark hover:underline">
              Mentions légales complètes
            </Link>
          </div>
        </section>

        <section className="grid md:grid-cols-[220px_1fr] gap-6 md:gap-8 items-center mb-12">
          <div className="relative aspect-[3/4] w-full max-w-[220px] mx-auto rounded-card overflow-hidden shadow-medium">
            <Image
              src="/cheikhChamsouddin.jpg"
              alt="Cheikh Chamsouddin, ambassadeur de Qurbaniya"
              fill
              sizes="220px"
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-text-primary mb-3">
              Cheikh Chamsouddin
            </h2>
            <p className="text-text-muted leading-relaxed">
              Formé en sciences islamiques, il est l&apos;ambassadeur de Qurbaniya. Il veille à ce
              que chaque sacrifice soit nominatif, accompli selon les conditions de la Sunnah, et
              filmé. Vous pouvez{" "}
              <Link href="/#message-cheikh" className="text-gold-dark font-semibold hover:underline">
                écouter son message
              </Link>{" "}
              sur la page d&apos;accueil.
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl md:text-2xl font-bold text-text-primary mb-3">
            Une équipe à Madagascar
          </h2>
          <p className="text-text-muted leading-relaxed mb-5">
            Les moutons sont élevés et sacrifiés sur place, et la viande est distribuée à des
            familles de villages reculés. Cette vidéo de 55 secondes a été tournée au milieu du
            troupeau préparé pour l&apos;Aïd 2026.
          </p>
          <video
            src="/videos/madagascar-troupeau.mp4"
            poster="/videos/madagascar-poster.jpg"
            controls
            playsInline
            preload="none"
            className="w-full aspect-video rounded-card bg-black object-cover shadow-medium"
            aria-label="Le troupeau préparé pour l'Aïd 2026 à Madagascar"
          />
          <p className="mt-4 text-sm">
            <Link href="/impact" className="text-gold-dark font-semibold hover:underline">
              Voir les photos et vidéos des distributions
            </Link>
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl md:text-2xl font-bold text-text-primary mb-5">
            Comment vérifier votre sacrifice
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            {STEPS.map(({ icon: Icon, title, text }) => (
              <div key={title} className="bg-white border border-gray-100 rounded-card shadow-soft p-5">
                <Icon size={22} className="text-gold mb-3" aria-hidden />
                <h3 className="font-bold text-text-primary mb-1.5">{title}</h3>
                <p className="text-text-muted text-sm leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
          <p className="text-text-muted text-sm leading-relaxed mt-4">
            Le paiement passe par Stripe&nbsp;: nous ne voyons jamais votre numéro de carte.
          </p>
        </section>

        <section className="bg-white border border-gray-100 rounded-card shadow-soft p-6 md:p-8 mb-12">
          <h2 className="text-xl md:text-2xl font-bold text-text-primary mb-3 flex items-center gap-3">
            <Star size={22} className="text-gold fill-gold flex-shrink-0" aria-hidden />
            {rating}/5 sur {getTotalReviews()} avis Google
          </h2>
          <p className="text-text-muted leading-relaxed mb-4">
            Ces avis sont publiés sur Google par les clients eux-mêmes, et vous pouvez tous les lire.
          </p>
          <a
            href={GOOGLE_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold-dark text-sm font-semibold hover:underline inline-flex items-center gap-1.5"
          >
            Lire les avis sur Google <ExternalLink size={14} aria-hidden />
          </a>
        </section>

        <section className="text-center">
          <h2 className="text-xl md:text-2xl font-bold text-text-primary mb-3">Un doute&nbsp;?</h2>
          <p className="text-text-muted leading-relaxed mb-6">
            Posez-nous votre question avant de commander.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-button bg-primary text-white font-semibold hover:bg-primary-dark transition-colors"
            >
              <MessageCircle size={18} aria-hidden /> Écrire sur WhatsApp
            </a>
            <Link
              href="/commander"
              className="inline-flex items-center justify-center min-h-[48px] px-6 rounded-button border border-primary text-primary font-semibold hover:bg-primary/5 transition-colors"
            >
              Voir l&apos;offre à {PRICE_AMOUNT}&nbsp;€
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
