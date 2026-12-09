import { Tooltip } from "radix-ui";
import { MessageScrollerDemo as Demo } from "../faithful/message-scroller.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
