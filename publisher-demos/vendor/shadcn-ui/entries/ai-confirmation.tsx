import { Tooltip } from "radix-ui";
import { ConfirmationDemo as Demo } from "../faithful/ai-confirmation.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
