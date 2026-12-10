import { Tooltip } from "radix-ui";
import { ChartPieInteractive as Demo } from "../registry/new-york-v4/charts/chart-pie-interactive.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
