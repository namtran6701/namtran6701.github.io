import { Tooltip } from "radix-ui";
import { ChartBarMultiple as Demo } from "../registry/new-york-v4/charts/chart-bar-multiple.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
