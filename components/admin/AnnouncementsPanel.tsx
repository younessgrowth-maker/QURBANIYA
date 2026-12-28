"use client";

import { useCallback, useState } from "react";
import { Megaphone, Loader2, Send, FlaskConical, Eye } from "lucide-react";
import type { AnnouncementKind, AnnouncementsStatus } from "@/lib/announcements";

type Audience = "waitlist" | "clients";

type Status = AnnouncementsStatus;

const KIND_LABELS: Record<AnnouncementKind, { title: string; inSentence: string }> = {
  ouverture: { title: "Ouverture", inSentence: "l'annonce d'ouverture" },
  "rappel-j30": { title: "Rappel J-30", inSentence: "le rappel J-30" },
  "rappel-j10": { title: "Rappel J-10", inSentence: "le rappel J-10" },
  "rappel-j3": { title: "Rappel J-3", inSentence: "le rappel J-3" },
};

const LABELS: Record<Audience, { title: string; hint: string }> = {
  waitlist: {
    title: "Liste d'attente",
    hint: "Les personnes qui ont demandé à être prévenues à l'ouverture.",
  },
  clients: {
    title: "Clients des éditions précédentes",
    hint: "Hors inscrits de la liste d'attente et clients déjà servis cette année.",
  },
};

export default function AnnouncementsPanel({ initialStatus }: { initialStatus: Status | null }) {
  const [status, setStatus] = useState<Status | null>(initialStatus);
  const [kind, setKind] = useState<AnnouncementKind>(
    () =>
      initialStatus?.announcements.find((a) => a.window && a.inWindow)?.kind ?? "ouverture"
  );
  const current = status?.announcements.find((a) => a.kind === kind);
  const [busy, setBusy] = useState<string | null>(null);
  const [message, setMessage] = useState<{ tone: "ok" | "error"; text: string } | null>(null);

  const refresh = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/announcements", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Erreur inconnue");
      setStatus(data as Status);
    } catch (e) {
      setMessage({ tone: "error", text: e instanceof Error ? e.message : "Erreur inconnue" });
    }
  }, []);

  async function post(audience: Audience, mode: "test" | "send") {
    const res = await fetch("/api/admin/announcements", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind, audience, mode }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error ?? "Erreur inconnue");
    return data;
  }

  async function sendTest(audience: Audience) {
    if (busy) return;
    setBusy(`${audience}-test`);
    setMessage(null);
    try {
      const data = await post(audience, "test");
      setMessage({ tone: "ok", text: `Email d'essai envoyé à ${data.sent_to}.` });
    } catch (e) {
      setMessage({ tone: "error", text: e instanceof Error ? e.message : "Erreur inconnue" });
    } finally {
      setBusy(null);
    }
  }

  async function sendAll(audience: Audience) {
    if (busy || !status || !current) return;
    const count = current[audience].remaining;
    const confirmed = window.confirm(
      `Envoyer ${KIND_LABELS[kind].inSentence} ${status.year} à ${count} personne(s) (${LABELS[audience].title.toLowerCase()}) ? Cet envoi ne peut pas être annulé.`
    );
    if (!confirmed) return;

    setBusy(`${audience}-send`);
    setMessage(null);
    let total = 0;
    let failed = 0;
    let firstError: string | null = null;
    try {
      // Envoi par lots : on rappelle la route tant qu'il reste des destinataires
      // et que le dernier lot a réellement envoyé quelque chose.
      for (;;) {
        const data = await post(audience, "send");
        total += data.sent;
        failed += data.failed;
        firstError = firstError ?? data.first_error;
        setMessage({ tone: "ok", text: `Envoi en cours : ${total} email(s) partis…` });
        if (data.remaining === 0 || data.sent === 0) break;
      }
      setMessage(
        failed > 0
          ? {
              tone: "error",
              text: `${total} email(s) envoyés, ${failed} en échec (${firstError ?? "erreur inconnue"}). Relancez l'envoi pour réessayer.`,
            }
          : { tone: "ok", text: `${total} email(s) envoyés.` }
      );
    } catch (e) {
      setMessage({
        tone: "error",
        text: `${total} email(s) envoyés avant l'erreur : ${e instanceof Error ? e.message : "erreur inconnue"}`,
      });
    } finally {
      setBusy(null);
      refresh();
    }
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-soft p-6 mb-8">
      <div className="flex items-center gap-2 mb-1">
        <Megaphone size={18} className="text-gold" />
        <h2 className="font-bold text-lg text-text-primary">
          Annonces et rappels{status ? ` ${status.year}` : ""}
        </h2>
      </div>
      <p className="text-text-muted text-sm mb-5">
        Des emails d&apos;information, sans offre. Chaque personne reçoit chaque message une
        seule fois, jamais si elle s&apos;est désinscrite ou a déjà commandé cette année.
      </p>

      {status && (
        <div className="flex flex-wrap gap-2 mb-5" role="group" aria-label="Message à envoyer">
          {status.announcements.map((a) => (
            <button
              key={a.kind}
              type="button"
              aria-pressed={a.kind === kind}
              disabled={!!busy}
              onClick={() => {
                setKind(a.kind);
                setMessage(null);
              }}
              className={`px-3 py-2 rounded-lg border text-sm font-semibold disabled:opacity-50 ${
                a.kind === kind
                  ? "border-gold bg-gold/10 text-text-primary"
                  : "border-gray-200 text-text-muted hover:border-gold"
              }`}
            >
              {KIND_LABELS[a.kind].title}
            </button>
          ))}
        </div>
      )}

      {status && !status.open && (
        <div className="border border-gray-200 bg-bg-tertiary rounded-xl p-4 text-sm text-text-primary mb-5">
          <strong>Les réservations {status.year} ne sont pas ouvertes.</strong> L&apos;envoi réel
          est bloqué tant que le site n&apos;accepte pas de commande. L&apos;aperçu et
          l&apos;envoi d&apos;essai restent possibles pour relire le message.
        </div>
      )}

      {status?.open && current?.window && !current.inWindow && (
        <div className="border border-gray-200 bg-bg-tertiary rounded-xl p-4 text-sm text-text-primary mb-5">
          Ce rappel peut partir entre {current.window.from} et {current.window.to} jour
          {current.window.to > 1 ? "s" : ""} avant l&apos;Aïd. L&apos;aperçu et l&apos;envoi
          d&apos;essai restent possibles.
        </div>
      )}

      {!status && (
        <p className="text-urgency text-sm">
          Impossible de lire l&apos;état des annonces. Rechargez la page.
        </p>
      )}

      {status && current && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {(["waitlist", "clients"] as const).map((audience) => {
            const s = current[audience];
            return (
              <div key={audience} className="border border-gray-200 rounded-xl p-4">
                <p className="font-semibold text-text-primary">{LABELS[audience].title}</p>
                <p className="text-text-muted-light text-xs mb-3">{LABELS[audience].hint}</p>
                <p className="text-3xl font-black text-text-primary">{s.remaining}</p>
                <p className="text-text-muted text-xs mb-4">
                  à envoyer · {s.alreadySent} déjà envoyé(s) · {s.unsubscribed} désinscrit(s)
                </p>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={`/api/admin/announcements?kind=${kind}&preview=${audience}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 text-sm text-text-primary hover:border-gold"
                  >
                    <Eye size={14} /> Aperçu
                  </a>
                  <button
                    type="button"
                    onClick={() => sendTest(audience)}
                    disabled={!!busy}
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 text-sm text-text-primary hover:border-gold disabled:opacity-50"
                  >
                    {busy === `${audience}-test` ? (
                      <Loader2 size={14} className="animate-spin" />
                    ) : (
                      <FlaskConical size={14} />
                    )}
                    Envoi d&apos;essai à mon adresse
                  </button>
                  <button
                    type="button"
                    onClick={() => sendAll(audience)}
                    disabled={!!busy || !status.open || !current.inWindow || s.remaining === 0}
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-emerald text-white text-sm font-semibold disabled:opacity-40"
                  >
                    {busy === `${audience}-send` ? (
                      <Loader2 size={14} className="animate-spin" />
                    ) : (
                      <Send size={14} />
                    )}
                    Envoyer à {s.remaining}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {current && (
        <p className="text-text-muted text-sm mt-4">
          Ventes venues du lien de cet email :{" "}
          <strong className="text-text-primary">
            {current.sales.orders} commande{current.sales.orders > 1 ? "s" : ""}
          </strong>{" "}
          ({current.sales.sheep} mouton{current.sales.sheep > 1 ? "s" : ""}). Une personne qui
          revient plus tard sans cliquer sur le lien n&apos;est pas comptée.
        </p>
      )}

      {message && (
        <p
          className={`text-sm mt-4 ${message.tone === "ok" ? "text-emerald" : "text-urgency"}`}
          role="status"
        >
          {message.text}
        </p>
      )}
    </div>
  );
}
