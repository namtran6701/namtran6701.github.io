import { Tooltip } from "radix-ui";
import { ChartBarDefault as Demo } from "../registry/new-york-v4/charts/chart-bar-default.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
