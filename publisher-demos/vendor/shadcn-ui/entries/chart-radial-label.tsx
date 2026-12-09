import { Tooltip } from "radix-ui";
import { ChartRadialLabel as Demo } from "../registry/new-york-v4/charts/chart-radial-label.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
