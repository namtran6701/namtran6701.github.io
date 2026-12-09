"use client";

// Inspired by https://beui.dev/components/motion/animated-badge
import { CheckCircle2, Circle, CircleAlert, Clock, Info } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { twMerge } from "tailwind-merge";

const tones = {
  neutral: { Icon: Circle, iconClass: "text-secondary-label" },
  pending: { Icon: Clock, iconClass: "text-info" },
  success: { Icon: CheckCircle2, iconClass: "text-success" },
  warning: { Icon: CircleAlert, iconClass: "text-warning" },
  error: { Icon: CircleAlert, iconClass: "text-destructive" },
  info: { Icon: Info, iconClass: "text-info" },
};

export interface AnimatedBadgeProps {
  label: string;
  tone?: keyof typeof tones;
  announce?: boolean;
  className?: string;
}

export function AnimatedBadge({
  label,
  tone = "neutral",
  announce,
  className,
}: AnimatedBadgeProps) {
  const reduceMotion = useReducedMotion();
  const { Icon, iconClass } = tones[tone];

  return (
    <span
      role={announce ? "status" : undefined}
      className={twMerge(
        "inline-flex max-w-full items-center gap-2 rounded-full border border-separator bg-surface px-3 py-1.5 text-sm/5 font-medium wrap-anywhere text-label",
        className,
      )}
    >
      <motion.span
        key={tone}
        aria-hidden="true"
        initial={reduceMotion ? false : { scale: 0.65, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", duration: 0.22, bounce: 0.13 }}
        className={twMerge(
          "grid size-4 shrink-0 place-items-center",
          iconClass,
        )}
      >
        <Icon size={16} />
      </motion.span>
      {label}
    </span>
  );
}
