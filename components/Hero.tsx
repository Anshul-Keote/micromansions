import Image from "next/image";
import Link from "next/link";
import { QuoteButton } from "@/components/QuoteButton";
import { CrestSeal } from "@/components/CrestSeal";
import { ArrowRight } from "@/components/icons";

const trust = [
  "30–75 day builds",
  "25-year warranty",
  "Furnished on delivery",
];

export function Hero() {
  return (
    <section className="grain relative overflow-hidden">
      {/* warm light bloom */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 h-[40rem] w-[40rem] rounded-full opacity-60 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(242,173,60,0.5), rgba(238,106,44,0.16) 55%, transparent 72%)",
        }}
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-12 sm:px-8 lg:grid-cols-[1.04fr_0.96fr] lg:gap-10 lg:pb-24 lg:pt-16">
        {/* copy */}
        <div>
          <p
            className="reveal eyebrow flex items-center gap-2.5 text-orange"
            style={{ animationDelay: "0.05s" }}
          >
            <span className="h-px w-8 bg-orange/70" />
            Make-in-India Prefab Homes · Shipped Worldwide
          </p>

          <h1
            className="reveal mt-5 font-display text-[2.7rem] leading-[1.02] tracking-tight sm:text-[3.7rem] lg:text-[4.15rem]"
            style={{ animationDelay: "0.13s" }}
          >
            Prefab homes,
            <br />
            built in 45 days,
            <br />
            <span className="text-sunset">delivered anywhere.</span>
          </h1>

          <p
            className="reveal mt-6 max-w-xl text-[1.08rem] leading-relaxed text-ink-soft"
            style={{ animationDelay: "0.22s" }}
          >
            Micromansions builds plug-and-play wooden A-frames, cottages,
            glamping pods and mansions in our Indian factory — then ships them,
            fully furnished, to your land in the US, Canada, Australia and
            beyond.
          </p>

          <div
            className="reveal mt-8 flex flex-wrap items-center gap-3"
            style={{ animationDelay: "0.31s" }}
          >
            <QuoteButton variant="solid" className="px-7 py-3.5 text-base">
              Get a Quote
            </QuoteButton>
            <Link
              href="/homes"
              className="group inline-flex items-center gap-2 rounded-full border border-ink/25 px-7 py-3.5 text-base font-semibold text-ink transition-colors hover:border-ink/55"
            >
              Explore the Homes
              <ArrowRight className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <ul
            className="reveal mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-ink"
            style={{ animationDelay: "0.4s" }}
          >
            {trust.map((t, i) => (
              <li key={t} className="flex items-center gap-5">
                {i > 0 && <span className="h-3.5 w-px bg-ink/25" />}
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-orange" />
                  {t}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* image */}
        <div
          className="reveal relative"
          style={{ animationDelay: "0.2s" }}
        >
          <div className="relative aspect-[4/4.5] overflow-hidden rounded-[1.6rem] shadow-lift">
            <Image
              src="/img/hero-mansion.jpg"
              alt="A Micromansions home glowing at golden hour"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/35 via-transparent to-transparent" />
          </div>

          {/* crest seal */}
          <div className="absolute -left-5 -top-5 hidden rounded-full bg-cream-soft/95 p-2 shadow-card sm:block">
            <CrestSeal size={92} />
          </div>

          {/* single stat ribbon */}
          <div className="absolute -bottom-6 left-5 right-5 rounded-xl bg-cream-soft px-2 py-3.5 shadow-lift sm:left-8 sm:right-8">
            <dl className="flex items-stretch justify-between text-center">
              {[
                ["19", "homes, studio to 5 BHK"],
                ["30–110", "day factory builds"],
                ["25 yr", "structural warranty"],
              ].map(([v, k], i) => (
                <div
                  key={k}
                  className={
                    "flex flex-1 flex-col px-2 " +
                    (i > 0 ? "border-l border-ink/12" : "")
                  }
                >
                  <dt className="font-display text-xl leading-none text-ink sm:text-2xl">
                    {v}
                  </dt>
                  <dd className="mt-1 text-[0.66rem] font-medium leading-tight text-ink-soft">
                    {k}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
