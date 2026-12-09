import { Tooltip } from "radix-ui";
import Demo from "../registry/new-york-v4/blocks/dashboard-01/page.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
