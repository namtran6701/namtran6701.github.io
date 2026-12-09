// @ts-nocheck
"use client";

import { cn } from "../../lib/utils.ts";
import { ReturnsCalendarContext, useReturnsCalendarModel } from "./returns-calendar/context.ts";
import { ReturnsCalendarGrid } from "./returns-calendar/grid.tsx";
import { ReturnsCalendarTooltip } from "./returns-calendar/tooltip.tsx";
import type { ReturnsCalendarProps } from "./returns-calendar/types";

/** Compose Grid and Tooltip, or omit children for the complete chart. */
export function ReturnsCalendar({ children, className, ...props }: ReturnsCalendarProps) {
  const model = useReturnsCalendarModel(props);
  return (
    <ReturnsCalendarContext.Provider value={model}>
      <div className={cn("w-[480px] max-w-full [--ink-l:0.5] dark:[--ink-l:1]", className)}>
        {children === undefined ? (
          <ReturnsCalendarGrid>
            <ReturnsCalendarTooltip />
          </ReturnsCalendarGrid>
        ) : (
          children
        )}
      </div>
    </ReturnsCalendarContext.Provider>
  );
}

export { useReturnsCalendar } from "./returns-calendar/context.ts";
export { ReturnsCalendarGrid } from "./returns-calendar/grid.tsx";
export {
  type ReturnsCalendarMessages,
  returnsCalendarMessages,
} from "./returns-calendar/messages.ts";
export { ReturnsCalendarTooltip } from "./returns-calendar/tooltip.tsx";
export type {
  ReturnsCalendarProps,
  ReturnsCalendarSelection,
  ReturnsCalendarTooltipData,
} from "./returns-calendar/types";

// A local type alias keeps docgen from listing this data shape as a component.
export type ReturnsCalendarCell = import("./returns-calendar/types").ReturnsCalendarCell;
