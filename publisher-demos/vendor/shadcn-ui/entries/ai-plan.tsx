import { Tooltip } from "radix-ui";
import { PlanDemo as Demo } from "../faithful/ai-plan.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
