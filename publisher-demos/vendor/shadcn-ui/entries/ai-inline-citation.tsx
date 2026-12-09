import { Tooltip } from "radix-ui";
import { InlineCitationDemo as Demo } from "../faithful/ai-inline-citation.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
