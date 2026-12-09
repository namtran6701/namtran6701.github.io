import { Tooltip } from "radix-ui";
import { ChartBarInteractive as Demo } from "../registry/new-york-v4/charts/chart-bar-interactive.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
