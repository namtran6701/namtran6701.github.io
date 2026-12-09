// @ts-nocheck
"use client";

import { cn } from "../../lib/utils.ts";
import { BumpChartContext, type BumpChartProps, useBumpChartModel } from "./bump-chart/context.tsx";
import { BumpChartLegend } from "./bump-chart/legend.tsx";
import { BumpChartPlot } from "./bump-chart/plot.tsx";

/** Compose the plot and legend, or supply children for your own arrangement. */
export function BumpChart({ children, className, ...props }: BumpChartProps) {
  const model = useBumpChartModel(props);
  return (
    <BumpChartContext.Provider value={model}>
      <section aria-label={model.label} className={cn("w-full space-y-5", className)}>
        {children === undefined ? (
          <>
            <BumpChartPlot />
            <BumpChartLegend />
          </>
        ) : (
          children
        )}
      </section>
    </BumpChartContext.Provider>
  );
}

export type { BumpChartProps } from "./bump-chart/context";
export { useBumpChart } from "./bump-chart/context.tsx";
export { BumpChartLegend } from "./bump-chart/legend.tsx";
export { type BumpChartMessages, bumpChartMessages } from "./bump-chart/messages.ts";
export { BumpChartPlot } from "./bump-chart/plot.tsx";
export type BumpChartSeries = import("./bump-chart/model").BumpSeries;
