"use client";

import { useId } from "react";
import { fieldClass } from "./app-controls";

export interface DateRange {
  start: string;
  end: string;
}

export function DateRangeField({
  label = "Date range",
  value,
  onValueChange,
  min,
  max,
  disabled,
  name,
}: {
  label?: string;
  value: DateRange;
  onValueChange: (range: DateRange) => void;
  min?: string;
  max?: string;
  disabled?: boolean;
  name?: string;
}) {
  const id = useId();
  const reversed = !!(value.start && value.end && value.start > value.end);
  return (
    <fieldset
      disabled={disabled}
      className="@container w-full min-w-0 text-label"
    >
      <legend className="mb-2 text-sm/5 font-medium">{label}</legend>
      <div className="grid gap-2 @min-[22rem]:grid-cols-2">
        {(["start", "end"] as const).map((key) => (
          <label key={key} className="grid min-w-0 gap-1 text-sm/5">
            {key === "start" ? "Start date" : "End date"}
            <input
              type="date"
              name={name ? name + "-" + key : undefined}
              value={value[key]}
              min={min}
              max={max}
              aria-invalid={reversed || undefined}
              aria-describedby={reversed ? id : undefined}
              onChange={(event) =>
                onValueChange({ ...value, [key]: event.currentTarget.value })
              }
              className={fieldClass}
            />
          </label>
        ))}
      </div>
      {reversed && (
        <p id={id} role="alert" className="mt-2 text-sm/5 text-destructive">
          Choose an end date on or after the start date.
        </p>
      )}
    </fieldset>
  );
}
