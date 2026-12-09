import { Tooltip } from "radix-ui";
import { ChartBarMixed as Demo } from "../registry/new-york-v4/charts/chart-bar-mixed.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
