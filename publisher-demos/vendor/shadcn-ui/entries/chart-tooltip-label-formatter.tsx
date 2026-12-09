import { Tooltip } from "radix-ui";
import { ChartTooltipLabelFormatter as Demo } from "../registry/new-york-v4/charts/chart-tooltip-label-formatter.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
