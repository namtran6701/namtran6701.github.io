import { Tooltip } from "radix-ui";
import { ChartLineDefault as Demo } from "../registry/new-york-v4/charts/chart-line-default.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
