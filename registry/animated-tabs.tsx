"use client";

// Inspired by https://beui.dev/components/motion/tabs
import { LayoutGroup, motion, useReducedMotion } from "motion/react";
import { useId, useState, type KeyboardEvent, type ReactNode } from "react";
import { twMerge } from "tailwind-merge";

export interface AnimatedTab {
  id: string;
  label: string;
  content: ReactNode;
  disabled?: boolean;
}

export interface AnimatedTabsProps {
  label: string;
  items: readonly AnimatedTab[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  className?: string;
}

export function AnimatedTabs({
  label,
  items,
  value,
  defaultValue,
  onValueChange,
  className,
}: AnimatedTabsProps) {
  const id = useId();
  const reduceMotion = useReducedMotion();
  const [internalValue, setInternalValue] = useState(defaultValue);
  const enabled = items.filter((item) => !item.disabled);
  const active =
    enabled.find((item) => item.id === (value ?? internalValue)) ?? enabled[0];
  if (!items.length) return null;

  function select(item: AnimatedTab) {
    if (item === active) return;
    if (value === undefined) setInternalValue(item.id);
    onValueChange?.(item.id);
  }

  function navigate(
    event: KeyboardEvent<HTMLButtonElement>,
    item: AnimatedTab,
  ) {
    const position = enabled.indexOf(item);
    const rtl = getComputedStyle(event.currentTarget).direction === "rtl";
    let next: AnimatedTab;
    if (event.key === "Home") next = enabled[0];
    else if (event.key === "End") next = enabled[enabled.length - 1];
    else if (event.key === (rtl ? "ArrowLeft" : "ArrowRight"))
      next = enabled[(position + 1) % enabled.length];
    else if (event.key === (rtl ? "ArrowRight" : "ArrowLeft"))
      next = enabled[(position - 1 + enabled.length) % enabled.length];
    else return;
    event.preventDefault();
    document.getElementById(`${id}-tab-${items.indexOf(next)}`)?.focus();
    select(next);
  }

  return (
    <div className={twMerge("w-full min-w-0", className)}>
      <LayoutGroup id={id}>
        <div
          role="tablist"
          aria-label={label}
          className="flex flex-wrap gap-1 rounded-xl bg-fill p-1"
        >
          {items.map((item, index) => (
            <button
              key={item.id}
              id={`${id}-tab-${index}`}
              type="button"
              role="tab"
              aria-selected={item === active}
              aria-controls={`${id}-panel-${index}`}
              tabIndex={item === active ? 0 : -1}
              disabled={item.disabled}
              onClick={() => select(item)}
              onKeyDown={(event) => navigate(event, item)}
              className="relative isolate min-h-11 min-w-11 flex-1 cursor-pointer rounded-lg px-3 py-2 text-sm/5 wrap-anywhere text-secondary-label hover:text-label aria-selected:font-semibold aria-selected:text-label focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50"
            >
              {item === active && (
                <motion.span
                  aria-hidden="true"
                  layoutId={reduceMotion ? undefined : "active-tab"}
                  className="pointer-events-none absolute inset-0 -z-10 rounded-lg border border-separator bg-surface shadow-sm"
                  transition={{ type: "spring", duration: 0.24, bounce: 0.1 }}
                />
              )}
              {item.label}
            </button>
          ))}
        </div>
      </LayoutGroup>
      {items.map((item, index) => (
        <div
          key={item.id}
          id={`${id}-panel-${index}`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${index}`}
          tabIndex={0}
          hidden={active !== item}
          className="mt-3 rounded-xl outline-accent focus-visible:outline-2"
        >
          {item.content}
        </div>
      ))}
    </div>
  );
}
