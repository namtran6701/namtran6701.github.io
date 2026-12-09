"use client";

// Inspired by https://beui.dev/components/motion/color-selector
import { LayoutGroup, motion, useReducedMotion } from "motion/react";
import { useId } from "react";
import { twMerge } from "tailwind-merge";

export interface ColorSelectorOption {
  id: string;
  label: string;
  color: string;
  disabled?: boolean;
}

export interface ColorSelectorProps {
  label: string;
  options: readonly ColorSelectorOption[];
  value: string;
  onValueChange: (id: string) => void;
  name?: string;
  className?: string;
}

export function ColorSelector({
  label,
  options,
  value,
  onValueChange,
  name,
  className,
}: ColorSelectorProps) {
  const id = useId();
  const reduceMotion = useReducedMotion();
  if (!options.length) return null;

  return (
    <fieldset className={twMerge("w-full min-w-0", className)}>
      <legend className="text-sm/5 font-medium text-label">{label}</legend>
      <LayoutGroup id={id}>
        <div className="mt-2 flex flex-wrap gap-2">
          {options.map((option) => (
            <label
              key={option.id}
              title={option.label}
              className="relative grid size-11 shrink-0 place-items-center rounded-full has-[:enabled]:cursor-pointer has-[:disabled]:opacity-50"
            >
              <input
                className="peer sr-only"
                type="radio"
                name={name ?? id}
                value={option.id}
                checked={option.id === value}
                disabled={option.disabled}
                onChange={() => onValueChange(option.id)}
              />
              {option.id === value && (
                <motion.span
                  aria-hidden="true"
                  layoutId={reduceMotion ? undefined : "selected-swatch"}
                  className="pointer-events-none absolute inset-0 rounded-full border-2 border-label"
                  transition={{ type: "spring", duration: 0.24, bounce: 0.12 }}
                />
              )}
              <span
                aria-hidden="true"
                style={{ backgroundColor: option.color }}
                className="size-8 rounded-full border border-secondary-label/65 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-accent"
              />
              <span className="sr-only">{option.label}</span>
            </label>
          ))}
        </div>
      </LayoutGroup>
    </fieldset>
  );
}
