import { Tooltip } from "radix-ui";
import { ChatDemo as Demo } from "../faithful/ai-chat.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
