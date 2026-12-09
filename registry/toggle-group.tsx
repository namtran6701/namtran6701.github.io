"use client";

import { Check } from "lucide-react";
import { ToggleGroup as ToggleGroupPrimitive } from "radix-ui";
import { useId } from "react";

export interface ToggleOption {
  id: string;
  label: string;
  disabled?: boolean;
}

export interface ToggleGroupProps {
  label: string;
  options: readonly ToggleOption[];
  value: readonly string[];
  onValueChange: (ids: string[]) => void;
}

export function ToggleGroup({
  label,
  options,
  value,
  onValueChange,
}: ToggleGroupProps) {
  const id = useId();
  if (!options.length) return null;

  return (
    <div className="grid w-full min-w-0 gap-2">
      <p id={id} className="text-sm/5 font-medium text-label">
        {label}
      </p>
      <ToggleGroupPrimitive.Root
        type="multiple"
        value={[...value]}
        onValueChange={onValueChange}
        aria-labelledby={id}
        className="flex flex-wrap gap-2"
      >
        {options.map((option) => (
          <ToggleGroupPrimitive.Item
            key={option.id}
            value={option.id}
            disabled={option.disabled}
            className="group inline-flex min-h-11 min-w-11 max-w-full items-center gap-1.5 rounded-xl border border-secondary-label/65 bg-surface px-2 py-1 text-sm/5 wrap-anywhere text-label enabled:cursor-pointer enabled:hover:bg-fill focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent disabled:opacity-50 data-[state=on]:border-label data-[state=on]:bg-fill data-[state=on]:font-semibold"
          >
            <Check
              size={14}
              aria-hidden="true"
              className="hidden shrink-0 group-data-[state=on]:block"
            />
            {option.label}
          </ToggleGroupPrimitive.Item>
        ))}
      </ToggleGroupPrimitive.Root>
    </div>
  );
}
