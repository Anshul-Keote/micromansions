"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";
import { Logo } from "@/components/Logo";
import { QuoteButton } from "@/components/QuoteButton";
import { Close, WhatsApp } from "@/components/icons";
import { cn } from "@/lib/cn";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-cream/95 shadow-[0_8px_30px_-22px_rgba(34,31,25,0.6)] backdrop-blur"
          : "bg-cream/70 backdrop-blur-sm",
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-3.5 sm:px-8">
        <Logo />

        <nav className="hidden items-center gap-8 lg:flex">
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "link-grow text-sm font-medium tracking-wide",
                pathname.startsWith(item.href) ? "text-ember" : "text-ink",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={site.contact.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 text-sm font-medium text-ink-soft transition-colors hover:text-ink xl:flex"
          >
            <WhatsApp className="text-base text-[#1f8a4c]" />
            WhatsApp us
          </a>
          <div className="hidden sm:block">
            <QuoteButton className="px-5 py-2.5">Get a Quote</QuoteButton>
          </div>
          <button
            onClick={() => setMenu((m) => !m)}
            aria-label="Menu"
            aria-expanded={menu}
            className="grid h-10 w-10 place-items-center rounded-full bg-sand text-ink lg:hidden"
          >
            {menu ? (
              <Close className="text-lg" />
            ) : (
              <span className="flex flex-col gap-[5px]">
                <span className="block h-[2px] w-5 bg-ink" />
                <span className="block h-[2px] w-5 bg-ink" />
                <span className="block h-[2px] w-3.5 bg-ink" />
              </span>
            )}
          </button>
        </div>
      </div>

      {menu && (
        <div className="border-t border-ink/10 bg-cream lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col px-5 py-3 sm:px-8">
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenu(false)}
                className="border-b border-ink/8 py-3 font-display text-xl"
              >
                {item.label}
              </Link>
            ))}
            <div className="flex flex-col gap-3 py-4">
              <QuoteButton className="w-full justify-center">
                Get a Quote
              </QuoteButton>
              <a
                href={site.contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenu(false)}
                className="flex items-center justify-center gap-2 text-sm font-medium text-ink-soft"
              >
                <WhatsApp className="text-base text-[#1f8a4c]" />
                WhatsApp us
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
