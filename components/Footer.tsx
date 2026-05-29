import Link from "next/link";
import { site } from "@/lib/site";
import { houseTypes } from "@/lib/catalog";
import { Logo } from "@/components/Logo";
import { CrestSeal } from "@/components/CrestSeal";
import { ArrowUpRight, Mail, Phone, WhatsApp } from "@/components/icons";

const company = [
  { label: "All Homes", href: "/homes" },
  { label: "Micro Farms", href: "/micro-farms" },
  { label: "How It Works", href: "/process" },
  { label: "About Us", href: "/about" },
  { label: "Get a Quote", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="bg-forest-deep text-cream/85">
      {/* parent-brand cross-link */}
      <a
        href={site.parent.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group block border-b border-cream/10 bg-forest"
      >
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-2 px-5 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="font-display text-xl text-cream sm:text-2xl">
            Building something larger?{" "}
            <span className="text-gold">Explore {site.parent.mark}</span>
          </p>
          <span className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-cream/80 transition-colors group-hover:text-gold">
            Visit farmmansions.in
            <ArrowUpRight className="text-base transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </a>

      {/* main */}
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr]">
        <div>
          <Logo tone="light" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/70">
            Make-in-India prefab homes — A-frames, cottages, pods and mansions,
            factory-built and delivered worldwide.
          </p>
          <div className="mt-7">
            <CrestSeal size={104} />
          </div>
        </div>

        <nav className="flex flex-col gap-3">
          <p className="eyebrow mb-1 text-gold">Homes</p>
          {houseTypes.map((t) => (
            <Link
              key={t.slug}
              href={`/homes/${t.slug}`}
              className="text-sm text-cream/75 transition-colors hover:text-cream"
            >
              {t.name}
            </Link>
          ))}
        </nav>

        <nav className="flex flex-col gap-3">
          <p className="eyebrow mb-1 text-gold">Company</p>
          {company.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className="text-sm text-cream/75 transition-colors hover:text-cream"
            >
              {c.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-col gap-3">
          <p className="eyebrow mb-1 text-gold">Get in touch</p>
          <a
            href={site.contact.phoneHref}
            className="flex items-center gap-2.5 text-sm text-cream/75 transition-colors hover:text-cream"
          >
            <Phone className="text-base text-gold" />
            {site.contact.phoneDisplay}
          </a>
          <a
            href={site.contact.emailHref}
            className="flex items-center gap-2.5 text-sm text-cream/75 transition-colors hover:text-cream"
          >
            <Mail className="text-base text-gold" />
            {site.contact.email}
          </a>
          <a
            href={site.contact.whatsapp}
            className="flex items-center gap-2.5 text-sm text-cream/75 transition-colors hover:text-cream"
          >
            <WhatsApp className="text-base text-gold" />
            WhatsApp us
          </a>
          <p className="mt-1 text-sm text-cream/55">{site.contact.factory}</p>
        </div>
      </div>

      {/* trademark + legal */}
      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-7 text-xs leading-relaxed text-cream/50 sm:px-8 lg:flex-row lg:items-start lg:justify-between">
          <p className="max-w-2xl">
            <span className="font-semibold text-cream/70">
              MICROMANSIONS™
            </span>{" "}
            ({site.trademark.wordmark}) — Trademark Application No.{" "}
            {site.trademark.applicationNo}, {site.trademark.class}. Proprietor:{" "}
            {site.trademark.proprietor}. Filed {site.trademark.filed}.{" "}
            {site.parent.mark} and the Farm Mansions crest are trademarks of
            their proprietor.
          </p>
          <p className="shrink-0">
            © {new Date().getFullYear()} Micromansions™ · Est. {site.since} ·
            A {site.parent.mark} company.
          </p>
        </div>
      </div>
    </footer>
  );
}
