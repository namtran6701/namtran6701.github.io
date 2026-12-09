import { Tooltip } from "radix-ui";
import { ChartPieLegend as Demo } from "../registry/new-york-v4/charts/chart-pie-legend.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
