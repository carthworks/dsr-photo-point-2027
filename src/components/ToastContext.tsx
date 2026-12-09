"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import { Check, Info, X, AlertCircle } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { EDITORIAL_EASE } from "@/lib/motion";

export type ToastType = "success" | "info" | "error";

export interface ToastItem {
  id: string;
  type: ToastType;
  message: string;
}

interface ToastContextValue {
  showToast: (message: string, type?: ToastType, durationMs?: number) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const ICON_STYLES: Record<ToastType, string> = {
  success: "bg-emerald-500/15 text-emerald-300 border-emerald-400/30",
  info: "bg-sky/15 text-cyan border-sky/35",
  error: "bg-rose-500/15 text-rose-300 border-rose-400/30",
};

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, type: ToastType = "success", durationMs = 3400) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { id, type, message }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, durationMs);
    },
    []
  );

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      {/* Non-blocking editorial toast viewport */}
      <div
        aria-live="polite"
        aria-atomic="false"
        className="pointer-events-none fixed inset-x-4 bottom-20 z-50 flex flex-col items-center gap-2 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:items-end"
      >
        <AnimatePresence mode="popLayout">
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              layout
              role="status"
              initial={{ opacity: 0, y: 14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
              className="surface-midnight pointer-events-auto flex max-w-sm items-center gap-3 rounded-xl border border-navy bg-midnight/95 px-4 py-3 text-pearl shadow-2xl backdrop-blur-md"
            >
              <span
                aria-hidden="true"
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${ICON_STYLES[toast.type]}`}
              >
                {toast.type === "success" && <Check className="h-3.5 w-3.5" />}
                {toast.type === "info" && <Info className="h-3.5 w-3.5" />}
                {toast.type === "error" && (
                  <AlertCircle className="h-3.5 w-3.5" />
                )}
              </span>
              <p className="pr-1 text-sm font-medium text-white">
                {toast.message}
              </p>
              <button
                type="button"
                onClick={() => dismiss(toast.id)}
                aria-label="Dismiss notification"
                className="ml-auto inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-pearl/65 transition-colors hover:bg-navy/60 hover:text-white"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

/**
 * Safe hook that falls back to a no-op if rendered standalone in unit tests.
 */
export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    return { showToast: () => {} };
  }
  return ctx;
}
