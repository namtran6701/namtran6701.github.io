import { Tooltip } from "radix-ui";
import { BubbleDemo as Demo } from "../faithful/bubble.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
