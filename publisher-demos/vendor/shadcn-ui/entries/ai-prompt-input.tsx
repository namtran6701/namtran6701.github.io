import { Tooltip } from "radix-ui";
import { PromptInputDemo as Demo } from "../faithful/ai-prompt-input.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
