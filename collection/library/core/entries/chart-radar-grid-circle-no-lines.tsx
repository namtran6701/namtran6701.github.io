import { Tooltip } from "radix-ui";
import { ChartRadarGridCircleNoLines as Demo } from "../registry/new-york-v4/charts/chart-radar-grid-circle-no-lines.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
