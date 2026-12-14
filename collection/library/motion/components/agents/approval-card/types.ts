import type { ReactNode } from "react";
import type { ApprovalCardMessages } from "./messages.ts";

export type ApprovalCardStatus =
  | "pending"
  | "submitting"
  | "approved"
  | "rejected"
  | "changes-requested"
  | "answered";

export interface ApprovalCardOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

export interface ApprovalCardQuestion {
  id: string;
  title?: string;
  description?: ReactNode;
  options?: ApprovalCardOption[];
  /** Checkboxes instead of radios. */
  multiple?: boolean;
  /** Adds a free-text field. */
  allowCustom?: boolean;
  customPlaceholder?: string;
  /** Set `false` to stay on a single-choice question after it is answered. */
  autoAdvance?: boolean;
}

export interface ApprovalCardAnswer {
  selected: string[];
  custom?: string;
}

/** Answers keyed by question id. */
export type ApprovalCardAnswers = Record<string, ApprovalCardAnswer>;

export interface ApprovalCardProps {
  title?: string;
  description?: ReactNode;
  children?: ReactNode;
  questions?: ApprovalCardQuestion[];
  status?: ApprovalCardStatus;
  answers?: ApprovalCardAnswers;
  defaultAnswers?: ApprovalCardAnswers;
  onAnswersChange?: (answers: ApprovalCardAnswers) => void;
  step?: number;
  defaultStep?: number;
  onStepChange?: (step: number) => void;
  onSubmit?: (answers: ApprovalCardAnswers) => void;
  onApprove?: () => void;
  onReject?: () => void;
  onRequestChanges?: () => void;
  onDismiss?: () => void;
  approveLabel?: ReactNode;
  submitLabel?: ReactNode;
  /** Shown once the card is resolved. Defaults to the status label. */
  result?: ReactNode;
  labels?: Partial<ApprovalCardMessages>;
  className?: string;
}
