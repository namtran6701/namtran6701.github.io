import { Tooltip } from "radix-ui";
import { ChartLineLabelCustom as Demo } from "../registry/new-york-v4/charts/chart-line-label-custom.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
