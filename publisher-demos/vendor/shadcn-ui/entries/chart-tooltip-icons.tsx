import { Tooltip } from "radix-ui";
import { ChartTooltipIcons as Demo } from "../registry/new-york-v4/charts/chart-tooltip-icons.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
