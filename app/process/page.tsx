import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/SectionHeading";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/Reveal";
import { Shield, Clock, Ruler, Check } from "@/components/icons";
import { processSteps } from "@/lib/content";

export const metadata: Metadata = {
  title: "How It Works — From First Call to Keys",
  description:
    "How a Micromansions home is built and delivered: discover, design, factory build, ship and install — 30 to 75 days in the factory, then keys.",
};

const logistics = [
  {
    icon: <Clock />,
    title: "Container-shipped worldwide",
    text: "Flat-packed or modular, sealed into containers and shipped to your nearest port — US, Canada, Australia and beyond.",
  },
  {
    icon: <Ruler />,
    title: "Documentation handled",
    text: "Export paperwork, packing lists and shipping documentation are prepared and managed for you.",
  },
  {
    icon: <Shield />,
    title: "25-year structural warranty",
    text: "Kiln-dried structural pine, weather-sealed cladding and shingle roofing — backed for a quarter-century.",
  },
  {
    icon: <Check />,
    title: "Low-disturbance footings",
    text: "Homes set on screw-pile or pad foundations, installed in a day or two with minimal impact on the land.",
  },
];

const faqs = [
  {
    q: "How long from order to keys?",
    a: "30 to 75 days of factory build depending on the model, plus shipping time and a few days of on-site install. You get a firm schedule with your quote.",
  },
  {
    q: "Do you ship to my country?",
    a: "We export to the US, Canada, Australia and beyond. We deliver to your nearest port; local transport and installation we plan together.",
  },
  {
    q: "Who installs it on site?",
    a: "Homes set on screw-pile or pad footings and connect to services within days. We provide drawings, support, and install supervision where needed.",
  },
  {
    q: "What about local building codes?",
    a: "Designs adapt to local code. Share your location and we factor compliance into the design and the quote up front.",
  },
  {
    q: "Is the home really furnished on arrival?",
    a: "Yes. Insulated, wired, plumbed and furnished at the factory. Plug-and-play means the home is ready to live in once connected.",
  },
];

export default function ProcessPage() {
  return (
    <>
      <PageHeader
        eyebrow="How It Works"
        title="From first call to keys, on a schedule you can trust."
        intro="A site-built home is a guess against the weather. A Micromansions home is a process — five clear steps, a fixed price, and a date."
        image="/img/aframe-frame-build.jpg"
      />

      {/* steps */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <Reveal>
          <SectionHeading eyebrow="The Five Steps" title="How a home gets made." />
        </Reveal>
        <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-1">
          {processSteps.map((s, i) => (
            <Reveal key={s.n} delay={(i % 5) * 0.05}>
              <div className="flex h-full flex-col gap-4 bg-cream-soft p-7 sm:flex-row sm:items-start sm:gap-8 sm:p-9">
                <span className="font-display text-[3.4rem] leading-none text-sand-deep">
                  {s.n}
                </span>
                <div className="sm:pt-2">
                  <h3 className="font-display text-2xl text-ink">{s.title}</h3>
                  <p className="mt-2 max-w-2xl leading-relaxed text-ink-soft">
                    {s.text}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* export logistics */}
      <section className="bg-sand/40">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <Reveal>
            <SectionHeading
              eyebrow="Built for Export"
              title="Made in India, delivered to your door."
              intro="Exporting a home sounds complex. We have made it routine — the logistics, the paperwork and the warranty are part of the package."
            />
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {logistics.map((l, i) => (
              <Reveal key={l.title} delay={(i % 4) * 0.07}>
                <div className="flex h-full flex-col rounded-2xl bg-cream-soft p-6">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-sunset text-lg text-cream-soft">
                    {l.icon}
                  </span>
                  <h3 className="mt-4 font-display text-lg text-ink">
                    {l.title}
                  </h3>
                  <p className="mt-1.5 text-[0.9rem] leading-relaxed text-ink-soft">
                    {l.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* timeline */}
      <section className="mx-auto max-w-5xl px-5 py-16 sm:px-8 lg:py-20">
        <Reveal>
          <SectionHeading
            eyebrow="Build Times"
            title="Thirty days for a pod. Seventy-five for a mansion."
            align="center"
          />
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-9 space-y-4">
            {[
              ["Micro Studios", 30, "30 days"],
              ["Studio Cottages", 50, "45 – 60 days"],
              ["Micro Mansions & Heritage Mansions", 70, "60 – 75 days"],
              ["Farm Mansions", 100, "75 – 110 days"],
            ].map(([label, pct, range]) => (
              <div key={label as string}>
                <div className="mb-1.5 flex items-baseline justify-between text-sm">
                  <span className="font-semibold text-ink">{label}</span>
                  <span className="text-ink-soft">{range}</span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-sand">
                  <div
                    className="h-full rounded-full bg-sunset"
                    style={{ width: `${pct as number}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* faq */}
      <section className="bg-cream-soft">
        <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 lg:py-24">
          <Reveal>
            <SectionHeading
              eyebrow="Export Buyer FAQ"
              title="The questions we hear most."
            />
          </Reveal>
          <div className="mt-9 divide-y divide-ink/10">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={(i % 5) * 0.05}>
                <div className="py-6">
                  <h3 className="font-display text-xl text-ink">{f.q}</h3>
                  <p className="mt-2 leading-relaxed text-ink-soft">{f.a}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
