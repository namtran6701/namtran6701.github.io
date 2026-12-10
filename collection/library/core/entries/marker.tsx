import { Tooltip } from "radix-ui";
import { MarkerDemo as Demo } from "../faithful/marker.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
