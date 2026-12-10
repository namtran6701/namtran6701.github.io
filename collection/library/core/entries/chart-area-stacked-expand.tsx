import { Tooltip } from "radix-ui";
import { ChartAreaStackedExpand as Demo } from "../registry/new-york-v4/charts/chart-area-stacked-expand.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
