import { Tooltip } from "radix-ui";
import Demo from "../registry/new-york-v4/examples/input-otp-demo.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
