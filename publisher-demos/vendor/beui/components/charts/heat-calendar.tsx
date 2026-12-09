// @ts-nocheck
"use client";

import { cn } from "../../lib/utils.ts";
import { HeatCalendarContext, useHeatCalendarModel } from "./heat-calendar/context.ts";
import { HeatCalendarGrid } from "./heat-calendar/grid.tsx";
import { HeatCalendarLegend } from "./heat-calendar/legend.tsx";
import { HeatCalendarTooltip } from "./heat-calendar/tooltip.tsx";
import type { HeatCalendarProps } from "./heat-calendar/types";

/** Compose Grid, Tooltip and Legend, or omit children for the complete chart. */
export function HeatCalendar({ children, className, ...props }: HeatCalendarProps) {
  const model = useHeatCalendarModel(props);
  return (
    <HeatCalendarContext.Provider value={model}>
      <div className={cn("w-fit max-w-full", className)}>
        {children === undefined ? (
          <>
            <HeatCalendarGrid>
              <HeatCalendarTooltip />
            </HeatCalendarGrid>
            <HeatCalendarLegend />
          </>
        ) : (
          children
        )}
      </div>
    </HeatCalendarContext.Provider>
  );
}

export { useHeatCalendar } from "./heat-calendar/context.ts";
export { HeatCalendarGrid } from "./heat-calendar/grid.tsx";
export { HeatCalendarLegend } from "./heat-calendar/legend.tsx";
export { type HeatCalendarMessages, heatCalendarMessages } from "./heat-calendar/messages.ts";
export { HeatCalendarTooltip } from "./heat-calendar/tooltip.tsx";
export type { HeatCalendarCell, HeatCalendarProps, HeatCalendarSelection } from "./heat-calendar/types";
