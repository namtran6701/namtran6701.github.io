import { Tooltip } from "radix-ui";
import { SourcesDemo as Demo } from "../faithful/ai-sources.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
