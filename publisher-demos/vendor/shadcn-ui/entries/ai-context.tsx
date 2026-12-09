import { Tooltip } from "radix-ui";
import { ContextDemo as Demo } from "../faithful/ai-context.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
