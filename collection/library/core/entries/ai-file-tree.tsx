import { Tooltip } from "radix-ui";
import { FileTreeDemo as Demo } from "../faithful/ai-file-tree.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
