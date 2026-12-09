import { Tooltip } from "radix-ui";
import { ChartBarLabel as Demo } from "../registry/new-york-v4/charts/chart-bar-label.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
