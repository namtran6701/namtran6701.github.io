import { Tooltip } from "radix-ui";
import { ChartRadarMultiple as Demo } from "../registry/new-york-v4/charts/chart-radar-multiple.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
