"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { AnimatePresence, motion } from "motion/react";
import { QuoteForm } from "@/components/QuoteForm";
import { Close } from "@/components/icons";

interface QuoteCtx {
  open: (interest?: string) => void;
}

const Ctx = createContext<QuoteCtx>({ open: () => {} });

export function useQuote() {
  return useContext(Ctx);
}

export function QuoteProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const [interest, setInterest] = useState<string | undefined>();

  const open = useCallback((i?: string) => {
    setInterest(i);
    setOpen(true);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  return (
    <Ctx.Provider value={{ open }}>
      {children}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-charcoal/55 p-4 backdrop-blur-sm sm:items-center sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              className="relative my-auto w-full max-w-xl rounded-2xl bg-cream-soft p-6 shadow-[0_40px_90px_-30px_rgba(20,20,15,0.7)] sm:p-8"
              initial={{ opacity: 0, y: 26, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-sand text-lg text-ink transition-colors hover:bg-sand-deep"
              >
                <Close />
              </button>
              <p className="eyebrow text-orange">Request a Quote</p>
              <h2 className="mt-2 font-display text-[1.7rem] leading-tight">
                Let&rsquo;s price your build.
              </h2>
              <p className="mt-1.5 mb-5 text-sm text-ink-soft">
                Tell us about the project. We&rsquo;ll come back with a model
                recommendation and an indicative price.
              </p>
              <QuoteForm interest={interest} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Ctx.Provider>
  );
}
