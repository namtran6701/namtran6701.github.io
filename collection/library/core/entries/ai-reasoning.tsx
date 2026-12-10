import { Tooltip } from "radix-ui";
import { ReasoningDemo as Demo } from "../faithful/ai-reasoning.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
