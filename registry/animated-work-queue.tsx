"use client";

import { LayoutGroup, motion, useReducedMotion } from "motion/react";
import { useId } from "react";

export interface WorkQueueItem {
  id: string;
  label: string;
  detail?: string;
}

export function AnimatedWorkQueue({
  label,
  items,
  value,
  onValueChange,
}: {
  label: string;
  items: readonly WorkQueueItem[];
  value?: string;
  onValueChange: (id: string) => void;
}) {
  const id = useId();
  const reduce = useReducedMotion();
  if (!items.length)
    return (
      <p className="text-sm/5 text-secondary-label">The queue is empty.</p>
    );
  return (
    <LayoutGroup id={id}>
      <ul aria-label={label} className="grid w-full min-w-0 gap-1">
        {items.map((item, index) => (
          <li key={item.id}>
            <button
              id={id + "-" + index}
              type="button"
              aria-pressed={value === item.id}
              onClick={() => onValueChange(item.id)}
              onKeyDown={(event) => {
                if (event.key !== "ArrowDown" && event.key !== "ArrowUp")
                  return;
                event.preventDefault();
                const next =
                  (index +
                    (event.key === "ArrowDown" ? 1 : -1) +
                    items.length) %
                  items.length;
                document.getElementById(id + "-" + next)?.focus();
              }}
              className="relative isolate grid min-h-11 w-full min-w-0 cursor-pointer gap-0.5 rounded-lg px-3 py-2 text-start text-sm/5 wrap-anywhere text-label hover:bg-canvas aria-pressed:font-semibold focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
            >
              {value === item.id && (
                <motion.span
                  aria-hidden="true"
                  layoutId={reduce ? undefined : "current-item"}
                  transition={{ type: "spring", duration: 0.24, bounce: 0.1 }}
                  className="absolute inset-0 -z-10 rounded-lg bg-fill"
                />
              )}
              {item.label}
              {item.detail && (
                <span className="text-xs/4 font-normal text-secondary-label">
                  {item.detail}
                </span>
              )}
            </button>
          </li>
        ))}
      </ul>
    </LayoutGroup>
  );
}
