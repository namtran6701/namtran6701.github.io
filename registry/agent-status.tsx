"use client";

import { CircleCheck } from "lucide-react";
import { ThinkingOrb } from "thinking-orbs";
import { twMerge } from "tailwind-merge";

const statusLabels = {
  searching: "Searching records",
  working: "Processing request",
  composing: "Drafting response",
  complete: "Response ready",
} as const;

export type AgentStatusStage = keyof typeof statusLabels;

export interface AgentStatusProps {
  stage: AgentStatusStage;
  label?: string;
  className?: string;
}

export function AgentStatus({ stage, label, className }: AgentStatusProps) {
  return (
    <div
      role="status"
      aria-atomic="true"
      className={twMerge(
        "flex min-w-0 items-center gap-2 rounded-xl border border-separator bg-canvas px-2 py-1 text-label",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="grid size-16 shrink-0 place-items-center"
      >
        {stage === "complete" ? (
          <CircleCheck size={24} className="text-success" />
        ) : (
          <ThinkingOrb state={stage} size={64} />
        )}
      </span>
      <span className="min-w-0 flex-1 text-sm/5 font-medium wrap-anywhere">
        {label ?? statusLabels[stage]}
      </span>
    </div>
  );
}
