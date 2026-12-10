import { Tooltip } from "radix-ui";
import { MessageDemo as Demo } from "../faithful/message.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
