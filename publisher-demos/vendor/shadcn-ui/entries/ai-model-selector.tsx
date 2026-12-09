import { Tooltip } from "radix-ui";
import { ModelSelectorDemo as Demo } from "../faithful/ai-model-selector.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
