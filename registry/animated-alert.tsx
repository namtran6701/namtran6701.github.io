"use client";

// Inspired by https://beui.dev/components/motion/alert
import { CheckCircle2, CircleAlert, Info, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { twMerge } from "tailwind-merge";

const tones = {
  info: { Icon: Info, color: "text-info" },
  success: { Icon: CheckCircle2, color: "text-success" },
  warning: { Icon: CircleAlert, color: "text-warning" },
  error: { Icon: CircleAlert, color: "text-destructive" },
};

export interface AnimatedAlertProps {
  title: string;
  children?: ReactNode;
  tone?: keyof typeof tones;
  announcement?: "polite" | "assertive";
  onDismiss?: () => void;
  dismissLabel?: string;
  className?: string;
}

export function AnimatedAlert({
  title,
  children,
  tone = "info",
  announcement,
  onDismiss,
  dismissLabel = "Dismiss alert",
  className,
}: AnimatedAlertProps) {
  const reduceMotion = useReducedMotion();
  const { Icon, color } = tones[tone];

  return (
    <motion.div
      initial={reduceMotion ? false : { y: 6, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className={twMerge(
        "flex min-w-0 items-start gap-3 rounded-[1.25rem] border border-separator bg-surface p-3 text-label",
        className,
      )}
    >
      <Icon
        size={18}
        aria-hidden="true"
        className={twMerge("mt-1 shrink-0", color)}
      />
      <div
        role={
          announcement === "assertive"
            ? "alert"
            : announcement === "polite"
              ? "status"
              : undefined
        }
        className="min-w-0 flex-1 wrap-anywhere"
      >
        <p className="text-sm/5 font-semibold">{title}</p>
        {children && (
          <div className="mt-1 text-sm/5 text-secondary-label">{children}</div>
        )}
      </div>
      {onDismiss && (
        <button
          type="button"
          title={dismissLabel}
          aria-label={dismissLabel}
          onClick={onDismiss}
          className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-xl text-secondary-label hover:bg-fill hover:text-label focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
        >
          <X size={16} aria-hidden="true" />
        </button>
      )}
    </motion.div>
  );
}
