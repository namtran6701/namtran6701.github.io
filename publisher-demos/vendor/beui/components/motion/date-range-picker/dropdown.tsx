// @ts-nocheck
"use client";

import { cn } from "../../../lib/utils.ts";
import { DateRangePickerCalendar } from "./calendar.tsx";
import { DateRangePickerContent } from "./content.tsx";
import { DateRangePicker } from "./root.tsx";
import { DateRangePickerTrigger } from "./trigger.tsx";
import type { DateRangePickerProps } from "./types";

export interface DateRangePickerDropdownProps
  extends Omit<DateRangePickerProps, "children"> {
  /** Trigger text while no range is picked. Default: "Select dates" */
  placeholder?: string;
  /** Classes merged onto the trigger button. */
  triggerClassName?: string;
  /** Classes merged onto the calendar. */
  calendarClassName?: string;
}
/** Convenience composition of the root, trigger, content and calendar. */
export function DateRangePickerDropdown({
  placeholder,
  triggerClassName,
  calendarClassName,
  autoFocus = true,
  showSummary = false,
  ...props
}: DateRangePickerDropdownProps) {
  return (
    <DateRangePicker {...props} autoFocus={autoFocus} showSummary={showSummary}>
      <DateRangePickerTrigger
        placeholder={placeholder}
        className={triggerClassName}
      />
      <DateRangePickerContent autoFocus={autoFocus}>
        <DateRangePickerCalendar
          className={cn("w-full rounded-none border-0", calendarClassName)}
        />
      </DateRangePickerContent>
    </DateRangePicker>
  );
}
