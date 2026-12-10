import { Tooltip } from "radix-ui";
import { TestResultsDemo as Demo } from "../faithful/ai-test-results.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
