import { Tooltip } from "radix-ui";
import { ChartPieLabelCustom as Demo } from "../registry/new-york-v4/charts/chart-pie-label-custom.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
