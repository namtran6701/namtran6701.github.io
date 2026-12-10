import { Tooltip } from "radix-ui";
import { ChartAreaStacked as Demo } from "../registry/new-york-v4/charts/chart-area-stacked.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
