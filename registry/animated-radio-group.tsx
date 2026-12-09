"use client";

import { useId } from "react";

export function AnimatedRadioGroup({
  label,
  options,
  value,
  onValueChange,
  name,
}: {
  label: string;
  options: readonly {
    value: string;
    label: string;
    hint?: string;
    disabled?: boolean;
  }[];
  value: string;
  onValueChange: (value: string) => void;
  name?: string;
}) {
  const id = useId();
  return (
    <fieldset className="grid w-full min-w-0 gap-1 text-label">
      <legend className="mb-2 text-sm/5 font-medium">{label}</legend>
      {options.map((option) => (
        <label
          key={option.value}
          className="flex min-h-11 items-center gap-3 rounded-xl border border-separator bg-surface px-3 py-2 has-[:checked]:bg-fill has-[:enabled]:cursor-pointer has-[:disabled]:opacity-50"
        >
          <input
            type="radio"
            name={name ?? id}
            value={option.value}
            checked={value === option.value}
            onChange={() => onValueChange(option.value)}
            disabled={option.disabled}
            className="peer sr-only"
            aria-describedby={option.hint ? id + "-" + option.value : undefined}
          />
          <span
            aria-hidden="true"
            className="grid size-5 shrink-0 place-items-center rounded-full border border-secondary-label peer-checked:border-accent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent peer-checked:[&>span]:scale-100"
          >
            <span className="size-2.5 scale-0 rounded-full bg-accent transition-transform duration-200 motion-reduce:transition-none" />
          </span>
          <span className="min-w-0 wrap-anywhere">
            <span className="block text-sm/5 font-medium">{option.label}</span>
            {option.hint && (
              <span
                id={id + "-" + option.value}
                className="block text-xs/4 text-secondary-label"
                aria-hidden="true"
              >
                {option.hint}
              </span>
            )}
          </span>
        </label>
      ))}
    </fieldset>
  );
}
