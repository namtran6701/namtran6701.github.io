import { Tooltip } from "radix-ui";
import { ChartBarHorizontal as Demo } from "../registry/new-york-v4/charts/chart-bar-horizontal.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
