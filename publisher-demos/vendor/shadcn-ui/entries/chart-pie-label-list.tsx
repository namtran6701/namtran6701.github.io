import { Tooltip } from "radix-ui";
import { ChartPieLabelList as Demo } from "../registry/new-york-v4/charts/chart-pie-label-list.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
