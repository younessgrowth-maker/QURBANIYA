"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Loader2 } from "lucide-react";
import { track } from "@/lib/track";
import { joinWaitlist } from "@/lib/waitlist-client";

/** Inscription courte à la liste d'attente, posée sur un fond sombre. */
export default function WaitlistForm({ source, year }: { source: string; year: string }) {
  const id = useId();
  const [prenom, setPrenom] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    const message = await joinWaitlist({ prenom, email, source });
    setSubmitting(false);
    setError(message);
    if (!message) {
      setSubmitted(true);
      track("lead_captured", { source });
    }
  }

  if (submitted) {
    return (
      <p role="status" className="flex items-center justify-center gap-2 text-white font-semibold font-inter">
        <CheckCircle2 className="text-gold flex-shrink-0" size={22} />
        C&apos;est noté : nous vous écrirons à l&apos;ouverture des réservations {year}.
      </p>
    );
  }

  const field =
    "w-full px-3 py-3 rounded-lg bg-white text-text-primary text-base border border-transparent focus:outline-none focus:ring-2 focus:ring-gold";

  return (
    <form onSubmit={handleSubmit} className="max-w-xl mx-auto text-left font-inter">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor={`${id}-prenom`} className="block text-sm font-semibold text-white mb-1">
            Prénom
          </label>
          <input
            id={`${id}-prenom`}
            type="text"
            value={prenom}
            onChange={(e) => setPrenom(e.target.value)}
            className={field}
            autoComplete="given-name"
            maxLength={80}
            required
            disabled={submitting}
          />
        </div>
        <div>
          <label htmlFor={`${id}-email`} className="block text-sm font-semibold text-white mb-1">
            Email
          </label>
          <input
            id={`${id}-email`}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={field}
            autoComplete="email"
            maxLength={160}
            required
            disabled={submitting}
          />
        </div>
      </div>
      {error && (
        <p role="alert" className="mt-3 text-sm font-semibold text-white bg-urgency rounded-lg px-3 py-2">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={submitting}
        className="mt-4 w-full bg-gold hover:bg-gold-light disabled:opacity-60 text-white font-bold uppercase text-sm py-3 rounded-xl transition-colors inline-flex items-center justify-center gap-2"
      >
        {submitting && <Loader2 size={16} className="animate-spin" />}
        {submitting ? "Inscription…" : "Me prévenir de l'ouverture"}
      </button>
      <p className="mt-3 text-xs text-white/80 text-center">
        Gratuit et sans engagement.{" "}
        <Link href="/confidentialite" className="underline underline-offset-2">
          Vos données
        </Link>
      </p>
    </form>
  );
}
