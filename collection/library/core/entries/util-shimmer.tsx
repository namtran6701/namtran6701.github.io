import { Tooltip } from "radix-ui";
import { ShimmerDemo as Demo } from "../faithful/util-shimmer.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
