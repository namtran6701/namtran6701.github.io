import { Tooltip } from "radix-ui";
import { ChartAreaLinear as Demo } from "../registry/new-york-v4/charts/chart-area-linear.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
