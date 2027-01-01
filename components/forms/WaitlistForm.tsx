"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Loader2 } from "lucide-react";
import ShareWithFriend from "@/components/ui/ShareWithFriend";
import { useLocale, usePath, useT, useUi } from "@/components/providers/LocaleProvider";
import { hasFullJourney } from "@/lib/i18n";
import { track } from "@/lib/track";
import { joinWaitlist } from "@/lib/waitlist-client";

/** Inscription courte à la liste d'attente, posée sur un fond sombre. */
export default function WaitlistForm({ source, year }: { source: string; year: string }) {
  const id = useId();
  const locale = useLocale();
  const t = useT();
  const path = usePath();
  const { form } = useUi();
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
    // Messages écrits en français et en anglais : générique dans les autres langues.
    setError(message && !hasFullJourney(locale) ? form.error : (t.loose(message ?? undefined) ?? null));
    if (!message) {
      setSubmitted(true);
      track("lead_captured", { source });
    }
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-5">
        <p role="status" className="flex items-center justify-center gap-2 text-white font-semibold font-inter">
          <CheckCircle2 className="text-gold flex-shrink-0" size={22} />
          {form.done(year)}
        </p>
        <ShareWithFriend year={year} onDark />
      </div>
    );
  }

  const field =
    "w-full px-3 py-3 rounded-lg bg-white text-text-primary text-base border border-transparent focus:outline-none focus:ring-2 focus:ring-gold";

  return (
    <form onSubmit={handleSubmit} className="max-w-xl mx-auto text-start font-inter">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor={`${id}-prenom`} className="block text-sm font-semibold text-white mb-1">
            {form.firstName}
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
            {form.email}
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
        data-main-action
        type="submit"
        disabled={submitting}
        className="mt-4 w-full bg-gold-light hover:bg-[#E0BA5F] disabled:opacity-60 text-primary-dark font-bold text-base py-3 rounded-xl transition-colors inline-flex items-center justify-center gap-2"
      >
        {submitting && <Loader2 size={16} className="animate-spin" />}
        {submitting ? form.sending : form.submit}
      </button>
      <p className="mt-3 text-xs text-white/80 text-center">
        {form.free}{" "}
        <Link href={path("/confidentialite")} className="underline underline-offset-2">
          {form.data}
        </Link>
      </p>
    </form>
  );
}
