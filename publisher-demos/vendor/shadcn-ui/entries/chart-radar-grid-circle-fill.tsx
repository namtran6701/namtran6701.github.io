import { Tooltip } from "radix-ui";
import { ChartRadarGridCircleFill as Demo } from "../registry/new-york-v4/charts/chart-radar-grid-circle-fill.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
