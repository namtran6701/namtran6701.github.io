import { Tooltip } from "radix-ui";
import { ChartRadarLabelCustom as Demo } from "../registry/new-york-v4/charts/chart-radar-label-custom.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
