"use client";

// Inspired by https://beui.dev/components/motion/number
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { twMerge } from "tailwind-merge";

export interface NumberTickerProps {
  value: number | bigint | null;
  formatter?: Intl.NumberFormat;
  placeholder?: string;
  announce?: boolean;
  className?: string;
}

const easeOut = [0.22, 1, 0.36, 1] as const;

export function NumberTicker({
  value,
  formatter,
  placeholder = "—",
  announce = false,
  className,
}: NumberTickerProps) {
  const reduceMotion = useReducedMotion();
  const available =
    typeof value === "bigint" || (value !== null && Number.isFinite(value));
  const display = available
    ? (formatter?.format(value) ?? String(value))
    : placeholder;

  return (
    <span
      className={twMerge(
        "inline-block min-w-0 max-w-full align-bottom tabular-nums",
        className,
      )}
    >
      <span
        aria-live={announce ? "polite" : undefined}
        aria-atomic={announce || undefined}
        className="sr-only"
      >
        {display}
      </span>
      <span
        aria-hidden="true"
        className="relative block overflow-hidden wrap-anywhere"
      >
        {reduceMotion ? (
          <span dir="auto">{display}</span>
        ) : (
          <AnimatePresence initial={false} mode="popLayout">
            <motion.span
              key={display}
              dir="auto"
              className="block"
              initial={{ y: "65%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{
                y: "-65%",
                opacity: 0,
                transition: { duration: 0.14, ease: easeOut },
              }}
              transition={{ duration: 0.22, ease: easeOut }}
            >
              {display}
            </motion.span>
          </AnimatePresence>
        )}
      </span>
    </span>
  );
}
