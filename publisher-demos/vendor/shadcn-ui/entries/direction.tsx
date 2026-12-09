import { Tooltip } from "radix-ui";
import { CardRtl as Demo } from "../faithful/direction.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
