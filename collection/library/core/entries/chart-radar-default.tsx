import { Tooltip } from "radix-ui";
import { ChartRadarDefault as Demo } from "../registry/new-york-v4/charts/chart-radar-default.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
