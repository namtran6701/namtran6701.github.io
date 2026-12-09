"use client";

// Inspired by https://beui.dev/components/motion/checkbox
import { Check, Minus } from "lucide-react";
import { useLayoutEffect, useRef, type InputHTMLAttributes } from "react";
import { twMerge } from "tailwind-merge";

export interface AnimatedCheckboxProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type" | "size"
> {
  label: string;
  indeterminate?: boolean;
}

export function AnimatedCheckbox({
  label,
  className,
  indeterminate = false,
  onChange,
  ...props
}: AnimatedCheckboxProps) {
  const input = useRef<HTMLInputElement>(null);
  useLayoutEffect(() => {
    if (input.current) input.current.indeterminate = indeterminate;
  }, [indeterminate]);

  return (
    <label
      className={twMerge(
        "relative flex min-h-11 w-full items-center gap-3 rounded-xl text-sm/5 font-medium text-label has-[:enabled]:cursor-pointer has-[:disabled]:opacity-60",
        className,
      )}
    >
      <input
        {...props}
        ref={input}
        type="checkbox"
        className="peer sr-only"
        onChange={(event) => {
          event.currentTarget.indeterminate = indeterminate;
          onChange?.(event);
        }}
      />
      <span
        aria-hidden="true"
        className="grid size-5 shrink-0 place-items-center rounded-md border border-secondary-label bg-surface peer-checked:border-accent peer-checked:bg-accent peer-indeterminate:border-accent peer-indeterminate:bg-accent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent peer-checked:[&>.check]:scale-100 peer-checked:[&>.check]:opacity-100 peer-indeterminate:[&>.check]:hidden peer-indeterminate:[&>.mixed]:block"
      >
        <Check
          size={14}
          className="check scale-50 text-on-accent opacity-0 transition-[scale,opacity] duration-200 motion-reduce:transition-none"
        />
        <Minus size={14} className="mixed hidden text-on-accent" />
      </span>
      <span className="min-w-0 wrap-anywhere">{label}</span>
    </label>
  );
}
