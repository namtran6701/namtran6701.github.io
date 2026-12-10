import { Tooltip } from "radix-ui";
import { ChartRadarLegend as Demo } from "../registry/new-york-v4/charts/chart-radar-legend.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
