import type { ReactNode } from "react";
import type { AgentActivityMessages } from "./messages.ts";

export type AgentActivityStatus = "working" | "complete";

export type AgentStepStatus = "pending" | "active" | "complete";

export type AgentTraceKind =
  | "thinking"
  | "message"
  | "read"
  | "write"
  | "run"
  | "tool";

export interface AgentActivityStep {
  id: string;
  type: "step";
  label: ReactNode;
  /** Defaults to `"complete"`. */
  status?: AgentStepStatus;
  meta?: ReactNode;
}

export interface AgentActivityText {
  id: string;
  type: "text";
  content: ReactNode;
}

export interface AgentSearchResult {
  id: string;
  title: ReactNode;
  domain?: ReactNode;
  url?: string;
  icon?: ReactNode;
}

export interface AgentActivitySearch {
  id: string;
  type: "search";
  query: ReactNode;
  results?: AgentSearchResult[];
  /** Results found beyond the ones listed. */
  moreCount?: number;
}

export interface AgentActivityTool {
  id: string;
  type: "tool";
  /** `read`, `edit`, `write` and `run` get their own icon and label; any other action is capitalized. */
  action: "read" | "edit" | "write" | "run" | (string & {});
  target: ReactNode;
  additions?: number;
  deletions?: number;
}

export interface AgentActivityTrace {
  id: string;
  type: "trace";
  kind: AgentTraceKind;
  label: ReactNode;
  detail?: ReactNode;
  icon?: ReactNode;
}

export type AgentActivityItem =
  | AgentActivityStep
  | AgentActivityText
  | AgentActivitySearch
  | AgentActivityTool
  | AgentActivityTrace;

export type AgentActivityContentType = AgentActivityItem["type"] | "mixed";

export interface AgentActivityProps {
  items: AgentActivityItem[];
  /** The label to use while `items` is empty. */
  contentType?: AgentActivityContentType;
  status?: AgentActivityStatus;
  /** Seconds the work took, for the completed summary. */
  duration?: number;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  collapseOnComplete?: boolean;
  activeLabel?: ReactNode;
  summary?: ReactNode;
  renderWorkingStatus?: (state: {
    label: ReactNode;
    duration: number;
  }) => ReactNode;
  renderCompletedStatus?: (state: {
    summary: ReactNode;
    duration: number;
  }) => ReactNode;
  /** Height in pixels the list scrolls within. */
  maxHeight?: number;
  labels?: Partial<AgentActivityMessages>;
  className?: string;
  contentClassName?: string;
}
