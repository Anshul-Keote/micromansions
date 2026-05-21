import Image from "next/image";
import type { Model } from "@/lib/catalog";
import { Price } from "@/components/Pricing";
import { QuoteButton } from "@/components/QuoteButton";
import { FloorPlanViewer } from "@/components/FloorPlanViewer";
import { Check, Clock } from "@/components/icons";

export function ModelCard({ model }: { model: Model }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl bg-cream-soft shadow-card">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={model.renders[0]}
          alt={model.name}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
        <div className="absolute left-3.5 top-3.5 flex gap-2">
          <span className="rounded-full bg-charcoal/80 px-3 py-1 text-[0.66rem] font-semibold uppercase tracking-wide text-cream-soft backdrop-blur">
            {model.bhk}
          </span>
          {model.isConcept && (
            <span className="rounded-full bg-gold px-3 py-1 text-[0.66rem] font-semibold uppercase tracking-wide text-charcoal">
              Concept
            </span>
          )}
        </div>
        <span className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full bg-cream-soft/95 px-3 py-1 text-[0.72rem] font-semibold text-ink">
          <Clock className="text-sm text-orange" />
          {model.buildDays} days
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-[1.5rem] leading-tight text-ink">
          {model.name}
        </h3>
        <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">
          {model.blurb}
        </p>

        <dl className="mt-4 grid grid-cols-3 gap-2 rounded-xl bg-sand/55 p-3 text-center">
          {[
            {
              k: "Total area",
              v: `${model.totalSqft.toLocaleString()} sq ft`,
            },
            { k: "Bedrooms", v: model.bhk },
            { k: "Footprint", v: model.footprint },
          ].map((s) => (
            <div key={s.k}>
              <dt className="text-[0.62rem] font-semibold uppercase tracking-wide text-ink-soft">
                {s.k}
              </dt>
              <dd className="mt-0.5 text-[0.82rem] font-medium leading-tight text-ink">
                {s.v}
              </dd>
            </div>
          ))}
        </dl>

        <ul className="mt-4 grid gap-1.5">
          {model.highlights.slice(0, 3).map((h) => (
            <li
              key={h}
              className="flex items-start gap-2 text-[0.88rem] text-ink-soft"
            >
              <Check className="mt-0.5 shrink-0 text-sm text-ember" />
              {h}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-ink/10 pt-4">
          <Price model={model} />
          <FloorPlanViewer plan={model.plan} name={model.name} />
        </div>
        <QuoteButton
          interest={model.name}
          className="mt-3 w-full justify-center"
        >
          Enquire about this model
        </QuoteButton>
      </div>
    </article>
  );
}
