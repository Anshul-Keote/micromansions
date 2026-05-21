import { cn } from "@/lib/cn";

/** Scroll-reveal wrapper. Pure CSS (animation-timeline: view()) — content is
    visible by default and enhances with motion where the browser supports it,
    so it never hides content from users, crawlers, or no-JS visitors.
    `delay` is accepted for call-site compatibility; the scroll timeline
    naturally staggers items, so it is intentionally not applied. */
export function Reveal({
  children,
  className,
  delay: _delay,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  void _delay;
  return <div className={cn("reveal-up", className)}>{children}</div>;
}
