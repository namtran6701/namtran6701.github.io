"use client";

// Inspired by https://beui.dev/components/motion/range-slider
import type { InputHTMLAttributes } from "react";
import { twMerge } from "tailwind-merge";

export interface RangeSliderProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type" | "className"
> {
  label: string;
  className?: string;
}

export function RangeSlider({ label, className, ...props }: RangeSliderProps) {
  return (
    <label
      className={twMerge(
        "block w-full min-w-0 text-sm/5 font-medium text-label has-[:disabled]:opacity-60",
        className,
      )}
    >
      <span>{label}</span>
      <input
        {...props}
        type="range"
        className="block h-11 w-full cursor-pointer appearance-none rounded-xl bg-transparent focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed [&::-webkit-slider-runnable-track]:h-1.5 [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:bg-separator [&::-webkit-slider-thumb]:-mt-2 [&::-webkit-slider-thumb]:size-5.5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-accent [&::-webkit-slider-thumb]:transition-transform [&::-webkit-slider-thumb]:duration-200 active:[&::-webkit-slider-thumb]:scale-110 motion-reduce:[&::-webkit-slider-thumb]:transition-none [&::-moz-range-track]:h-1.5 [&::-moz-range-track]:rounded-full [&::-moz-range-track]:bg-separator [&::-moz-range-thumb]:size-5.5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-accent [&::-moz-range-thumb]:transition-transform [&::-moz-range-thumb]:duration-200 active:[&::-moz-range-thumb]:scale-110 motion-reduce:[&::-moz-range-thumb]:transition-none"
      />
    </label>
  );
}
