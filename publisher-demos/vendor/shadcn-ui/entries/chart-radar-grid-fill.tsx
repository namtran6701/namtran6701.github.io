import { Tooltip } from "radix-ui";
import { ChartRadarGridFill as Demo } from "../registry/new-york-v4/charts/chart-radar-grid-fill.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
