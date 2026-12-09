import { Tooltip } from "radix-ui";
import { ChartRadarDots as Demo } from "../registry/new-york-v4/charts/chart-radar-dots.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
