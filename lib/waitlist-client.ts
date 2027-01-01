import { readTrafficSource } from "@/lib/traffic-source";

/**
 * Inscription à la liste d'attente depuis le navigateur.
 * Renvoie `null` si tout va bien, sinon le message français à afficher (à passer
 * dans `t.loose()`).
 */
export async function joinWaitlist(input: {
  prenom: string;
  email: string;
  telephone?: string;
  source: string;
}): Promise<string | null> {
  const prenom = input.prenom.trim();
  const email = input.email.trim();
  if (!prenom || !email) return "Prénom et email obligatoires.";
  try {
    const res = await fetch("/api/waitlist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        prenom,
        email,
        telephone: input.telephone?.trim() || undefined,
        source: input.source,
        traffic: readTrafficSource(),
      }),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || json.ok === false) return json.error ?? "Erreur d'enregistrement. Réessayez.";
    return null;
  } catch {
    return "Erreur réseau. Réessayez dans quelques instants.";
  }
}
