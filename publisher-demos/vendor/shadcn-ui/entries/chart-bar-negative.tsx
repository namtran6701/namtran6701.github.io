import { Tooltip } from "radix-ui";
import { ChartBarNegative as Demo } from "../registry/new-york-v4/charts/chart-bar-negative.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
