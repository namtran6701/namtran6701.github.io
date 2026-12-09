import { Tooltip } from "radix-ui";
import { ChartTooltipLabelNone as Demo } from "../registry/new-york-v4/charts/chart-tooltip-label-none.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
