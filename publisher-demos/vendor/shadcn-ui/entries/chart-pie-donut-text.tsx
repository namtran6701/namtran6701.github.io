import { Tooltip } from "radix-ui";
import { ChartPieDonutText as Demo } from "../registry/new-york-v4/charts/chart-pie-donut-text.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
