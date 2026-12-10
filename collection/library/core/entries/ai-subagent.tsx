import { Tooltip } from "radix-ui";
import { SubagentDemo as Demo } from "../faithful/ai-subagent.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
