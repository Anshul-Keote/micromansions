import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/SectionHeading";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/Reveal";
import { CrestSeal } from "@/components/CrestSeal";
import { Logo } from "@/components/Logo";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About — Epitome of Wealth, Since 2020",
  description:
    "Micromansions™ is the prefab-homes arm of Farm Mansions™ — Make-in-India wooden homes, built fast and shipped worldwide. Established 2020.",
};

const values = [
  {
    title: "Factory-controlled",
    text: "Every home is built indoors, to one exacting standard — free of weather, delays and site chaos.",
  },
  {
    title: "Honest pinewood",
    text: "Kiln-dried structural pine: warm, renewable, and backed by a 25-year structural warranty.",
  },
  {
    title: "Designed to travel",
    text: "Engineered to flat-pack, ship and assemble — anywhere there is a port and a plot of land.",
  },
  {
    title: "One price, up front",
    text: "You approve a fixed price and a delivery date before a single board is cut. No surprises.",
  },
];

const stats = [
  ["Since", site.since],
  ["House types", "5"],
  ["Models", "19"],
  ["Warranty", "25 yrs"],
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Micromansions™"
        title="The epitome of wealth is a home, raised well and raised fast."
        intro="Micromansions began in 2020 with one conviction: a beautiful, well-built home should not cost a year of your life and a fortune to raise."
        image="/img/landscape-valley.jpg"
      />

      {/* story */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <Reveal>
            <div>
              <SectionHeading
                eyebrow="Our Story"
                title="World-class homes, within reach."
              />
              <div className="mt-5 space-y-4 leading-relaxed text-ink-soft">
                <p>
                  A prefab home in the US, Canada or Australia is a wonderful
                  thing — and an expensive one. We saw a gap between the homes
                  people wanted and the price the local market asked.
                </p>
                <p>
                  So we closed it. Micromansions builds those same homes — A-
                  frames, cottages, glamping pods and mansions — on kiln-dried
                  pine in our Indian factory, then ships them, fully furnished,
                  to your land. Make-in-India craftsmanship, exported as value.
                </p>
                <p>
                  The result is a home raised in weeks, not years; quoted at a
                  fixed price, not a moving one; and delivered ready to live in.
                  That, to us, is the real epitome of wealth.
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-card">
              <Image
                src="/img/aframe-forest-closeup.jpg"
                alt="A Micromansions home in the forest"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* stats */}
      <section className="bg-forest text-cream-soft">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px lg:grid-cols-4">
          {stats.map(([k, v]) => (
            <div key={k} className="px-5 py-10 text-center sm:px-8">
              <p className="font-display text-[3rem] leading-none text-gold">
                {v}
              </p>
              <p className="mt-2 text-sm text-cream/70">{k}</p>
            </div>
          ))}
        </div>
      </section>

      {/* values */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="How We Build"
            title="Four things we will not compromise."
          />
        </Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={(i % 2) * 0.08}>
              <div className="flex h-full gap-4 rounded-2xl border border-ink/10 bg-cream-soft p-6">
                <span className="font-display text-3xl text-sand-deep">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="font-display text-xl text-ink">{v.title}</h3>
                  <p className="mt-1.5 text-[0.92rem] leading-relaxed text-ink-soft">
                    {v.text}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* family + trademark */}
      <section className="bg-cream-soft">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1fr_auto] lg:gap-16 lg:py-20">
          <Reveal>
            <div>
              <p className="eyebrow text-orange">The Family</p>
              <h2 className="mt-3 font-display text-[1.9rem] leading-tight sm:text-[2.4rem]">
                A {site.parent.mark} company.
              </h2>
              <p className="mt-4 max-w-xl leading-relaxed text-ink-soft">
                Micromansions is the prefab-homes arm of {site.parent.mark}.
                Where Farm Mansions curates estate-scale homes and signature
                stays, Micromansions makes the fast-built, shippable homes that
                start the story — studios through five-bedroom mansions.
              </p>
              <p className="mt-5 text-sm leading-relaxed text-ink-soft">
                <strong className="font-semibold text-ink">
                  MICROMANSIONS™
                </strong>{" "}
                ({site.trademark.wordmark}) is a trademark — Application No.{" "}
                {site.trademark.applicationNo}, {site.trademark.class},
                proprietor {site.trademark.proprietor}, filed{" "}
                {site.trademark.filed}.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="flex w-full max-w-sm flex-col items-center gap-6 rounded-2xl border border-ink/12 bg-cream p-8 shadow-card lg:w-[22rem]">
              <Logo />
              <div className="rule w-14" />
              <CrestSeal size={138} />
              <p className="text-center text-xs leading-relaxed text-ink-soft">
                Registered wordmark &middot; Established {site.since}
                <br />© {new Date().getFullYear()} Micromansions™
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
