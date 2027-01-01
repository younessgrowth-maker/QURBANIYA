// Provenance d'une commande : d'où venait le visiteur en arrivant sur le site.
// Un seul mot (« google », « chatgpt », « direct »…) et, pour une publicité, le
// nom de la campagne. Enregistrés sur la commande pour savoir quel canal vend.

const KEY = "qurb_src";
const MAX_LENGTH = 60;

export type TrafficSource = { source: string; campaign: string | null };

const HOSTS: [RegExp, string][] = [
  // Avant Google : une messagerie web n'est pas une recherche.
  [/^(mail|outlook|webmail|messagerie)\.|^com\.google\.android\.gm$/, "email"],
  [/(^|\.)google\./, "google"],
  [/(^|\.)(chatgpt\.com|openai\.com)$/, "chatgpt"],
  [/(^|\.)perplexity\.ai$/, "perplexity"],
  [/(^|\.)bing\.com$/, "bing"],
  [/(^|\.)(facebook\.com|fb\.com)$/, "facebook"],
  [/(^|\.)instagram\.com$/, "instagram"],
  [/(^|\.)tiktok\.com$/, "tiktok"],
  [/(^|\.)(whatsapp\.com|wa\.me)$/, "whatsapp"],
];

const INTERNAL = /(^|\.)(stripe\.com|qurbaniya\.(fr|com))$/;

/** Ne garde que des caractères simples : la valeur vient du navigateur. */
export function cleanSourceValue(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const cleaned = value
    .toLowerCase()
    .replace(/[^a-z0-9._ -]/g, "")
    .trim()
    .slice(0, MAX_LENGTH);
  return cleaned || null;
}

function fromHost(host: string): string {
  const clean = host.toLowerCase().replace(/^www\./, "");
  return HOSTS.find(([pattern]) => pattern.test(clean))?.[1] ?? clean;
}

export function resolveTrafficSource(
  search: string,
  referrer: string,
  ownHost: string
): TrafficSource {
  const params = new URLSearchParams(search);
  const campaign = cleanSourceValue(params.get("utm_campaign"));
  // Google Ads ajoute gclid à ses liens, même sans paramètre utm.
  if (params.has("gclid")) return { source: "google-ads", campaign };

  const utm = cleanSourceValue(params.get("utm_source"));
  if (utm) return { source: fromHost(utm), campaign };

  try {
    const host = new URL(referrer).hostname;
    // Un retour de la page de paiement ou de notre autre domaine n'est pas une nouvelle visite.
    if (host && host !== ownHost && !INTERNAL.test(host)) {
      return { source: cleanSourceValue(fromHost(host)) ?? "direct", campaign };
    }
  } catch {
    // Pas de site de provenance.
  }
  return { source: "direct", campaign };
}

// Remis à zéro à chaque vrai chargement du document.
let referrerRead = false;

/**
 * À appeler à chaque page. Une visite directe n'efface jamais une provenance
 * connue ; un nouveau clic depuis un autre site la remplace.
 *
 * `document.referrer` garde sa valeur d'arrivée pendant toute la navigation
 * interne, et même après un rechargement : on ne le lit qu'à l'arrivée. Ensuite,
 * seule une adresse qui porte sa propre campagne change la provenance.
 */
export function rememberTrafficSource() {
  try {
    const tagged = /[?&](gclid|utm_source)=/.test(window.location.search);
    const entry = performance.getEntriesByType("navigation")[0] as
      | PerformanceNavigationTiming
      | undefined;
    const arrival = !referrerRead && (!entry || entry.type === "navigate");
    referrerRead = true;
    if (!arrival && !tagged && sessionStorage.getItem(KEY)) return;
    const found = resolveTrafficSource(
      window.location.search,
      document.referrer,
      window.location.hostname
    );
    if (found.source === "direct" && sessionStorage.getItem(KEY)) return;
    sessionStorage.setItem(KEY, JSON.stringify(found));
  } catch {
    // Jamais bloquant.
  }
}

export function readTrafficSource(): TrafficSource | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as TrafficSource) : null;
  } catch {
    return null;
  }
}
