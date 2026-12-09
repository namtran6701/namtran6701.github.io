import { Tooltip } from "radix-ui";
import { TerminalDemo as Demo } from "../faithful/ai-terminal.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
