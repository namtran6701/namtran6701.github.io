"use client";

import { useId, type InputHTMLAttributes } from "react";
import { Check, CircleAlert } from "lucide-react";
import { twMerge } from "tailwind-merge";
import { fieldClass } from "./app-controls";

export interface ValidatedInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  hint?: string;
  error?: string;
  valid?: boolean;
}

export function ValidatedInput({
  label,
  hint,
  error,
  valid,
  id,
  className,
  ...props
}: ValidatedInputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const message = error ?? hint;
  const description = [
    props["aria-describedby"],
    message ? inputId + "-help" : undefined,
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <div className={twMerge("grid w-full min-w-0 gap-2", className)}>
      <label htmlFor={inputId} className="text-sm/5 font-medium text-label">
        {label}
      </label>
      <div className="relative">
        <input
          {...props}
          id={inputId}
          aria-describedby={description || undefined}
          aria-invalid={error ? true : props["aria-invalid"]}
          className={twMerge(
            fieldClass,
            (error || valid) && "pe-10",
            error && "border-destructive",
          )}
        />
        {error ? (
          <CircleAlert
            size={16}
            aria-hidden="true"
            className="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 text-destructive"
          />
        ) : (
          valid && (
            <Check
              size={16}
              aria-hidden="true"
              className="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 text-success"
            />
          )
        )}
      </div>
      {message && (
        <p
          id={inputId + "-help"}
          role={error ? "alert" : undefined}
          className={twMerge(
            "text-sm/5 wrap-anywhere text-secondary-label",
            error && "text-destructive",
          )}
        >
          {message}
        </p>
      )}
    </div>
  );
}
