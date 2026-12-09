"use client";

import { Progress as ProgressPrimitive } from "radix-ui";
import { useId } from "react";
import { twMerge } from "tailwind-merge";

export interface ProgressProps {
  label: string;
  value: number | null;
  max?: number;
  pendingLabel?: string;
  formatValue?: (value: number, max: number) => string;
  className?: string;
}

export function Progress({
  label,
  value,
  max = 100,
  pendingLabel = "In progress",
  formatValue,
  className,
}: ProgressProps) {
  const id = useId();
  const validMax = Number.isFinite(max) && max > 0;
  const total = validMax ? max : 100;
  const current =
    validMax && value !== null && Number.isFinite(value)
      ? Math.min(Math.max(value, 0), max)
      : null;
  const fraction = current === null ? 0 : current / total;
  const valueLabel =
    current === null
      ? pendingLabel
      : (formatValue?.(current, total) ?? Math.round(fraction * 100) + "%");

  return (
    <div className={twMerge("grid w-full min-w-0 gap-2 text-label", className)}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-2 text-sm/5">
        <span id={id} className="font-medium wrap-anywhere">
          {label}
        </span>
        <span aria-hidden="true" className="text-secondary-label tabular-nums">
          {valueLabel}
        </span>
      </div>
      <ProgressPrimitive.Root
        aria-labelledby={id}
        aria-valuetext={valueLabel}
        value={current}
        max={total}
        className="h-2.5 overflow-hidden rounded-full bg-fill"
      >
        <ProgressPrimitive.Indicator
          className={twMerge(
            "h-full rounded-full bg-accent",
            current === null
              ? "w-1/3 motion-safe:animate-pulse"
              : "origin-left transition-transform duration-200 motion-reduce:transition-none rtl:origin-right",
          )}
          style={
            current === null
              ? undefined
              : { transform: "scaleX(" + fraction + ")" }
          }
        />
      </ProgressPrimitive.Root>
    </div>
  );
}
