"use client";

// Inspired by https://beui.dev/components/blocks/expandable-tabs
import { motion, useReducedMotion } from "motion/react";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { twMerge } from "tailwind-merge";

export interface ExpandableTabsItem {
  id: string;
  label: string;
  icon: ReactNode;
  content: ReactNode;
}

export interface ExpandableTabsProps {
  items: readonly ExpandableTabsItem[];
  label?: string;
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
  className?: string;
}

const shellSpring = { type: "spring", duration: 0.36, bounce: 0.08 } as const;
const tabSpring = { type: "spring", duration: 0.24, bounce: 0.1 } as const;
const easeOut = [0.22, 1, 0.36, 1] as const;

export function ExpandableTabs({
  items,
  label = "Quick panels",
  value,
  defaultValue = null,
  onValueChange,
  className,
}: ExpandableTabsProps) {
  const id = useId();
  const reduceMotion = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const [internalValue, setInternalValue] = useState(defaultValue);
  const requestedId = value === undefined ? internalValue : value;
  const activeId = items.find((item) => item.id === requestedId)?.id ?? null;
  const select = useCallback(
    (next: string | null) => {
      if (value === undefined) setInternalValue(next);
      onValueChange?.(next);
    },
    [value, onValueChange],
  );

  useEffect(() => {
    if (activeId === null) return;

    function closeOnOutsideClick(event: MouseEvent) {
      if (!root.current || event.composedPath().includes(root.current)) return;
      select(null);
    }

    // Wait for the click so collapsing the panel cannot move its target mid-press.
    document.addEventListener("click", closeOnOutsideClick, true);
    return () =>
      document.removeEventListener("click", closeOnOutsideClick, true);
  }, [activeId, select]);

  if (items.length === 0) return null;

  return (
    <div
      ref={root}
      className={twMerge(
        "relative isolate grid w-fit min-w-0 max-w-full p-1 text-label",
        className,
      )}
      onKeyDown={(event) => {
        if (
          event.key !== "Escape" ||
          event.defaultPrevented ||
          activeId === null
        )
          return;
        event.preventDefault();
        event.stopPropagation();
        const trigger = root.current?.querySelector<HTMLButtonElement>(
          'button[data-expandable-tab][aria-expanded="true"]',
        );
        trigger?.focus({ preventScroll: true });
        select(null);
      }}
    >
      <motion.div
        aria-hidden="true"
        layout={!reduceMotion}
        transition={shellSpring}
        style={{ borderRadius: 24 }}
        className="pointer-events-none absolute inset-0 -z-10 border border-separator bg-surface shadow-sm"
      />
      <div
        role="group"
        aria-label={label}
        className="row-start-2 flex min-w-0 flex-wrap items-center justify-center gap-1"
        onKeyDown={(event) => {
          if (event.defaultPrevented) return;
          const buttons = Array.from(
            event.currentTarget.querySelectorAll<HTMLButtonElement>(
              "button[data-expandable-tab]",
            ),
          );
          const current = buttons.findIndex(
            (button) => button === event.target,
          );
          if (current < 0) return;

          const rtl = getComputedStyle(event.currentTarget).direction === "rtl";
          const nextKey = rtl ? "ArrowLeft" : "ArrowRight";
          const previousKey = rtl ? "ArrowRight" : "ArrowLeft";
          let next: number;

          if (event.key === nextKey) next = (current + 1) % buttons.length;
          else if (event.key === previousKey)
            next = (current - 1 + buttons.length) % buttons.length;
          else if (event.key === "Home") next = 0;
          else if (event.key === "End") next = buttons.length - 1;
          else return;

          event.preventDefault();
          buttons[next]?.focus();
        }}
      >
        {items.map((item, index) => {
          const open = item.id === activeId;
          return (
            <motion.button
              key={item.id}
              id={`${id}-control-${index}`}
              type="button"
              data-expandable-tab=""
              layout={reduceMotion ? false : "position"}
              transition={tabSpring}
              aria-label={item.label}
              aria-expanded={open}
              aria-controls={`${id}-panel-${index}`}
              title={open ? undefined : item.label}
              onClick={(event) => {
                event.currentTarget.focus({ preventScroll: true });
                select(open ? null : item.id);
              }}
              className={twMerge(
                "relative isolate inline-flex min-h-11 min-w-11 max-w-full cursor-pointer items-center justify-center gap-2 rounded-full px-3 text-sm/5 text-secondary-label hover:text-label active:bg-fill focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent",
                open && "pe-4 font-semibold text-label",
              )}
            >
              <motion.span
                aria-hidden="true"
                layout={!reduceMotion}
                style={{ borderRadius: 999 }}
                className={twMerge(
                  "pointer-events-none absolute inset-0 -z-10",
                  open && "bg-fill",
                )}
              />
              <span
                aria-hidden="true"
                className="grid size-4 shrink-0 place-items-center [&>svg]:size-4"
              >
                {item.icon}
              </span>
              {open && (
                <motion.span
                  aria-hidden="true"
                  initial={reduceMotion ? false : { opacity: 0, x: -4 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.18, ease: easeOut }}
                  className="min-w-0 truncate"
                >
                  {item.label}
                </motion.span>
              )}
            </motion.button>
          );
        })}
      </div>
      {items.map((item, index) => {
        const open = item.id === activeId;
        return (
          <div
            key={item.id}
            id={`${id}-panel-${index}`}
            role="region"
            aria-labelledby={`${id}-control-${index}`}
            hidden={!open}
            className="row-start-1 min-w-0 max-w-full px-3 pt-3 pb-2 wrap-anywhere"
          >
            <motion.div
              initial={false}
              animate={{
                opacity: reduceMotion || open ? 1 : 0,
                y: reduceMotion || open ? 0 : 4,
              }}
              transition={{
                duration: reduceMotion || !open ? 0 : 0.22,
                ease: easeOut,
              }}
            >
              {item.content}
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
