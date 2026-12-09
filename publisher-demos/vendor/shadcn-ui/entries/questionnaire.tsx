import { Tooltip } from "radix-ui";
import { QuestionnaireDemo as Demo } from "../faithful/questionnaire.tsx";

export default function Preview() {
  return <Tooltip.Provider><Demo /></Tooltip.Provider>;
}
