import { Tooltip } from "radix-ui";
import { ChartBarActive as Demo } from "../registry/new-york-v4/charts/chart-bar-active.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
