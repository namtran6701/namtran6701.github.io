import { Tooltip } from "radix-ui";
import { ChartAreaStep as Demo } from "../registry/new-york-v4/charts/chart-area-step.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
