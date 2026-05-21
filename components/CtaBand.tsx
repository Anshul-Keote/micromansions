import { site } from "@/lib/site";
import { QuoteButton } from "@/components/QuoteButton";
import { WhatsApp } from "@/components/icons";

export function CtaBand({
  title = "Ready to price your build?",
  text = "Tell us the site, the climate and the use. We come back with a model recommendation and an indicative quote within one business day.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-forest text-cream-soft">
      <div className="grain absolute inset-0" />
      <div className="relative mx-auto max-w-4xl px-5 py-20 text-center sm:px-8 sm:py-24">
        <p className="eyebrow mb-4 text-gold">Start your project</p>
        <h2 className="font-display text-[2.1rem] leading-[1.08] sm:text-[3rem]">
          {title}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-cream/75">{text}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <QuoteButton variant="solid" className="px-7 py-3.5">
            Request a Quote
          </QuoteButton>
          <a
            href={site.contact.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-cream/30 px-7 py-3.5 text-sm font-semibold text-cream-soft transition-colors hover:border-cream/70"
          >
            <WhatsApp className="text-base" />
            WhatsApp us
          </a>
        </div>
      </div>
    </section>
  );
}
