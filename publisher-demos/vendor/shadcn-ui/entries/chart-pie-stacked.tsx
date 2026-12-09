import { Tooltip } from "radix-ui";
import { ChartPieStacked as Demo } from "../registry/new-york-v4/charts/chart-pie-stacked.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
