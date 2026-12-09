import { Tooltip } from "radix-ui";
import { ChartRadialSimple as Demo } from "../registry/new-york-v4/charts/chart-radial-simple.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
