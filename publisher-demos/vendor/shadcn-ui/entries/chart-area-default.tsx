import { Tooltip } from "radix-ui";
import { ChartAreaDefault as Demo } from "../registry/new-york-v4/charts/chart-area-default.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
