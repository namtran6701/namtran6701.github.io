import { Tooltip } from "radix-ui";
import { ChartLineInteractive as Demo } from "../registry/new-york-v4/charts/chart-line-interactive.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
