import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { QuoteForm } from "@/components/QuoteForm";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";
import { Phone, Mail, WhatsApp, ArrowUpRight, Clock } from "@/components/icons";

export const metadata: Metadata = {
  title: "Get a Quote",
  description:
    "Request a quote for a Make-in-India prefab home. Tell us the site, the climate and the use — we reply with a model recommendation and an indicative price within one business day.",
};

const channels = [
  {
    icon: <Phone />,
    label: "Call us",
    value: site.contact.phoneDisplay,
    href: site.contact.phoneHref,
  },
  {
    icon: <WhatsApp />,
    label: "WhatsApp",
    value: "Message our team",
    href: site.contact.whatsapp,
  },
  {
    icon: <Mail />,
    label: "Email",
    value: site.contact.email,
    href: site.contact.emailHref,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get a Quote"
        title="Let's price your build."
        intro="One form, one business day. Tell us about your project and our team comes back with a model recommendation and an indicative price."
      />

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
          {/* form */}
          <Reveal>
            <div className="rounded-2xl border border-ink/10 bg-cream-soft p-6 shadow-card sm:p-8">
              <h2 className="font-display text-2xl text-ink">
                Tell us about your project
              </h2>
              <p className="mt-1.5 mb-6 text-sm text-ink-soft">
                The more you share, the sharper our recommendation.
              </p>
              <QuoteForm />
            </div>
          </Reveal>

          {/* channels */}
          <Reveal delay={0.1}>
            <div className="flex flex-col gap-4">
              <div className="rounded-2xl bg-forest p-6 text-cream-soft sm:p-7">
                <p className="eyebrow text-gold">Talk to us directly</p>
                <div className="mt-5 flex flex-col gap-4">
                  {channels.map((c) => (
                    <a
                      key={c.label}
                      href={c.href}
                      target={c.label === "WhatsApp" ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3.5"
                    >
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-cream/10 text-lg text-gold ring-1 ring-cream/15">
                        {c.icon}
                      </span>
                      <span>
                        <span className="block text-xs font-semibold uppercase tracking-wide text-cream/55">
                          {c.label}
                        </span>
                        <span className="block font-medium text-cream-soft transition-colors group-hover:text-gold">
                          {c.value}
                        </span>
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-ink/10 bg-cream-soft p-6 sm:p-7">
                <span className="flex items-center gap-2 text-ember">
                  <Clock className="text-lg" />
                  <span className="font-display text-lg text-ink">
                    One business day
                  </span>
                </span>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  Every qualified enquiry gets a personal reply within one
                  business day — a recommended model, an indicative price, and
                  the next step.
                </p>
                <p className="mt-4 text-sm text-ink-soft">
                  Factory &amp; works: {site.contact.factory}
                </p>
              </div>

              <a
                href={site.parent.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-2xl bg-sunset p-6 text-cream-soft sm:p-7"
              >
                <span className="font-display text-lg">
                  Estate-scale homes? Visit {site.parent.mark}
                </span>
                <ArrowUpRight className="shrink-0 text-xl transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
