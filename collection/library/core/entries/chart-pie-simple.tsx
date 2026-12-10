import { Tooltip } from "radix-ui";
import { ChartPieSimple as Demo } from "../registry/new-york-v4/charts/chart-pie-simple.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
