import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/Reveal";
import { ArrowRight } from "@/components/icons";
import { houseTypes, modelsForType } from "@/lib/catalog";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "The Homes — A · B · C · D · M",
  description:
    "Five lines of Make-in-India prefab home — Micro Mansions, Heritage Mansions, Studio Cottages, Micro Studios and Farm Mansions. Nineteen models, studio to 5 BHK.",
};

export default function HomesPage() {
  return (
    <>
      <PageHeader
        eyebrow="The Catalogue"
        title="Five types. Nineteen homes. One factory."
        intro="Every Micromansions home is built on kiln-dried pine, finished and furnished indoors, and shipped to your site. Start with the silhouette that fits your land — we tailor the layout, finishes and footprint from there."
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {houseTypes.map((t, i) => {
          const count = modelsForType(t.slug).length;
          const flip = i % 2 === 1;
          return (
            <Reveal key={t.slug}>
              <section
                className={cn(
                  "grid items-center gap-8 border-b border-ink/10 py-14 lg:grid-cols-2 lg:gap-14 lg:py-20",
                )}
              >
                <div
                  className={cn(
                    "relative aspect-[5/4] overflow-hidden rounded-2xl shadow-card",
                    flip && "lg:order-2",
                  )}
                >
                  <Image
                    src={t.hero}
                    alt={t.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <span className="absolute left-5 top-3 select-none font-display text-[7rem] leading-none text-cream-soft/85 drop-shadow-[0_3px_14px_rgba(0,0,0,0.45)]">
                    {t.letter}
                  </span>
                </div>

                <div className={cn(flip && "lg:order-1")}>
                  <p className="eyebrow text-orange">
                    Type {t.letter} · {count} models
                  </p>
                  <h2 className="mt-2.5 font-display text-[2.1rem] leading-tight sm:text-[2.7rem]">
                    {t.name}
                  </h2>
                  <p className="mt-1.5 font-display text-lg italic text-ember">
                    {t.tagline}
                  </p>
                  <p className="mt-4 leading-relaxed text-ink-soft">
                    {t.story}
                  </p>

                  <dl className="mt-6 grid grid-cols-3 gap-3">
                    {[
                      ["Bedrooms", t.bhkLabel],
                      ["Size range", t.sizeRange],
                      ["Build time", t.buildRange],
                    ].map(([k, v]) => (
                      <div
                        key={k}
                        className="rounded-xl bg-sand/55 px-3 py-2.5"
                      >
                        <dt className="text-[0.62rem] font-semibold uppercase tracking-wide text-ink-soft">
                          {k}
                        </dt>
                        <dd className="mt-0.5 text-sm font-medium text-ink">
                          {v}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {t.bestFor.map((b) => (
                      <span
                        key={b}
                        className="rounded-full border border-ink/15 px-3 py-1 text-xs font-medium text-ink-soft"
                      >
                        {b}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/homes/${t.slug}`}
                    className="group mt-7 inline-flex items-center gap-2 rounded-full bg-sunset px-6 py-3 text-sm font-semibold text-cream-soft transition-transform hover:-translate-y-0.5"
                  >
                    Explore {t.name}
                    <ArrowRight className="transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </section>
            </Reveal>
          );
        })}
      </div>

      <div className="h-16" />
      <CtaBand
        title="Not sure which type fits?"
        text="Send us your site, your climate and how you plan to use the space. We will recommend the right type and model — and price it."
      />
    </>
  );
}
