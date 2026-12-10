import { Tooltip } from "radix-ui";
import { ToolDemo as Demo } from "../faithful/ai-tool.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
