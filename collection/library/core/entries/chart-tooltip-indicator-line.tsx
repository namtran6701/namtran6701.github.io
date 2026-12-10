import { Tooltip } from "radix-ui";
import { ChartTooltipIndicatorLine as Demo } from "../registry/new-york-v4/charts/chart-tooltip-indicator-line.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
