import { Tooltip } from "radix-ui";
import { ChartRadialStacked as Demo } from "../registry/new-york-v4/charts/chart-radial-stacked.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
