import { Tooltip } from "radix-ui";
import { TraceDemo as Demo } from "../faithful/trace.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
