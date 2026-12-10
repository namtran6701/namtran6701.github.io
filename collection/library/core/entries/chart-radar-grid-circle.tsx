import { Tooltip } from "radix-ui";
import { ChartRadarGridCircle as Demo } from "../registry/new-york-v4/charts/chart-radar-grid-circle.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
