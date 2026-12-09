"use client";

import { motion, useReducedMotion } from "motion/react";
import { useId, type ReactNode } from "react";
import { actionClass } from "./app-controls";

export interface WorkflowStep {
  id: string;
  label: string;
  content: ReactNode;
}

export function WorkflowStepper({
  label,
  steps,
  step,
  onStepChange,
  onComplete,
  canContinue = true,
  completeLabel = "Complete",
}: {
  label: string;
  steps: readonly WorkflowStep[];
  step: number;
  onStepChange: (step: number) => void;
  onComplete: () => void;
  canContinue?: boolean;
  completeLabel?: string;
}) {
  const id = useId();
  const reduce = useReducedMotion();
  if (!steps.length) return null;
  const current = Number.isFinite(step)
    ? Math.min(steps.length - 1, Math.max(0, Math.trunc(step)))
    : 0;
  const last = current === steps.length - 1;
  return (
    <section
      aria-label={label}
      className="grid w-full min-w-0 gap-3 text-label"
    >
      <ol
        aria-label="Progress"
        className="flex min-w-0 flex-wrap items-center gap-1"
      >
        {steps.map((item, index) => (
          <li
            key={item.id}
            aria-current={current === index ? "step" : undefined}
            className={
              "flex min-w-0 items-center gap-1.5 rounded-lg px-1.5 py-1 text-xs/4 wrap-anywhere " +
              (current === index
                ? "bg-fill font-semibold"
                : "text-secondary-label")
            }
          >
            <span className="tabular-nums">{index + 1}.</span>
            {item.label}
          </li>
        ))}
      </ol>
      <span role="status" className="sr-only">
        Step {current + 1} of {steps.length}: {steps[current].label}
      </span>
      {steps.map((item, index) => (
        <div
          key={item.id}
          hidden={index !== current}
          role="region"
          aria-labelledby={id + "-" + index}
        >
          <motion.div
            initial={false}
            animate={{
              opacity: reduce || index === current ? 1 : 0,
              x: reduce || index === current ? 0 : 5,
            }}
            transition={{ duration: reduce || index !== current ? 0 : 0.18 }}
          >
            <h3 id={id + "-" + index} className="text-sm/5 font-semibold">
              {item.label}
            </h3>
            <div className="mt-2">{item.content}</div>
          </motion.div>
        </div>
      ))}
      <div className="flex flex-wrap justify-between gap-2">
        <button
          type="button"
          disabled={current === 0}
          onClick={() => onStepChange(current - 1)}
          className={actionClass}
        >
          Back
        </button>
        <button
          type="button"
          disabled={!canContinue}
          onClick={last ? onComplete : () => onStepChange(current + 1)}
          className={actionClass + " font-semibold"}
        >
          {last ? completeLabel : "Continue"}
        </button>
      </div>
    </section>
  );
}
