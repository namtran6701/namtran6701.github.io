// @ts-nocheck
"use client";

import { cn } from "../../lib/utils.ts";
import { PriceTargetFanContext, usePriceTargetFanModel } from "./price-target-fan/context.ts";
import { PriceTargetFanHeader } from "./price-target-fan/header.tsx";
import { PriceTargetFanPlot } from "./price-target-fan/plot.tsx";
import type { PriceTargetFanProps } from "./price-target-fan/types";

/** Owns chart data and interaction; children may replace or rearrange the default parts. */
export function PriceTargetFan({ children, className, ...props }: PriceTargetFanProps) {
  const model = usePriceTargetFanModel(props);
  return (
    <PriceTargetFanContext.Provider value={model}>
      <div className={cn("w-[520px] max-w-full [--ink-l:0.5] dark:[--ink-l:1]", className)}>
        {children === undefined ? (
          <>
            <PriceTargetFanHeader />
            <PriceTargetFanPlot />
          </>
        ) : (
          children
        )}
      </div>
    </PriceTargetFanContext.Provider>
  );
}

export { usePriceTargetFan } from "./price-target-fan/context.ts";
export { PriceTargetFanHeader } from "./price-target-fan/header.tsx";
export {
  type PriceTargetFanMessages,
  priceTargetFanMessages,
} from "./price-target-fan/messages.ts";
export { PriceTargetFanAxes, PriceTargetFanPlot, PriceTargetFanSvg } from "./price-target-fan/plot.tsx";
export {
  PriceTargetFanCursor,
  PriceTargetFanHistory,
  PriceTargetFanNow,
  PriceTargetFanTargets,
} from "./price-target-fan/series.tsx";
export { PriceTargetFanTooltip } from "./price-target-fan/tooltip.tsx";
export type {
  PriceHistoryPoint,
  PriceTarget,
  PriceTargetFanActive,
  PriceTargetFanProps,
} from "./price-target-fan/types";
