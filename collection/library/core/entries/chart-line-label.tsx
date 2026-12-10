import { Tooltip } from "radix-ui";
import { ChartLineLabel as Demo } from "../registry/new-york-v4/charts/chart-line-label.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
