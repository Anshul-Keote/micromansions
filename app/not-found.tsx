import Link from "next/link";
import { ArrowRight } from "@/components/icons";

export default function NotFound() {
  return (
    <section className="grain relative flex min-h-[68vh] items-center overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 -top-32 h-[32rem] w-[32rem] rounded-full opacity-50 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(242,173,60,0.45), transparent 70%)",
        }}
      />
      <div className="relative mx-auto max-w-xl px-5 text-center sm:px-8">
        <p className="font-display text-[6rem] leading-none text-sunset">404</p>
        <h1 className="mt-2 font-display text-3xl text-ink">
          This plot is empty.
        </h1>
        <p className="mt-3 text-ink-soft">
          The page you were after has moved or never existed. Let&rsquo;s get
          you back to the homes.
        </p>
        <Link
          href="/"
          className="group mt-7 inline-flex items-center gap-2 rounded-full bg-sunset px-7 py-3.5 text-sm font-semibold text-cream-soft transition-transform hover:-translate-y-0.5"
        >
          Back to Micromansions
          <ArrowRight className="transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
}
