import { Tooltip } from "radix-ui";
import { StackTraceDemo as Demo } from "../faithful/ai-stack-trace.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
