import { Tooltip } from "radix-ui";
import { ChartAreaInteractive as Demo } from "../registry/new-york-v4/charts/chart-area-interactive.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
