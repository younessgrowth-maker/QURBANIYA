// Content-Security-Policy. Avec `admin`, autorise en plus ce dont la page
// /admin/videos a besoin pour lire le numéro des étiquettes (Tesseract) :
// son script et ses données sur jsdelivr, un worker créé depuis un blob et
// la compilation WebAssembly. Le site public garde la politique stricte.
// Le navigateur garde la politique de la première page chargée : en
// arrivant sur l'admin par un lien interne du site public, recharger la page.
const TESSERACT_CDN = "https://cdn.jsdelivr.net";
function contentSecurityPolicy({ admin = false } = {}) {
  return [
    "default-src 'self'",
    // 'unsafe-eval' uniquement en dev : le rechargement à chaud de Next
    // en a besoin, sans quoi rien ne s'hydrate sur localhost.
    `script-src 'self' 'unsafe-inline'${
      process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""
    } https://va.vercel-scripts.com${
      admin ? ` ${TESSERACT_CDN} 'wasm-unsafe-eval'` : ""
    }`,
    ...(admin ? ["worker-src 'self' blob:"] : []),
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https://smhpeolksotaabdnfcxf.supabase.co",
    "media-src 'self' https://smhpeolksotaabdnfcxf.supabase.co",
    "font-src 'self' data:",
    `connect-src 'self' https://smhpeolksotaabdnfcxf.supabase.co https://va.vercel-scripts.com${
      admin ? ` ${TESSERACT_CDN}` : ""
    }`,
    "frame-src 'self'",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "object-src 'none'",
    "upgrade-insecure-requests",
  ].join("; ");
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Racine du projet explicite : un autre package-lock.json existe plus haut
  // sur certaines machines et Turbopack le prendrait pour la racine.
  turbopack: { root: import.meta.dirname },
  // 404 globale (app/global-not-found.tsx) : nécessaire avec un layout
  // racine par langue.
  experimental: { globalNotFound: true },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      // Pages villes sans information propre à la ville, fusionnées dans le guide.
      {
        source: "/mouton-aid-:ville(paris|toulouse|marseille|lille|strasbourg|bordeaux|nice|rennes|nantes|grenoble|mulhouse|dijon|rouen|ile-de-france)",
        destination: "/blog/reserver-mouton-aid",
        permanent: true,
      },
      // Deux articles prix de 2026 fusionnés dans une page permanente.
      {
        source: "/blog/:slug(prix-mouton-france-2026|combien-coute-mouton-aid-2026-france)",
        destination: "/blog/prix-mouton-aid",
        permanent: true,
      },
      // Articles de dates 2026, devenus des pages permanentes.
      {
        source: "/blog/:slug(date-aid-al-adha-2026|aid-al-adha-2026-dans-combien-de-jours)",
        destination: "/blog/date-aid-al-adha",
        permanent: true,
      },
      { source: "/blog/tabaski-2026-france", destination: "/blog/tabaski", permanent: true },
      { source: "/blog/jour-arafat-2026", destination: "/blog/jour-arafat", permanent: true },
      // Articles traduits de 2026, remplacés par des pages permanentes.
      { source: "/en/blog/:slug(day-of-arafah-2026)", destination: "/en/blog/day-of-arafah", permanent: true },
      { source: "/en/blog/:slug(eid-al-adha-2026-date|eid-al-adha-2026-countdown)", destination: "/en/blog/eid-al-adha-date", permanent: true },
      { source: "/en/blog/:slug(sheep-price-france-2026|how-much-eid-sheep-2026-france)", destination: "/en/blog/sheep-price-france", permanent: true },
      { source: "/en/blog/:slug(tabaski-2026-france)", destination: "/en/blog/tabaski", permanent: true },
      { source: "/en/blog/:slug(last-minute-eid-sheep-booking-2026)", destination: "/en/blog/online-qurbani-how-it-works", permanent: true },
      { source: "/es/blog/:slug(dia-de-arafah-2026)", destination: "/es/blog/dia-de-arafah", permanent: true },
      { source: "/es/blog/:slug(fecha-eid-al-adha-2026|eid-al-adha-2026-cuenta-regresiva)", destination: "/es/blog/fecha-eid-al-adha", permanent: true },
      { source: "/es/blog/:slug(precio-cordero-francia-2026|cuanto-cuesta-cordero-eid-2026-francia)", destination: "/es/blog/precio-cordero-francia", permanent: true },
      { source: "/es/blog/:slug(tabaski-2026-francia)", destination: "/es/blog/tabaski", permanent: true },
      { source: "/es/blog/:slug(reserva-ultima-hora-cordero-eid-2026)", destination: "/es/blog/qurbani-online-como-funciona", permanent: true },
      { source: "/ar/blog/:slug(yawm-arafah-2026)", destination: "/ar/blog/yawm-arafah", permanent: true },
      { source: "/ar/blog/:slug(tarikh-eid-al-adha-2026|eid-al-adha-2026-aad-tanazuli)", destination: "/ar/blog/tarikh-eid-al-adha", permanent: true },
      { source: "/ar/blog/:slug(siar-al-kharuf-fransa-2026|thaman-kharuf-eid-2026-fransa)", destination: "/ar/blog/siar-al-kharuf-fransa", permanent: true },
      { source: "/ar/blog/:slug(tabaski-2026-fransa)", destination: "/ar/blog/tabaski", permanent: true },
      { source: "/ar/blog/:slug(hajz-kharuf-eid-akhir-lahza-2026)", destination: "/ar/blog/qurbani-online-kayfa-yaamal", permanent: true },
      { source: "/tr/blog/:slug(arefe-gunu-2026)", destination: "/tr/blog/arefe-gunu", permanent: true },
      {
        source: "/blog/reserver-mouton-aid-derniere-minute-2026",
        destination: "/blog/reserver-mouton-aid",
        permanent: true,
      },
      {
        source: "/offrandes",
        destination: "/commander",
        permanent: true,
      },
      {
        source: "/offres",
        destination: "/commander",
        permanent: true,
      },
      {
        source: "/sacrifice",
        destination: "/commander",
        permanent: true,
      },
      {
        source: "/sacrifice-aid-2026",
        destination: "/commander",
        permanent: true,
      },
      {
        source: "/products/:slug*",
        destination: "/commander",
        permanent: true,
      },
      {
        source: "/collections/:slug*",
        destination: "/commander",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            // Header XSS auditeur déprécié : "1; mode=block" peut introduire
            // des vulnérabilités sur de vieux navigateurs. La reco moderne est
            // "0" (désactivé) + s'appuyer sur une CSP (à ajouter séparément).
            key: "X-XSS-Protection",
            value: "0",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            // Content-Security-Policy — défense en profondeur XSS/exfiltration.
            // 'unsafe-inline' requis par Next (scripts d'hydratation) + Framer
            // Motion (styles inline). Sources externes minimales : Supabase
            // (API client + images /impact), Unsplash (images), Vercel
            // Analytics/Speed Insights. Stripe est 100% server-side (checkout
            // en redirection) → rien à autoriser. Pas de realtime → pas de wss.
            key: "Content-Security-Policy",
            value: contentSecurityPolicy(),
          },
        ],
      },
      // Pages admin : même politique, plus de quoi charger la lecture des
      // étiquettes vidéo (Tesseract, servi par jsdelivr). Cette entrée vient
      // après la règle générale : pour une même clé, la dernière l'emporte.
      {
        source: "/admin/:path*",
        headers: [
          {
            key: "Content-Security-Policy",
            value: contentSecurityPolicy({ admin: true }),
          },
        ],
      },
      // Fichiers de /public (logos, photo, audio, polices) : leur nom ne
      // change pas quand leur contenu change, donc pas d'`immutable` (un
      // logo remplacé resterait un an dans les navigateurs). Un jour de
      // cache, puis revalidation en arrière-plan. Les fichiers versionnés de
      // /_next/static gardent le cache long posé par Next lui-même.
      {
        source: "/:path((?!_next/).*\\.(?:svg|png|jpg|jpeg|webp|avif|woff2|mp3|mp4))",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
