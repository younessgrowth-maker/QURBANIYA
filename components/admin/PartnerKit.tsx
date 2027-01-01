"use client";

import { useState } from "react";
import { Check, Copy, Download } from "lucide-react";
import { PARTNER_KINDS, partnerSlug, partnerUrl, type PartnerKind } from "@/lib/partners/link";
import { PARTNER_ANSWERS, partnerMessage } from "@/lib/partners/texts";

function CopyButton({ text, label }: { text: string; label: string }) {
  const [state, setState] = useState<"idle" | "done" | "failed">("idle");
  return (
    <button
      type="button"
      onClick={() =>
        navigator.clipboard
          .writeText(text)
          .then(() => setState("done"), () => setState("failed"))
          .then(() => setTimeout(() => setState("idle"), 2500))
      }
      className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold hover:border-gold transition-colors"
    >
      {state === "done" ? <Check size={16} /> : <Copy size={16} />}
      {state === "done" ? "Copié" : state === "failed" ? "Copie impossible, sélectionnez le texte" : label}
    </button>
  );
}

export default function PartnerKit() {
  const [kind, setKind] = useState<PartnerKind>("mosquee");
  const [name, setName] = useState("");
  const ready = partnerSlug(name) !== "";
  const url = ready ? partnerUrl(kind, name) : "";
  const message = ready ? partnerMessage(kind, url) : "";
  const poster = `/api/admin/partners/poster?${new URLSearchParams({ kind, name })}`;

  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-gray-100 bg-white p-5 md:p-6 shadow-sm">
        <div className="grid gap-4 sm:grid-cols-[1fr_2fr]">
          <label className="block text-sm font-medium">
            Type
            <select
              value={kind}
              onChange={(e) => setKind(e.target.value as PartnerKind)}
              className="mt-1.5 block w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-base"
            >
              {Object.entries(PARTNER_KINDS).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </label>
          <label className="block text-sm font-medium">
            Nom et ville
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={80}
              placeholder="Mosquée Exemple, Lyon"
              className="mt-1.5 block w-full rounded-lg border border-gray-200 px-3 py-2.5 text-base"
            />
          </label>
        </div>
        {ready ? (
          <>
            <p className="mt-4 break-all rounded-lg bg-bg-secondary px-4 py-3 text-sm">{url}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={poster}
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary-light transition-colors"
              >
                <Download size={16} /> Télécharger l&apos;affiche
              </a>
              <CopyButton text={url} label="Copier le lien" />
            </div>
          </>
        ) : (
          <p className="mt-4 text-sm text-text-muted">
            Écrivez le nom du partenaire : son affiche, son lien et le message à lui envoyer apparaissent ici.
          </p>
        )}
      </section>

      {ready && (
        <section className="rounded-xl border border-gray-100 bg-white p-5 md:p-6 shadow-sm">
          <h2 className="font-playfair text-xl font-bold">Message à envoyer</h2>
          <p className="mt-3 mb-4 whitespace-pre-line text-sm leading-relaxed">{message}</p>
          <CopyButton text={message} label="Copier le message" />
        </section>
      )}

      <section className="rounded-xl border border-gray-100 bg-white p-5 md:p-6 shadow-sm">
        <h2 className="font-playfair text-xl font-bold">Réponses aux questions fréquentes</h2>
        <dl className="mt-3 space-y-4 text-sm leading-relaxed">
          {PARTNER_ANSWERS.map(([q, a]) => (
            <div key={q}>
              <dt className="font-semibold">{q}</dt>
              <dd className="text-text-muted">{a}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
