"use client";

// Inspired by https://beui.dev/components/motion/adaptive-stepper
import { Minus, Plus } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { twMerge } from "tailwind-merge";

export interface AdaptiveStepperProps {
  label: string;
  value: number;
  min?: number;
  max?: number;
  onValueChange: (value: number) => void;
  className?: string;
}

const buttonStyle =
  "grid size-11 shrink-0 cursor-pointer place-items-center rounded-lg hover:bg-fill focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-35";

export function AdaptiveStepper({
  label,
  value,
  min = 0,
  max = Number.MAX_SAFE_INTEGER,
  onValueChange,
  className,
}: AdaptiveStepperProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div
      role="group"
      aria-label={label}
      className={twMerge(
        "inline-flex max-w-full items-center gap-1 rounded-xl border border-separator bg-surface p-1 text-label",
        className,
      )}
    >
      <button
        type="button"
        className={buttonStyle}
        title="Decrease"
        aria-label={`Decrease ${label}`}
        disabled={value <= min}
        onClick={() => onValueChange(Math.max(min, value - 1))}
      >
        <Minus size={16} aria-hidden="true" />
      </button>
      <output aria-label={label} className="sr-only">
        {value}
      </output>
      <span
        aria-hidden="true"
        className="relative block min-w-8 overflow-hidden text-center text-sm/5 font-semibold tabular-nums"
      >
        {reduceMotion ? (
          value
        ) : (
          <AnimatePresence initial={false} mode="popLayout">
            <motion.span
              key={value}
              className="block wrap-anywhere"
              initial={{ y: 7, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -7, opacity: 0 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
            >
              {value}
            </motion.span>
          </AnimatePresence>
        )}
      </span>
      <button
        type="button"
        className={buttonStyle}
        title="Increase"
        aria-label={`Increase ${label}`}
        disabled={value >= max}
        onClick={() => onValueChange(Math.min(max, value + 1))}
      >
        <Plus size={16} aria-hidden="true" />
      </button>
    </div>
  );
}
