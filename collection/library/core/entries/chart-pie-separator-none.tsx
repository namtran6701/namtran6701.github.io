import { Tooltip } from "radix-ui";
import { ChartPieSeparatorNone as Demo } from "../registry/new-york-v4/charts/chart-pie-separator-none.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
