import { Tooltip } from "radix-ui";
import { ChartAreaLegend as Demo } from "../registry/new-york-v4/charts/chart-area-legend.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
