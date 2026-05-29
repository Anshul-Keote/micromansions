import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { TrustMarquee } from "@/components/TrustMarquee";
import { SectionHeading } from "@/components/SectionHeading";
import { TypeCard } from "@/components/TypeCard";
import { ModelCard } from "@/components/ModelCard";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/Reveal";
import { QuoteButton } from "@/components/QuoteButton";
import { ArrowRight, ArrowUpRight, Leaf } from "@/components/icons";
import { houseTypes, getModel, featuredModelIds } from "@/lib/catalog";
import { valueProps, useCases, processSteps, arbitrage } from "@/lib/content";

export default function HomePage() {
  const featured = featuredModelIds.map(getModel).filter(Boolean);

  return (
    <>
      <Hero />
      <TrustMarquee />

      {/* ---- value props ---- */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="Why Prefab, Why Us"
            title={
              <>
                A better home, on a{" "}
                <span className="text-sunset">faster, smarter</span> path.
              </>
            }
            intro="Site-building is slow, costly and weather-bound. We moved the build indoors — and the numbers changed."
          />
        </Reveal>
        <div className="mt-12 grid gap-x-9 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {valueProps.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.07}>
              <div
                className={
                  "flex h-full flex-col" +
                  (i > 0 ? " lg:border-l lg:border-ink/12 lg:pl-9" : "")
                }
              >
                <p className="font-display text-[3.1rem] leading-none text-ember">
                  {v.stat}
                </p>
                <h3 className="mt-4 font-display text-xl text-ink">
                  {v.title}
                </h3>
                <p className="mt-2 text-[0.92rem] leading-relaxed text-ink-soft">
                  {v.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---- the Make-in-India arbitrage ---- */}
      <section className="grain relative overflow-hidden bg-forest text-cream-soft">
        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:py-28">
          <Reveal>
            <SectionHeading
              eyebrow="The Make-in-India Advantage"
              tone="light"
              title={
                <>
                  The same home.
                  <br />A <span className="text-gold">far better</span> number.
                </>
              }
            />
            <ul className="mt-7 grid gap-4">
              {arbitrage.points.map((p) => (
                <li key={p} className="flex gap-3 text-cream/80">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                  <span className="leading-relaxed">{p}</span>
                </li>
              ))}
            </ul>
            <p className="mt-7 text-sm text-cream/55">
              Indicative figures. Final pricing depends on model, finishes and
              shipping destination.
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="rounded-2xl bg-forest-deep/70 p-7 ring-1 ring-cream/10 sm:p-9">
              <p className="eyebrow text-gold">Indicative cost per sq ft</p>
              <div className="mt-7 space-y-7">
                <div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-sm text-cream/75">
                      Buying &amp; building prefab abroad
                    </span>
                    <span className="font-display text-2xl text-cream-soft">
                      ${arbitrage.exportUSD}
                    </span>
                  </div>
                  <div className="mt-2 h-3 w-full rounded-full bg-cream/15">
                    <div className="h-full w-full rounded-full bg-cream/35" />
                  </div>
                </div>
                <div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-sm text-gold">
                      Micromansions, Make-in-India
                    </span>
                    <span className="font-display text-2xl text-gold">
                      ${arbitrage.manufactureUSD}
                    </span>
                  </div>
                  <div className="mt-2 h-3 w-full rounded-full bg-cream/15">
                    <div
                      className="h-full rounded-full bg-sunset"
                      style={{
                        width: `${
                          (arbitrage.manufactureUSD / arbitrage.exportUSD) * 100
                        }%`,
                      }}
                    />
                  </div>
                </div>
              </div>
              <div className="mt-8 border-t border-cream/10 pt-6">
                <p className="font-display text-[2.4rem] leading-none text-cream-soft">
                  ≈ 3× more home
                </p>
                <p className="mt-1.5 text-sm text-cream/65">
                  for the same budget — that is the opportunity we export.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---- house types ---- */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="The A · B · C · D · M Range"
            title="Five ways to build."
            intro="Every Micromansions home belongs to one of five types — from the iconic Micro Mansion to the multi-module Farm Mansion. Pick a silhouette; we tailor the rest."
          />
        </Reveal>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {houseTypes.map((t, i) => (
            <Reveal key={t.slug} delay={(i % 3) * 0.08}>
              <TypeCard type={t} />
            </Reveal>
          ))}
          <Reveal delay={0.16}>
            <Link
              href="/homes"
              className="flex h-full min-h-[280px] flex-col justify-between rounded-2xl bg-sunset p-7 text-cream-soft transition-transform hover:-translate-y-1.5"
            >
              <p className="font-display text-[2rem] leading-tight">
                See all 19 homes, studio to 5 BHK.
              </p>
              <span className="inline-flex items-center gap-2 text-sm font-semibold">
                Browse the full catalogue
                <ArrowRight className="text-base" />
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ---- featured models ---- */}
      <section className="bg-sand/40">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
          <Reveal>
            <SectionHeading
              eyebrow="Featured Homes"
              title="Ready-to-build favourites."
              intro="Indicative export prices, fully furnished. Your final quote depends on finishes, customisation and shipping destination."
            />
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {featured.map((m, i) => (
              <Reveal key={m!.id} delay={(i % 2) * 0.08}>
                <ModelCard model={m!} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---- use cases ---- */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="Where They Land"
            title="Built for the places people want to be."
            intro="Mountains, coastlines, forests, working farms — our footings tread lightly and our silhouettes earn their view."
          />
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {useCases.map((u, i) => (
            <Reveal key={u.title} delay={(i % 5) * 0.06}>
              <div className="group relative h-72 overflow-hidden rounded-2xl lg:h-80">
                <Image
                  src={u.img}
                  alt={u.title}
                  fill
                  sizes="(max-width: 1024px) 50vw, 20vw"
                  className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/15 to-transparent" />
                <div className="absolute inset-x-4 bottom-4">
                  <h3 className="font-display text-xl text-cream-soft">
                    {u.title}
                  </h3>
                  <p className="mt-1 text-[0.8rem] leading-snug text-cream/75">
                    {u.text}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---- micro farms ---- */}
      <section className="bg-cream-soft">
        <div className="mx-auto grid max-w-7xl items-stretch gap-0 lg:grid-cols-2">
          <Reveal className="order-2 lg:order-1">
            <div className="flex h-full flex-col justify-center px-5 py-16 sm:px-8 lg:py-24 lg:pr-14">
              <p className="eyebrow flex items-center gap-2 text-orange">
                <Leaf className="text-base" /> Micro Farms
              </p>
              <h2 className="mt-3 font-display text-[2rem] leading-[1.08] sm:text-[2.6rem]">
                A home is the start. <br />
                Grow the rest.
              </h2>
              <p className="mt-4 max-w-md leading-relaxed text-ink-soft">
                Turn the land around your home into a working micro farm. We
                bring the gardener, the seeds and saplings, and the seasonal
                plan — vegetables, herbs and orchard fruit, managed for you.
              </p>
              <p className="mt-3 font-display text-lg italic text-ember">
                Live greener. Eat fresher. Grow your legacy.
              </p>
              <Link
                href="/micro-farms"
                className="group mt-7 inline-flex w-fit items-center gap-2 rounded-full border border-ink/25 px-6 py-3 text-sm font-semibold transition-colors hover:border-ink/55"
              >
                Explore Micro Farms
                <ArrowRight className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
          <div className="relative order-1 min-h-[320px] lg:order-2">
            <Image
              src="/img/farm-farmer.jpg"
              alt="A managed micro farm beside a Micromansions home"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* ---- process preview ---- */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-5">
            <SectionHeading
              eyebrow="How It Works"
              title="From first call to keys."
            />
            <Link
              href="/process"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-ember"
            >
              See the full process
              <ArrowUpRight className="text-base transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {processSteps.map((s, i) => (
            <Reveal key={s.n} delay={(i % 5) * 0.06}>
              <div className="flex h-full flex-col rounded-2xl border border-ink/10 bg-cream-soft p-5">
                <span className="font-display text-3xl text-sand-deep">
                  {s.n}
                </span>
                <h3 className="mt-2 font-display text-lg text-ink">
                  {s.title}
                </h3>
                <p className="mt-1.5 text-[0.86rem] leading-relaxed text-ink-soft">
                  {s.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.1}>
          <div className="mt-8 flex justify-center">
            <QuoteButton className="px-7 py-3.5">
              Get my project moving
            </QuoteButton>
          </div>
        </Reveal>
      </section>

      <CtaBand />
    </>
  );
}
