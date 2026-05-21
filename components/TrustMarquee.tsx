import { trustMarquee } from "@/lib/content";

export function TrustMarquee() {
  const row = [...trustMarquee, ...trustMarquee];
  return (
    <div className="drift-wrap overflow-hidden border-y border-cream/10 bg-forest-deep py-4">
      <div className="drift flex w-max items-center gap-10 pr-10">
        {row.map((t, i) => (
          <span key={i} className="flex shrink-0 items-center gap-10">
            <span className="font-display text-lg italic text-cream/80">
              {t}
            </span>
            <span className="text-gold">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
