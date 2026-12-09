import { Tooltip } from "radix-ui";
import { ChartRadialText as Demo } from "../registry/new-york-v4/charts/chart-radial-text.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
