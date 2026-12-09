// @ts-nocheck
"use client";

import { cn } from "../../lib/utils.ts";
import { LineChartContext, type LineChartProps, useLineChartModel } from "./line-chart/context.tsx";
import { LineChartLegend } from "./line-chart/legend.tsx";
import { LineChartPlot } from "./line-chart/plot.tsx";
import { LineChartTooltip } from "./line-chart/tooltip.tsx";
import { XYDataTable } from "./xy/data-table.tsx";

/** Compose Plot, Tooltip and Legend, or omit children for the complete chart. */
export function LineChart({
  series,
  categories,
  variant,
  curve,
  domain,
  activeId,
  defaultActiveId,
  onActiveChange,
  hiddenSeries,
  defaultHiddenSeries,
  onHiddenSeriesChange,
  formatValue,
  formatTick,
  label,
  status,
  loadingLabel,
  labels,
  children,
  className,
  ...props
}: LineChartProps) {
  const model = useLineChartModel({
    series,
    categories,
    variant,
    curve,
    domain,
    activeId,
    defaultActiveId,
    onActiveChange,
    hiddenSeries,
    defaultHiddenSeries,
    onHiddenSeriesChange,
    formatValue,
    formatTick,
    label,
    status,
    loadingLabel,
    labels,
  });
  return (
    <LineChartContext.Provider value={model}>
      <section
        aria-label={model.label}
        aria-busy={model.loading || undefined}
        {...props}
        data-slot="line-chart"
        className={cn("w-full min-w-0 space-y-3", className)}
      >
        {children === undefined ? (
          <>
            <LineChartPlot />
            <LineChartTooltip />
            {model.rows.length > 1 ? <LineChartLegend /> : null}
          </>
        ) : (
          children
        )}
        {/* Placeholder or stale values are not data yet. */}
        {model.loading ? null : (
          <XYDataTable
            label={model.label}
            rows={model.rows}
            categories={model.categories}
            formatValue={model.formatValue}
            t={model.xy}
          />
        )}
      </section>
    </LineChartContext.Provider>
  );
}

export type { LineChartMessages, LineChartProps } from "./line-chart/context";
export { lineChartMessages, useLineChart } from "./line-chart/context.tsx";
export type { LineChartLegendProps } from "./line-chart/legend";
export { LineChartLegend } from "./line-chart/legend.tsx";
export type { LineChartPlotProps } from "./line-chart/plot";
export { LineChartPlot } from "./line-chart/plot.tsx";
export type { LineChartTooltipData, LineChartTooltipProps } from "./line-chart/tooltip";
export { LineChartTooltip } from "./line-chart/tooltip.tsx";
export type { XYChartMessages } from "./xy/messages";
export { xyChartMessages } from "./xy/messages.ts";
export type { XYSeries as LineChartSeries } from "./xy/model";
export type { XYCurve as LineChartCurve } from "./xy/path";
