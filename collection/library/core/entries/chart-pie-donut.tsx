import { Tooltip } from "radix-ui";
import { ChartPieDonut as Demo } from "../registry/new-york-v4/charts/chart-pie-donut.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
