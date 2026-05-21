"use client";

import { useQuote } from "@/components/QuoteProvider";
import { ArrowRight } from "@/components/icons";
import { cn } from "@/lib/cn";

type Variant = "solid" | "outline" | "ghost" | "light";

const styles: Record<Variant, string> = {
  solid: "bg-sunset text-cream-soft shadow-[0_12px_28px_-12px_rgba(197,66,31,0.7)]",
  outline: "border border-ink/25 text-ink hover:border-ink/55",
  ghost: "text-ink hover:text-ember",
  light: "bg-cream-soft text-ink hover:bg-white",
};

export function QuoteButton({
  children = "Get a Quote",
  interest,
  variant = "solid",
  className,
  arrow = true,
}: {
  children?: React.ReactNode;
  interest?: string;
  variant?: Variant;
  className?: string;
  arrow?: boolean;
}) {
  const { open } = useQuote();
  return (
    <button
      onClick={() => open(interest)}
      className={cn(
        "group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5",
        styles[variant],
        className,
      )}
    >
      {children}
      {arrow && (
        <ArrowRight className="text-base transition-transform group-hover:translate-x-1" />
      )}
    </button>
  );
}
