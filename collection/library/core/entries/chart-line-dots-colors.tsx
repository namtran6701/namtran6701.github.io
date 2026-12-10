import { Tooltip } from "radix-ui";
import { ChartLineDotsColors as Demo } from "../registry/new-york-v4/charts/chart-line-dots-colors.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
