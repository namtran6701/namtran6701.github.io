import { Tooltip } from "radix-ui";
import Demo from "../faithful/sidebar.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
