"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Close, Ruler } from "@/components/icons";

export function FloorPlanViewer({
  plan,
  name,
}: {
  plan: string | null;
  name: string;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!plan) {
    return (
      <span className="inline-flex items-center gap-2 rounded-lg bg-sand/70 px-3 py-2 text-xs font-medium text-ink-soft">
        <Ruler className="text-sm text-orange" />
        Floor plan drawn to order
      </span>
    );
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="group inline-flex items-center gap-2 rounded-lg border border-ink/15 bg-cream-soft px-3 py-2 text-xs font-semibold text-ink transition-colors hover:border-orange"
      >
        <Ruler className="text-sm text-orange" />
        View floor plan
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[110] flex flex-col bg-charcoal/92 p-4 backdrop-blur-sm sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <div className="flex items-center justify-between text-cream-soft">
              <p className="font-display text-lg">{name} — Floor plan</p>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="grid h-10 w-10 place-items-center rounded-full bg-cream-soft/10 text-xl hover:bg-cream-soft/20"
              >
                <Close />
              </button>
            </div>
            <motion.div
              className="relative mt-4 flex-1 overflow-auto rounded-xl bg-cream-soft p-3"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={plan}
                alt={`${name} floor plan and elevations`}
                width={1800}
                height={1265}
                className="mx-auto h-auto w-full max-w-5xl"
              />
            </motion.div>
            <p className="mt-3 text-center text-xs text-cream/55">
              Dimensions are indicative. Every plan is customisable.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
