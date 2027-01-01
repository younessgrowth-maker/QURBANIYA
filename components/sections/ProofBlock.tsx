import Link from "next/link";
import { GOOGLE_PROFILE_URL, getProofReviews } from "@/lib/google-reviews";

/**
 * Preuves pour les visiteurs arrivés de Google sur une page ville ou un article :
 * la vidéo tournée sur place et deux avis de clients. Textes en français seulement.
 */
export default function ProofBlock() {
  const link = "text-gold hover:underline font-semibold";
  return (
    <section aria-labelledby="preuves">
      <h2 id="preuves" className="text-2xl font-bold text-text-primary mb-4 scroll-mt-32">
        Nos moutons à Madagascar, et ce qu&apos;en disent nos clients
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
        <figure>
          <video
            src="/videos/madagascar-troupeau.mp4"
            poster="/videos/madagascar-poster.jpg"
            controls
            playsInline
            preload="none"
            aria-label="Vidéo du troupeau préparé pour l'Aïd 2026 à Madagascar"
            className="w-full aspect-video object-cover rounded-xl bg-black"
          />
          <figcaption className="text-xs text-text-muted mt-2">
            Le troupeau préparé pour l&apos;Aïd 2026, filmé sur place (55 secondes).{" "}
            <Link href="/impact" className={link}>Voir la distribution</Link>
          </figcaption>
        </figure>
        <div className="space-y-3">
          {getProofReviews().map((r) => (
            <blockquote key={r.author} className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm">
              <p className="text-sm text-text-muted leading-relaxed">« {r.text} »</p>
              <footer className="text-xs font-semibold text-text-primary mt-2">{r.author}, avis Google</footer>
            </blockquote>
          ))}
          <a href={GOOGLE_PROFILE_URL} target="_blank" rel="noopener noreferrer" className={`${link} text-sm inline-block`}>
            Lire tous les avis sur Google
          </a>
        </div>
      </div>
    </section>
  );
}
