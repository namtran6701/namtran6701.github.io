import { Tooltip } from "radix-ui";
import { ChartTooltipLabelCustom as Demo } from "../registry/new-york-v4/charts/chart-tooltip-label-custom.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
