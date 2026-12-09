import { useState, type ReactNode } from "react";
import {
  AgentStatus,
  type AgentStatusStage,
} from "../../registry/agent-status";
import { AppPreview } from "./AppPreviewSurface";

const stages = [
  { stage: "searching", action: "Search", label: "Searching reports" },
  { stage: "composing", action: "Draft", label: "Drafting a summary" },
  { stage: "complete", action: "Done", label: "Summary ready" },
] satisfies { stage: AgentStatusStage; action: string; label: string }[];

function AgentStatusPreview() {
  const [current, setCurrent] = useState(stages[0]);
  return (
    <AppPreview>
      <p className="mb-2 text-sm/5 font-semibold">Report assistant</p>
      <AgentStatus stage={current.stage} label={current.label} />
      <div
        role="group"
        aria-label="Preview assistant stages"
        className="mt-3 flex flex-wrap gap-1"
      >
        {stages.map((step) => (
          <button
            key={step.stage}
            type="button"
            aria-pressed={step.stage === current.stage}
            onClick={() => setCurrent(step)}
            className="min-h-11 min-w-11 flex-1 cursor-pointer rounded-lg border border-separator bg-surface px-2 text-sm/5 text-label hover:bg-fill aria-pressed:bg-fill aria-pressed:font-semibold focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
          >
            {step.action}
          </button>
        ))}
      </div>
    </AppPreview>
  );
}

export const librariesDevPreviews: Record<string, ReactNode> = {
  "agent-status": <AgentStatusPreview />,
};
