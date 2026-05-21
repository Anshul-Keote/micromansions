import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/SectionHeading";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/Reveal";
import { Check, Leaf } from "@/components/icons";

export const metadata: Metadata = {
  title: "Micro Farms — Grow With Us",
  description:
    "Turn the land around your Micromansions home into a managed micro farm — a gardener, quality seeds and saplings, and a seasonal plan for vegetables, herbs and orchard fruit.",
};

const included = [
  {
    title: "A skilled gardener",
    text: "A dedicated gardener to plant, tend and maintain your green space through every season.",
  },
  {
    title: "Quality inputs, sourced",
    text: "Seeds, saplings, soil and organic inputs — all sourced, delivered and ready to grow.",
  },
  {
    title: "A seasonal plan",
    text: "Guidance on layout, seasonal planting and sustainability so the plot stays productive year-round.",
  },
];

const vegetables = [
  "Pumpkin",
  "Green Chilli",
  "Bitter Gourd",
  "Cucumber",
  "Tomato",
  "Round Gourd",
  "Ridge Gourd",
  "Cauliflower",
  "Corn",
  "Brinjal",
  "Coriander",
  "Mint",
];

const fruits = [
  "Sweet Lime",
  "Muskmelon",
  "Pomegranate",
  "Oranges & Mandarins",
  "Apples",
  "Plums",
  "Mulberries",
  "Limes",
];

export default function MicroFarmsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Grow With Us"
        title="Your land, turned into a living larder."
        intro="A Micromansions home rarely fills the plot it sits on. The Micro Farms programme turns the rest into a thriving, productive green space — for the table, for the rental guest, or simply for the pleasure of it."
        image="/img/farm-veg-basket.jpg"
      />

      {/* what's included */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="What We Bring"
            title="A farm, fully managed."
            intro="Whether for personal harvests or as a value-add for a second home or stay, your plot becomes a working green space — and you barely lift a finger."
          />
        </Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {included.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <div className="flex h-full flex-col rounded-2xl border border-ink/10 bg-cream-soft p-6">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-forest text-lg text-gold">
                  <Leaf />
                </span>
                <h3 className="mt-4 font-display text-xl text-ink">
                  {c.title}
                </h3>
                <p className="mt-2 text-[0.92rem] leading-relaxed text-ink-soft">
                  {c.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* what grows */}
      <section className="grain relative overflow-hidden bg-forest text-cream-soft">
        <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:py-24">
          <Reveal>
            <div>
              <SectionHeading
                eyebrow="What Grows"
                tone="light"
                title="From the first sowing, the possibilities are endless."
              />
              <div className="mt-7">
                <p className="eyebrow mb-3 text-gold">Vegetables & Herbs</p>
                <div className="flex flex-wrap gap-2">
                  {vegetables.map((v) => (
                    <span
                      key={v}
                      className="rounded-full bg-cream/10 px-3.5 py-1.5 text-sm text-cream/85 ring-1 ring-cream/10"
                    >
                      {v}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-7">
                <p className="eyebrow mb-3 text-gold">Orchard Fruit</p>
                <div className="flex flex-wrap gap-2">
                  {fruits.map((f) => (
                    <span
                      key={f}
                      className="rounded-full bg-cream/10 px-3.5 py-1.5 text-sm text-cream/85 ring-1 ring-cream/10"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </div>
              <p className="mt-8 font-display text-xl italic text-gold">
                Live greener. Eat fresher. Grow your legacy.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="grid grid-cols-2 gap-3">
              {[
                "/img/farm-herbs.jpg",
                "/img/farm-spices.jpg",
                "/img/farm-farmer.jpg",
                "/img/farm-veg-basket.jpg",
              ].map((img, i) => (
                <div
                  key={img}
                  className={`relative overflow-hidden rounded-xl ${
                    i === 0 ? "col-span-2 aspect-[16/9]" : "aspect-square"
                  }`}
                >
                  <Image
                    src={img}
                    alt="Micro farm produce"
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

      {/* the combination */}
      <section className="mx-auto max-w-3xl px-5 py-16 text-center sm:px-8 lg:py-24">
        <Reveal>
          <p className="eyebrow text-orange">Home + Farm</p>
          <h2 className="mt-3 font-display text-[2rem] leading-tight sm:text-[2.6rem]">
            A Micro Mansion on a Micro Farm.
          </h2>
          <p className="mt-4 leading-relaxed text-ink-soft">
            It is the whole idea behind the brand: a beautiful, fast-built home,
            and the land around it earning its keep. For a private retreat it
            means fresh food at the door. For a farm stay or homestay it means a
            genuine, sellable experience for every guest.
          </p>
          <ul className="mt-7 inline-grid gap-2.5 text-left">
            {[
              "Fresh produce, steps from the kitchen",
              "A real draw for farm-stay and homestay guests",
              "Land that looks after itself, professionally managed",
            ].map((p) => (
              <li key={p} className="flex items-center gap-2.5 text-ink">
                <Check className="text-base text-ember" />
                {p}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <CtaBand
        title="Add a Micro Farm to your build."
        text="Tell us the size of your plot and where it is. We will fold a managed Micro Farm into your home quote."
      />
    </>
  );
}
