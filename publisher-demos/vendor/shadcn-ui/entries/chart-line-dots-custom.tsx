import { Tooltip } from "radix-ui";
import { ChartLineDotsCustom as Demo } from "../registry/new-york-v4/charts/chart-line-dots-custom.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
