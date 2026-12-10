import { Tooltip } from "radix-ui";
import { ChartTooltipDefault as Demo } from "../registry/new-york-v4/charts/chart-tooltip-default.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
