import type { ReactNode } from "react";
import type { HeatCalendarMessages } from "./messages.ts";

/** A grid position: `w` is the week column, `d` the day row (0 is Monday). */
export interface HeatCalendarCell {
  w: number;
  d: number;
}

/** A pinned cell, or a locked span from `start` to `end`. */
export interface HeatCalendarSelection {
  start: HeatCalendarCell;
  end?: HeatCalendarCell;
}

export interface HeatCalendarProps {
  /** What the counts measure, e.g. "commits". */
  unit?: string;
  weeks?: number;
  /** The count a level of 1 stands for. */
  maxCount?: number;
  /** Levels from 0 to 1, indexed `[week][day]`. */
  values?: readonly (readonly number[])[];
  /** The last day shown. Defaults to today, read after mount. */
  endDate?: Date;
  /** Any CSS color; the cells mix it in by level. */
  color?: string;
  selection?: HeatCalendarSelection | null;
  defaultSelection?: HeatCalendarSelection | null;
  onSelectionChange?: (selection: HeatCalendarSelection | null) => void;
  labels?: Partial<HeatCalendarMessages>;
  children?: ReactNode;
  className?: string;
}
