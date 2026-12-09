import { Tooltip } from "radix-ui";
import { CodeBlockDemo as Demo } from "../faithful/code-block.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
