import { Tooltip } from "radix-ui";
import { ChartLineStep as Demo } from "../registry/new-york-v4/charts/chart-line-step.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
