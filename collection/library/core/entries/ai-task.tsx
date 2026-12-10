import { Tooltip } from "radix-ui";
import { TaskDemo as Demo } from "../faithful/ai-task.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
