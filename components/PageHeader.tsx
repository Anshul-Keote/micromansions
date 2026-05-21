import Image from "next/image";
import { cn } from "@/lib/cn";

/** Compact page hero used at the top of inner pages. */
export function PageHeader({
  eyebrow,
  title,
  intro,
  image,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: string;
  /** optional background image -> dark treatment */
  image?: string;
}) {
  const dark = Boolean(image);
  return (
    <section
      className={cn(
        "grain relative overflow-hidden",
        dark ? "bg-forest-deep text-cream-soft" : "bg-cream",
      )}
    >
      {image && (
        <>
          <Image
            src={image}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/70 to-forest-deep/30" />
        </>
      )}
      {!image && (
        <div
          aria-hidden
          className="pointer-events-none absolute -right-32 -top-40 h-[34rem] w-[34rem] rounded-full opacity-50 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(242,173,60,0.45), transparent 70%)",
          }}
        />
      )}
      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <p
          className={cn(
            "eyebrow flex items-center gap-2.5",
            dark ? "text-gold" : "text-orange",
          )}
        >
          <span className="h-px w-8 bg-current opacity-60" />
          {eyebrow}
        </p>
        <h1 className="mt-4 max-w-3xl font-display text-[2.6rem] leading-[1.04] sm:text-[3.6rem]">
          {title}
        </h1>
        {intro && (
          <p
            className={cn(
              "mt-5 max-w-2xl text-[1.08rem] leading-relaxed",
              dark ? "text-cream/75" : "text-ink-soft",
            )}
          >
            {intro}
          </p>
        )}
      </div>
    </section>
  );
}
