import { Tooltip } from "radix-ui";
import { ChainOfThoughtDemo as Demo } from "../faithful/ai-chain-of-thought.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
