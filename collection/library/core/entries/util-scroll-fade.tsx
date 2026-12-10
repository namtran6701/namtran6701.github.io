import { Tooltip } from "radix-ui";
import { ScrollFadeDemo as Demo } from "../faithful/util-scroll-fade.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
