import { BOOKING_START_DATE } from "@/lib/constants";
import { SITE_FR } from "@/lib/site";
import { sitemapEntries } from "@/lib/sitemap-entries";

// IndexNow prévient Bing (et les moteurs qui s'appuient sur lui) qu'une page a
// changé. Google ne l'utilise pas. La clé est publique par construction : elle
// prouve seulement que le domaine est à nous, via le fichier public/<clé>.txt.
const KEY = "c3bf3a4dda08505ca2b5531499e46d21";
const DAY_MS = 24 * 60 * 60 * 1000;

const dayOf = (date: Date) => date.toISOString().slice(0, 10);

/** Pages modifiées la veille ou le jour même, plus l'accueil et la commande à l'ouverture. */
export function changedUrls(now = new Date()): string[] {
  const recent = [dayOf(now), dayOf(new Date(now.getTime() - DAY_MS))];
  const changed = sitemapEntries()
    .filter(({ lastModified }) => lastModified && recent.includes(String(lastModified).slice(0, 10)))
    .map(({ url }) => url);
  const opening = recent.includes(dayOf(new Date(BOOKING_START_DATE)));
  return opening ? [SITE_FR, `${SITE_FR}/commander`, ...changed] : changed;
}

/** Renvoie le nombre de pages signalées. Lève une erreur si le service refuse. */
export async function submitChangedUrls(now = new Date()): Promise<number> {
  // Jamais depuis une copie de test ou un aperçu.
  if (process.env.VERCEL_ENV !== "production") return 0;
  const urls = changedUrls(now);
  let sent = 0;
  for (const host of new Set(urls.map((url) => new URL(url).host))) {
    const urlList = urls.filter((url) => new URL(url).host === host);
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host, key: KEY, keyLocation: `https://${host}/${KEY}.txt`, urlList }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`IndexNow ${host} : ${res.status}`);
    sent += urlList.length;
  }
  return sent;
}
