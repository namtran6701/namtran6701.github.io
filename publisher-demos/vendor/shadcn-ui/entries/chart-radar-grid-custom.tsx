import { Tooltip } from "radix-ui";
import { ChartRadarGridCustom as Demo } from "../registry/new-york-v4/charts/chart-radar-grid-custom.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
