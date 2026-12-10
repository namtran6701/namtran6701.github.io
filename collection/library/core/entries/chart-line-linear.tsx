import { Tooltip } from "radix-ui";
import { ChartLineLinear as Demo } from "../registry/new-york-v4/charts/chart-line-linear.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
