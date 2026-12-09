import { Tooltip } from "radix-ui";
import { ChartTooltipFormatter as Demo } from "../registry/new-york-v4/charts/chart-tooltip-formatter.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
