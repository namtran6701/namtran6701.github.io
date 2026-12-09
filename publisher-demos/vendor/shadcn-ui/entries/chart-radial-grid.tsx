import { Tooltip } from "radix-ui";
import { ChartRadialGrid as Demo } from "../registry/new-york-v4/charts/chart-radial-grid.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
