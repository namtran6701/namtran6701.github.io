import { Tooltip } from "radix-ui";
import { ChartBarLabelCustom as Demo } from "../registry/new-york-v4/charts/chart-bar-label-custom.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
