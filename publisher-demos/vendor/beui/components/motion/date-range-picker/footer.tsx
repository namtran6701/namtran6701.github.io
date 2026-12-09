// @ts-nocheck
"use client";

import type { ComponentPropsWithoutRef } from "react";
import { cn } from "../../../lib/utils.ts";
import { DateRangePickerClear } from "./clear.tsx";
import { DateRangePickerPresets } from "./presets.tsx";
import { DateRangePickerSelection } from "./selection.tsx";

export type DateRangePickerFooterProps = ComponentPropsWithoutRef<"div">;
export function DateRangePickerFooter({
  children,
  className,
  ...props
}: DateRangePickerFooterProps) {
  return (
    <div
      {...props}
      className={cn("mt-2.5 border-t border-border pt-2.5", className)}
    >
      {children === undefined ? (
        <>
          <div className="flex items-center justify-between gap-2">
            <DateRangePickerSelection />
            <DateRangePickerClear className="ms-auto" />
          </div>
          <DateRangePickerPresets />
        </>
      ) : (
        children
      )}
    </div>
  );
}
