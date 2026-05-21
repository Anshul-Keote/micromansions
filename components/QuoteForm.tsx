"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import { ArrowRight, Check, WhatsApp } from "@/components/icons";

const BUYER_TYPES = [
  "Resort / hotel developer",
  "Homestay / Airbnb operator",
  "Cabin or cottage builder",
  "Personal residence",
  "Distributor / reseller",
  "Other",
];

const TIMELINES = [
  "Within 3 months",
  "3 – 6 months",
  "6 – 12 months",
  "Just exploring",
];

const fieldClass =
  "w-full rounded-lg border border-ink/15 bg-cream-soft px-3.5 py-2.5 " +
  "text-ink placeholder:text-ink-soft/60 transition-colors focus:border-orange " +
  "focus:bg-white";
const labelClass = "mb-1.5 block text-[0.78rem] font-semibold tracking-wide text-ink-soft";

export function QuoteForm({ interest }: { interest?: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">(
    "idle",
  );

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, interest: interest ?? data.interest }),
      });
      setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="flex flex-col items-center px-2 py-10 text-center">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-sunset text-2xl text-cream-soft">
          <Check />
        </span>
        <h3 className="mt-5 font-display text-2xl">Request received</h3>
        <p className="mt-2 max-w-sm text-ink-soft">
          Thank you. Our team replies to every qualified enquiry within one
          business day. For anything urgent, reach us directly:
        </p>
        <a
          href={site.contact.whatsapp}
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#1c3b2c] px-5 py-2.5 text-sm font-semibold text-cream-soft"
        >
          <WhatsApp /> Chat on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      {interest && (
        <p className="rounded-lg bg-gold/15 px-3.5 py-2.5 text-sm text-ink">
          Enquiry about <strong className="font-semibold">{interest}</strong>
        </p>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="q-name">
            Full name
          </label>
          <input id="q-name" name="name" required className={fieldClass} placeholder="Your name" />
        </div>
        <div>
          <label className={labelClass} htmlFor="q-email">
            Email
          </label>
          <input
            id="q-email"
            name="email"
            type="email"
            required
            className={fieldClass}
            placeholder="you@company.com"
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="q-country">
            Country / market
          </label>
          <input
            id="q-country"
            name="country"
            required
            className={fieldClass}
            placeholder="e.g. Australia"
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="q-units">
            Units needed
          </label>
          <input
            id="q-units"
            name="units"
            className={fieldClass}
            placeholder="e.g. 1, or 12 for a resort"
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="q-buyer">
            I am a
          </label>
          <select id="q-buyer" name="buyerType" required className={fieldClass} defaultValue="">
            <option value="" disabled>
              Select one
            </option>
            {BUYER_TYPES.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="q-timeline">
            Timeline
          </label>
          <select
            id="q-timeline"
            name="timeline"
            required
            className={fieldClass}
            defaultValue=""
          >
            <option value="" disabled>
              Select one
            </option>
            {TIMELINES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label className={labelClass} htmlFor="q-message">
          Anything else?
        </label>
        <textarea
          id="q-message"
          name="message"
          rows={3}
          className={fieldClass}
          placeholder="Site, climate, budget, the use you have in mind…"
        />
      </div>

      {status === "error" && (
        <p className="text-sm text-ember">
          Something went wrong. Please email{" "}
          <a href={site.contact.emailHref} className="underline">
            {site.contact.email}
          </a>{" "}
          or message us on WhatsApp.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="group mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-sunset px-7 py-3.5 font-semibold text-cream-soft transition-transform hover:-translate-y-0.5 disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Request my quote"}
        <ArrowRight className="transition-transform group-hover:translate-x-1" />
      </button>
      <p className="text-xs text-ink-soft">
        No obligation. We reply within one business day.
      </p>
    </form>
  );
}
