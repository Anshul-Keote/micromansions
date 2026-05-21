import Image from "next/image";
import Link from "next/link";
import type { HouseType } from "@/lib/catalog";
import { ArrowRight } from "@/components/icons";

export function TypeCard({ type }: { type: HouseType }) {
  return (
    <Link
      href={`/homes/${type.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-cream-soft shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={type.hero}
          alt={type.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/65 via-charcoal/5 to-transparent" />
        <span className="absolute right-4 top-3 select-none font-display text-[5.5rem] leading-none text-cream-soft/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.4)]">
          {type.letter}
        </span>
        <div className="absolute inset-x-4 bottom-3.5 flex items-end justify-between gap-3">
          <h3 className="font-display text-2xl text-cream-soft">{type.name}</h3>
          <span className="rounded-full bg-cream-soft/95 px-2.5 py-1 text-[0.66rem] font-semibold uppercase tracking-wide text-ink">
            {type.bhkLabel}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-[0.95rem] leading-relaxed text-ink-soft">
          {type.tagline}
        </p>
        <div className="mt-4 flex items-center justify-between border-t border-ink/10 pt-3.5">
          <span className="text-sm font-medium text-ink">
            {type.sizeRange}
          </span>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-ember">
            Explore
            <ArrowRight className="text-base transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </Link>
  );
}
