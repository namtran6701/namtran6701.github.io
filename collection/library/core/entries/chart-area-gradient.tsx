import { Tooltip } from "radix-ui";
import { ChartAreaGradient as Demo } from "../registry/new-york-v4/charts/chart-area-gradient.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
