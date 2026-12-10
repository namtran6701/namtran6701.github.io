import { Tooltip } from "radix-ui";
import { ChartLineMultiple as Demo } from "../registry/new-york-v4/charts/chart-line-multiple.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
