import { Tooltip } from "radix-ui";
import { ChartDemo as Demo } from "../faithful/chart.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
