import { Tooltip } from "radix-ui";
import { QueueDemo as Demo } from "../faithful/ai-queue.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
