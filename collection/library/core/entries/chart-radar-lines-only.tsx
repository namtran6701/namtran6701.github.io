import { Tooltip } from "radix-ui";
import { ChartRadarLinesOnly as Demo } from "../registry/new-york-v4/charts/chart-radar-lines-only.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
