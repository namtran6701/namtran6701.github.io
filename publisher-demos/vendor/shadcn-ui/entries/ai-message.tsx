import { Tooltip } from "radix-ui";
import { MessagePattern as Demo } from "../faithful/ai-message.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
