"use client";

import { CheckCircle2, Circle, CircleX, Clock3, Minus } from "lucide-react";
import { useId } from "react";

const states = {
  pending: { label: "Pending", Icon: Circle, style: "text-secondary-label" },
  running: { label: "Running", Icon: Clock3, style: "text-info" },
  passed: { label: "Passed", Icon: CheckCircle2, style: "text-success" },
  failed: { label: "Failed", Icon: CircleX, style: "text-destructive" },
  skipped: { label: "Skipped", Icon: Minus, style: "text-secondary-label" },
};

export interface DeploymentStep {
  id: string;
  label: string;
  detail?: string;
  status: keyof typeof states;
}

export interface DeploymentChecklistProps {
  title: string;
  steps: readonly DeploymentStep[];
  action?: { label: string; onClick: () => void; disabled?: boolean };
}

export function DeploymentChecklist({
  title,
  steps,
  action,
}: DeploymentChecklistProps) {
  const id = useId();
  const resolved = steps.filter(
    (step) => step.status !== "pending" && step.status !== "running",
  ).length;
  const failed = steps.filter((step) => step.status === "failed").length;

  return (
    <section
      aria-labelledby={id}
      className="grid w-full min-w-0 gap-3 text-label"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-3">
        <h3 id={id} className="text-sm/5 font-semibold wrap-anywhere">
          {title}
        </h3>
        {steps.length > 0 && (
          <p role="status" className="text-xs/4 text-secondary-label">
            {resolved} of {steps.length} finished
            {failed > 0 && " · " + failed + " failed"}
          </p>
        )}
      </div>
      {steps.length ? (
        <ol className="divide-y divide-separator rounded-xl border border-separator bg-canvas px-3">
          {steps.map((step) => {
            const { label, Icon, style } = states[step.status];
            return (
              <li
                key={step.id}
                className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-2 py-2"
              >
                <Icon
                  size={16}
                  aria-hidden="true"
                  className={"mt-0.5 " + style}
                />
                <div className="min-w-0 wrap-anywhere">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                    <p className="text-sm/5 font-medium">{step.label}</p>
                    <span className="text-xs/4 text-secondary-label">
                      {label}
                    </span>
                  </div>
                  {step.detail && (
                    <p className="text-xs/4 text-secondary-label">
                      {step.detail}
                    </p>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      ) : (
        <p className="text-sm/5 text-secondary-label">
          No steps have been configured.
        </p>
      )}
      {action && (
        <button
          type="button"
          onClick={action.onClick}
          disabled={action.disabled}
          className="min-h-11 justify-self-start rounded-xl border border-separator bg-surface px-3 py-2 text-sm/5 font-medium text-label enabled:cursor-pointer enabled:hover:bg-fill focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent disabled:opacity-50"
        >
          {action.label}
        </button>
      )}
    </section>
  );
}
