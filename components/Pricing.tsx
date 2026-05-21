import type { Model } from "@/lib/catalog";
import { exportUSD, formatUSD } from "@/lib/pricing";
import { cn } from "@/lib/cn";

/** Indicative export price for a model, in USD. */
export function Price({
  model,
  className,
  size = "md",
}: {
  model: Model;
  className?: string;
  size?: "md" | "lg";
}) {
  const display = size === "lg" ? "text-3xl" : "text-2xl";

  if (model.onRequest) {
    return (
      <span className={cn("font-display leading-none text-ink", display, className)}>
        Price on request
      </span>
    );
  }

  return (
    <span className={cn("inline-flex items-baseline gap-1.5", className)}>
      <span className="text-xs font-medium uppercase tracking-wide text-ink-soft">
        from
      </span>
      <span className={cn("font-display leading-none text-ink", display)}>
        {formatUSD(exportUSD(model.totalSqft))}
      </span>
    </span>
  );
}
