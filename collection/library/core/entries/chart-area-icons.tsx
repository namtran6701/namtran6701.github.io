import { Tooltip } from "radix-ui";
import { ChartAreaIcons as Demo } from "../registry/new-york-v4/charts/chart-area-icons.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
