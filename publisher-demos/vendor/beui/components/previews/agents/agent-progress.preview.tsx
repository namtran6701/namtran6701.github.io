// @ts-nocheck
"use client";

import { AgentProgress } from "../../agents/loading-states/agent-progress.tsx";

export function AgentProgressPreview() {
  return (
    <AgentProgress
      label="Churning"
      initialSeconds={151.6}
      className="text-base"
    />
  );
}
