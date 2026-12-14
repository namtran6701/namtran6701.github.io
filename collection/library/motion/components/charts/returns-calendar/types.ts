import type { ReactNode } from "react";
import type { ReturnsCalendarMessages } from "./messages.ts";

/** A grid position: `y` indexes `years`, `m` is the month 0-11, or 12 for the year total. */
export interface ReturnsCalendarCell {
  y: number;
  m: number;
}

/** An anchored cell, or a locked span when `end` is set. */
export interface ReturnsCalendarSelection {
  start: ReturnsCalendarCell;
  end?: ReturnsCalendarCell;
}

export interface ReturnsCalendarTooltipData {
  label: string;
  /** Percent return of the hovered cell or span. */
  value: number;
  note: string | null;
}

export interface ReturnsCalendarProps {
  children?: ReactNode;
  className?: string;
  years?: number[];
  /** Monthly percent returns, one row of up to twelve per year; missing months read as 0. */
  returns?: number[][];
  selection?: ReturnsCalendarSelection | null;
  defaultSelection?: ReturnsCalendarSelection | null;
  onSelectionChange?: (selection: ReturnsCalendarSelection | null) => void;
  labels?: Partial<ReturnsCalendarMessages>;
}
