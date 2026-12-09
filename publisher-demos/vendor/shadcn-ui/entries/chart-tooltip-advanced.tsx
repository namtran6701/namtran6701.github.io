import { Tooltip } from "radix-ui";
import { ChartTooltipAdvanced as Demo } from "../registry/new-york-v4/charts/chart-tooltip-advanced.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
