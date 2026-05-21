import Link from "next/link";
import { InfinityMark } from "@/components/InfinityMark";
import { cn } from "@/lib/cn";

/** The Micromansions™ lockup — vector infinity mark + wordmark + tagline.
    The mark is an inline SVG, so it scales crisply and can never clip; the
    ™ is an inline-block that does not affect the line box. */
export function Logo({
  tone = "dark",
  className,
}: {
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <Link
      href="/"
      aria-label="Micromansions — home"
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      <InfinityMark className="h-[2.15rem] w-auto shrink-0 transition-transform duration-500 group-hover:scale-[1.06]" />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[1.4rem] leading-[1.08] tracking-[-0.012em]",
            tone === "light" ? "text-cream-soft" : "text-ink",
          )}
        >
          Micromansions
          <span className="ml-[0.1em] inline-block -translate-y-[0.58em] font-sans text-[0.36em] font-semibold tracking-normal">
            ™
          </span>
        </span>
        <span
          className={cn(
            "-mt-[0.05rem] text-[0.55rem] font-semibold uppercase tracking-[0.28em]",
            tone === "light" ? "text-gold" : "text-orange",
          )}
        >
          Infinite Possibilities
        </span>
      </span>
    </Link>
  );
}
