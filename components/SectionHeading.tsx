import { cn } from "@/lib/cn";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "dark",
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "eyebrow mb-3 flex items-center gap-2.5",
            align === "center" && "justify-center",
            tone === "light" ? "text-gold" : "text-orange",
          )}
        >
          <span className="h-px w-7 bg-current opacity-60" />
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "font-display text-[2rem] leading-[1.06] sm:text-[2.6rem]",
          tone === "light" ? "text-cream-soft" : "text-ink",
        )}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={cn(
            "mt-4 text-[1.05rem] leading-relaxed",
            tone === "light" ? "text-cream/75" : "text-ink-soft",
          )}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
