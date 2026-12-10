import { Tooltip } from "radix-ui";
import { ChartPieDonutActive as Demo } from "../registry/new-york-v4/charts/chart-pie-donut-active.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
