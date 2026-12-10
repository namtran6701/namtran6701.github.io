import { Tooltip } from "radix-ui";
import { ChartTooltipIndicatorNone as Demo } from "../registry/new-york-v4/charts/chart-tooltip-indicator-none.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
