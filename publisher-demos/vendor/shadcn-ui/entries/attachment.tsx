import { Tooltip } from "radix-ui";
import { AttachmentDemo as Demo } from "../faithful/attachment.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
