"use client";

// Inspired by https://beui.dev/components/motion/switch
import type { InputHTMLAttributes } from "react";
import { twMerge } from "tailwind-merge";

export interface AnimatedSwitchProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type" | "role" | "size"
> {
  label: string;
}

export function AnimatedSwitch({
  label,
  className,
  ...props
}: AnimatedSwitchProps) {
  return (
    <label
      className={twMerge(
        "relative flex min-h-11 w-full items-center justify-between gap-3 rounded-xl text-sm/5 font-medium text-label has-[:enabled]:cursor-pointer has-[:disabled]:opacity-60",
        className,
      )}
    >
      <input
        {...props}
        type="checkbox"
        role="switch"
        className="peer sr-only"
      />
      <span className="min-w-0 wrap-anywhere">{label}</span>
      <span
        aria-hidden="true"
        className="relative h-7 w-12 shrink-0 rounded-full border border-secondary-label bg-fill peer-checked:border-accent peer-checked:bg-accent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent peer-checked:[&>span]:translate-x-5 rtl:peer-checked:[&>span]:-translate-x-5"
      >
        <span className="absolute start-0.5 top-0.5 size-5 rounded-full border border-separator bg-surface shadow-sm transition-transform duration-200 ease-out motion-reduce:transition-none" />
      </span>
    </label>
  );
}
