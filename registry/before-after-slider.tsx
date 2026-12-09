"use client";

// Inspired by https://beui.dev/components/motion/before-after-slider
import { ChevronsLeftRight } from "lucide-react";
import { useId, useState, type ReactNode } from "react";
import { twMerge } from "tailwind-merge";

export interface BeforeAfterSliderProps {
  label: string;
  description?: string;
  before: ReactNode;
  after: ReactNode;
  beforeLabel?: string;
  afterLabel?: string;
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  className?: string;
}

export function BeforeAfterSlider({
  label,
  description,
  before,
  after,
  beforeLabel = "Before",
  afterLabel = "After",
  value,
  defaultValue = 50,
  onValueChange,
  className,
}: BeforeAfterSliderProps) {
  const id = useId();
  const [internalValue, setInternalValue] = useState(defaultValue);
  const requested = value ?? internalValue;
  const position = Number.isFinite(requested)
    ? Math.round(Math.max(0, Math.min(100, requested)))
    : 50;

  return (
    <div
      dir="ltr"
      className={twMerge(
        "relative isolate aspect-[4/3] min-h-28 w-full min-w-0 overflow-hidden rounded-[1.25rem] border border-separator bg-surface focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent",
        className,
      )}
    >
      {description && (
        <span id={id} hidden>
          {description}
        </span>
      )}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        inert
      >
        <div className="absolute inset-0 grid">{after}</div>
        <div
          className="absolute inset-0 grid"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          {before}
        </div>
        <div className="absolute inset-x-3 top-3 flex flex-wrap justify-between gap-1 text-xs/4 font-medium wrap-anywhere text-label">
          <span className="rounded-lg bg-surface px-2 py-1" dir="auto">
            {beforeLabel}
          </span>
          <span className="rounded-lg bg-surface px-2 py-1" dir="auto">
            {afterLabel}
          </span>
        </div>
        <div
          style={{ left: `${position}%` }}
          className="absolute inset-y-0 w-0.5 -translate-x-1/2 bg-surface shadow-[0_0_0_1px_var(--secondary-label)]"
        >
          <span className="absolute top-1/2 left-1/2 grid size-9 -translate-1/2 place-items-center rounded-full border border-separator bg-surface text-label shadow-sm">
            <ChevronsLeftRight size={16} />
          </span>
        </div>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        step={1}
        value={position}
        aria-label={label}
        aria-describedby={description ? id : undefined}
        aria-valuetext={`${position}% ${beforeLabel}, ${100 - position}% ${afterLabel}`}
        onChange={(event) => {
          const next = event.currentTarget.valueAsNumber;
          if (value === undefined) setInternalValue(next);
          onValueChange?.(next);
        }}
        className="absolute inset-0 m-0 size-full cursor-ew-resize appearance-none opacity-0 [&::-webkit-slider-thumb]:size-px [&::-webkit-slider-thumb]:appearance-none [&::-moz-range-thumb]:size-px [&::-moz-range-thumb]:border-0"
      />
    </div>
  );
}
