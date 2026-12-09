import { Tooltip } from "radix-ui";
import { ChartRadarGridNone as Demo } from "../registry/new-york-v4/charts/chart-radar-grid-none.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
