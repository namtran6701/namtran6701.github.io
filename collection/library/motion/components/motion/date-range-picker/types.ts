import type { ReactNode } from "react";
import type { DateRangePickerMessages } from "./messages.ts";

/** ISO dates (`YYYY-MM-DD`). `to` is absent while only the start is picked. */
export interface DateRange {
  from: string;
  to?: string;
}

export interface DateRangePreset {
  label: string;
  value: DateRange;
}

export interface DateRangePickerProps {
  mode?: "range" | "single";
  value?: DateRange | null;
  defaultValue?: DateRange | null;
  onValueChange?: (value: DateRange | null) => void;
  defaultMonth?: string;
  min?: string;
  max?: string;
  isDateDisabled?: (date: string) => boolean;
  presets?: DateRangePreset[];
  locale?: string;
  label?: string;
  disabled?: boolean;
  autoFocus?: boolean;
  showSummary?: boolean;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  closeOnSelect?: boolean;
  labels?: Partial<DateRangePickerMessages>;
  children?: ReactNode;
  className?: string;
}
