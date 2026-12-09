import { Tooltip } from "radix-ui";
import { SuggestionDemo as Demo } from "../faithful/ai-suggestion.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
