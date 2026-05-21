import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/SectionHeading";
import { ModelCard } from "@/components/ModelCard";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/Reveal";
import { ArrowUpRight } from "@/components/icons";
import { site } from "@/lib/site";
import { houseTypes, getType, modelsForType } from "@/lib/catalog";

export function generateStaticParams() {
  return houseTypes.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const t = getType((await params).slug);
  if (!t) return {};
  return {
    title: `${t.name} — ${t.style}`,
    description: `${t.tagline} ${t.sizeRange}, ${t.bhkLabel}, built in ${t.buildRange}.`,
  };
}

export default async function TypePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const type = getType(slug);
  if (!type) notFound();

  const models = modelsForType(type.slug);
  const isMansion = type.slug === "signature-mansion";

  return (
    <>
      <PageHeader
        eyebrow={`Type ${type.letter} · ${type.style}`}
        title={type.name}
        intro={type.tagline}
        image={type.hero}
      />

      {/* quick stats */}
      <section className="border-b border-ink/10 bg-cream-soft">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px overflow-hidden sm:grid-cols-4">
          {[
            ["Bedrooms", type.bhkLabel],
            ["Size range", type.sizeRange],
            ["Build time", type.buildRange],
            ["Models", `${models.length} in this type`],
          ].map(([k, v]) => (
            <div key={k} className="px-5 py-6 sm:px-8">
              <p className="text-[0.66rem] font-semibold uppercase tracking-wide text-orange">
                {k}
              </p>
              <p className="mt-1 font-display text-xl text-ink">{v}</p>
            </div>
          ))}
        </div>
      </section>

      {/* story + gallery */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
          <Reveal>
            <div>
              <SectionHeading
                eyebrow="The Idea"
                title={`Why people choose the ${type.name.replace("The ", "")}.`}
              />
              <p className="mt-4 leading-relaxed text-ink-soft">
                {type.story}
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {type.bestFor.map((b) => (
                  <li
                    key={b}
                    className="rounded-full bg-sand/70 px-3.5 py-1.5 text-sm font-medium text-ink"
                  >
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="grid grid-cols-2 gap-3">
              {type.gallery.slice(0, 4).map((img, i) => (
                <div
                  key={img}
                  className={`relative overflow-hidden rounded-xl ${
                    i === 0 ? "col-span-2 aspect-[16/9]" : "aspect-square"
                  }`}
                >
                  <Image
                    src={img}
                    alt={`${type.name} — view ${i + 1}`}
                    fill
                    sizes="(max-width: 1024px) 50vw, 30vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* models */}
      <section className="bg-sand/40">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
          <Reveal>
            <SectionHeading
              eyebrow="The Models"
              title={`${models.length} ${type.name.replace("The ", "")} models.`}
              intro="Every model ships fully furnished. Prices shown are indicative export prices — your final quote depends on finishes, customisation and shipping destination."
            />
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {models.map((m, i) => (
              <Reveal key={m.id} delay={(i % 2) * 0.08}>
                <ModelCard model={m} />
              </Reveal>
            ))}
          </div>

          {isMansion && (
            <Reveal>
              <a
                href={site.parent.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-8 flex flex-col items-start justify-between gap-3 rounded-2xl bg-forest p-7 text-cream-soft sm:flex-row sm:items-center"
              >
                <div>
                  <p className="eyebrow text-gold">Larger still?</p>
                  <p className="mt-1.5 font-display text-xl sm:text-2xl">
                    Estate-scale homes are built with {site.parent.mark}.
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-cream/30 px-5 py-2.5 text-sm font-semibold transition-colors group-hover:border-gold group-hover:text-gold">
                  Visit Farm Mansions
                  <ArrowUpRight className="text-base" />
                </span>
              </a>
            </Reveal>
          )}
        </div>
      </section>

      {/* other types */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <p className="eyebrow text-orange">Keep exploring</p>
        <div className="mt-4 flex flex-wrap gap-3">
          {houseTypes
            .filter((t) => t.slug !== type.slug)
            .map((t) => (
              <Link
                key={t.slug}
                href={`/homes/${t.slug}`}
                className="rounded-full border border-ink/20 px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink/55"
              >
                {t.name}
              </Link>
            ))}
        </div>
      </section>

      <CtaBand
        title={`Price a ${type.name.replace("The ", "")} build.`}
        text="Send us the site and the use you have in mind. We come back with the right model and an indicative quote within a business day."
      />
    </>
  );
}
