import { Tooltip } from "radix-ui";
import { ChartLineDots as Demo } from "../registry/new-york-v4/charts/chart-line-dots.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
