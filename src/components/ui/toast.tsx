"use client";

import { AnimatePresence, motion } from "motion/react";
import { useStore } from "@/components/store";
import { cn } from "@/lib/cn";
import { easeOut } from "@/lib/motion";

export function ToastHost() {
  const { toast, dismissToast, setCartOpen } = useStore();

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-20 z-[70] flex justify-center px-4 md:bottom-8">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1, transition: easeOut }}
            exit={{ opacity: 0, y: 10, transition: { duration: 0.18 } }}
            className={cn(
              "pointer-events-auto flex w-full max-w-md items-start gap-3 border border-[color:var(--line)] bg-raised px-4 py-3 shadow-[var(--shadow)]",
              toast.tone === "success" && "border-l-4 border-l-good",
              toast.tone === "warn" && "border-l-4 border-l-sale",
              toast.tone === "info" && "border-l-4 border-l-gold",
            )}
          >
            <div className="min-w-0 flex-1">
              <p className="m-0 font-semibold text-ink">{toast.title}</p>
              {toast.detail && <p className="m-0 mt-1 text-sm text-muted">{toast.detail}</p>}
            </div>
            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                className="text-sm font-semibold text-gold underline underline-offset-2"
                onClick={() => {
                  dismissToast();
                  setCartOpen(true);
                }}
              >
                View bag
              </button>
              <button
                type="button"
                className="text-sm text-muted"
                aria-label="Dismiss"
                onClick={dismissToast}
              >
                ✕
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
