import { Tooltip } from "radix-ui";
import { ChartAreaAxes as Demo } from "../registry/new-york-v4/charts/chart-area-axes.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
