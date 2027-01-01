"use client";

import { useState } from "react";
import { Eye, FlaskConical, Loader2, Send } from "lucide-react";
import type { OrderMessageKind, OrderMessageStatus } from "@/lib/order-messages";

const LABELS: Record<OrderMessageKind, { title: string; hint: string }> = {
  "verification-nom": {
    title: "Vérification du nom",
    hint: "Le client relit les noms et répond s'il y a une erreur. Corrigez ensuite le nom dans le tableau des commandes, avant d'imprimer les étiquettes.",
  },
  "date-confirmee": {
    title: "Date confirmée",
    hint: "Une fois la date officielle annoncée et confirmée sur le site.",
  },
  "debut-sacrifices": {
    title: "Les sacrifices ont commencé",
    hint: "À envoyer quand l'équipe sur place vous dit qu'elle a commencé, pas avant. Seuls les clients sans vidéo le reçoivent.",
  },
  "video-en-attente": {
    title: "Vidéo pas encore partie",
    hint: "Pour les clients qui n'ont pas encore reçu leur vidéo. Le message rappelle la date de remboursement promise.",
  },
};

export default function OrderMessagesPanel({ initialMessages }: { initialMessages: OrderMessageStatus[] | null }) {
  const [messages, setMessages] = useState(initialMessages);
  const [busy, setBusy] = useState<string | null>(null);
  const [notice, setNotice] = useState<{ kind: OrderMessageKind; ok: boolean; text: string } | null>(null);

  async function post(kind: OrderMessageKind, mode: "test" | "send") {
    const res = await fetch("/api/admin/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind, mode }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error ?? "Erreur inconnue");
    return data;
  }

  async function run(message: OrderMessageStatus, mode: "test" | "send") {
    const { kind, remaining } = message;
    if (busy) return;
    if (
      mode === "send" &&
      !window.confirm(`Envoyer « ${LABELS[kind].title} » pour ${remaining} commande(s) ? Cet envoi ne peut pas être annulé.`)
    )
      return;
    setBusy(`${kind}-${mode}`);
    setNotice(null);
    let sent = 0;
    let failed = 0;
    let firstError: string | null = null;
    try {
      if (mode === "test") {
        const data = await post(kind, "test");
        setNotice({ kind, ok: true, text: `Email d'essai envoyé à ${data.sent_to}.` });
        return;
      }
      for (;;) {
        const data = await post(kind, "send");
        sent += data.sent;
        failed += data.failed;
        firstError ??= data.first_error;
        setNotice({ kind, ok: true, text: `Envoi en cours : ${sent} email(s) partis…` });
        if (data.remaining === 0 || data.sent === 0) break;
      }
      setNotice({
        kind,
        ok: failed === 0,
        text: failed
          ? `${sent} email(s) envoyés, ${failed} en échec (${firstError ?? "erreur inconnue"}). Relancez pour réessayer.`
          : `${sent} email(s) envoyés.`,
      });
    } catch (e) {
      const text = e instanceof Error ? e.message : "Erreur inconnue";
      setNotice({ kind, ok: false, text: sent ? `${sent} email(s) envoyés avant l'erreur : ${text}` : text });
    } finally {
      setBusy(null);
      const res = await fetch("/api/admin/messages", { cache: "no-store" }).catch(() => null);
      if (res?.ok) setMessages((await res.json()).messages);
    }
  }

  if (!messages) return <p className="text-urgency text-sm">Impossible de lire l&apos;état des messages. Rechargez la page.</p>;

  const button =
    "inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 text-sm text-text-primary hover:border-gold disabled:opacity-50";
  return (
    <ul className="space-y-4">
      {messages.map((m) => (
        <li key={m.kind} className="bg-white rounded-2xl border border-gray-100 shadow-soft p-5">
          <h2 className="font-bold text-lg text-text-primary">{LABELS[m.kind].title}</h2>
          <p className="text-text-muted text-sm mb-3">{LABELS[m.kind].hint}</p>
          <p className="text-sm text-text-primary mb-3">
            <strong>{m.remaining}</strong> à envoyer · {m.alreadySent} déjà envoyé(s)
          </p>
          {m.blocked && <p className="text-sm text-text-muted bg-bg-tertiary rounded-lg px-3 py-2 mb-3">{m.blocked}</p>}
          <div className="flex flex-wrap gap-2">
            <a href={`/api/admin/messages?preview=${m.kind}`} target="_blank" rel="noopener noreferrer" className={button}>
              <Eye size={14} /> Aperçu
            </a>
            <button type="button" onClick={() => run(m, "test")} disabled={!!busy} className={button}>
              {busy === `${m.kind}-test` ? <Loader2 size={14} className="animate-spin" /> : <FlaskConical size={14} />}
              Envoi d&apos;essai à mon adresse
            </button>
            <button
              type="button"
              onClick={() => run(m, "send")}
              disabled={!!busy || !!m.blocked || m.remaining === 0}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-emerald text-white text-sm font-semibold disabled:opacity-40"
            >
              {busy === `${m.kind}-send` ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
              Envoyer à {m.remaining}
            </button>
          </div>
          {notice?.kind === m.kind && (
            <p role="status" className={`text-sm mt-3 ${notice.ok ? "text-emerald" : "text-urgency"}`}>{notice.text}</p>
          )}
        </li>
      ))}
    </ul>
  );
}
