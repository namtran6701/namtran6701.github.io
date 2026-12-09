"use client";

import { ChevronDown } from "lucide-react";
import { useId, type SelectHTMLAttributes } from "react";
import { twMerge } from "tailwind-merge";
import { fieldClass } from "./app-controls";

export interface SelectFieldProps extends Omit<
  SelectHTMLAttributes<HTMLSelectElement>,
  "multiple" | "size"
> {
  label: string;
}

export function SelectField({
  label,
  children,
  className,
  id,
  ...props
}: SelectFieldProps) {
  const generatedId = useId();
  const selectId = id ?? generatedId;
  return (
    <div className={twMerge("grid w-full min-w-0 gap-2", className)}>
      <label htmlFor={selectId} className="text-sm/5 font-medium text-label">
        {label}
      </label>
      <div className="relative">
        <select
          {...props}
          id={selectId}
          className={twMerge(
            fieldClass,
            "peer appearance-none pe-10 enabled:cursor-pointer",
          )}
        >
          {children}
        </select>
        <ChevronDown
          size={16}
          aria-hidden="true"
          className="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 text-secondary-label transition-transform peer-focus:rotate-180 motion-reduce:transition-none"
        />
      </div>
    </div>
  );
}
