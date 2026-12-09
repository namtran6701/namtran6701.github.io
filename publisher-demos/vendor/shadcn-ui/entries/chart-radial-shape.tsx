import { Tooltip } from "radix-ui";
import { ChartRadialShape as Demo } from "../registry/new-york-v4/charts/chart-radial-shape.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
