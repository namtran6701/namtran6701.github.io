import { Tooltip } from "radix-ui";
import { CheckpointDemo as Demo } from "../faithful/ai-checkpoint.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
