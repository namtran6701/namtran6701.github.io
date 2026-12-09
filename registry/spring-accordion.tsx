"use client";

// Inspired by https://beui.dev/components/motion/bouncy-accordion
import { ChevronDown } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useId, useState, type ReactNode } from "react";
import { twMerge } from "tailwind-merge";

export interface SpringAccordionItem {
  id: string;
  title: string;
  icon?: ReactNode;
  content: ReactNode;
  disabled?: boolean;
}

export interface SpringAccordionProps {
  items: readonly SpringAccordionItem[];
  value?: string | null;
  defaultValue?: string;
  onValueChange?: (value: string | null) => void;
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  className?: string;
}

const rowSpring = { type: "spring", duration: 0.25, bounce: 0.12 } as const;
const easeOut = [0.22, 1, 0.36, 1] as const;

export function SpringAccordion({
  items,
  value,
  defaultValue,
  onValueChange,
  headingLevel = 3,
  className,
}: SpringAccordionProps) {
  const id = useId();
  const reduceMotion = useReducedMotion();
  const [internalValue, setInternalValue] = useState<string | null>(
    defaultValue ?? null,
  );
  const openId = value === undefined ? internalValue : value;
  const Heading = `h${headingLevel}` as const;

  if (items.length === 0) return null;

  return (
    <ul className={twMerge("grid w-full min-w-0 gap-2", className)}>
      {items.map((item, index) => {
        const open = openId === item.id && !item.disabled;
        const buttonId = `${id}-trigger-${index}`;
        const panelId = `${id}-panel-${index}`;
        return (
          <motion.li
            key={item.id}
            layout={reduceMotion ? false : "position"}
            transition={rowSpring}
            className="min-w-0 rounded-xl border border-separator bg-surface"
          >
            <Heading>
              <button
                id={buttonId}
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                disabled={item.disabled}
                onClick={() => {
                  const next = open ? null : item.id;
                  if (value === undefined) setInternalValue(next);
                  onValueChange?.(next);
                }}
                className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 py-2 text-start text-sm/5 font-medium text-label enabled:cursor-pointer enabled:hover:bg-fill/55 enabled:active:bg-fill aria-expanded:font-semibold disabled:opacity-60 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
              >
                {item.icon && (
                  <span
                    aria-hidden="true"
                    className="grid size-8 shrink-0 place-items-center rounded-lg bg-fill text-label [&>svg]:size-4"
                  >
                    {item.icon}
                  </span>
                )}
                <span className="min-w-0 flex-1 wrap-anywhere">
                  {item.title}
                </span>
                <ChevronDown
                  size={16}
                  aria-hidden="true"
                  className={twMerge(
                    "shrink-0 text-secondary-label transition-transform duration-200 ease-out motion-reduce:transition-none",
                    open && "rotate-180",
                  )}
                />
              </button>
            </Heading>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!open}
            >
              <motion.div
                initial={false}
                animate={{
                  opacity: reduceMotion || open ? 1 : 0,
                  y: reduceMotion || open ? 0 : -4,
                }}
                transition={{
                  duration: reduceMotion || !open ? 0 : 0.2,
                  ease: easeOut,
                }}
                className="px-3 pt-1 pb-4 text-sm/5 wrap-anywhere text-secondary-label"
              >
                {item.content}
              </motion.div>
            </div>
          </motion.li>
        );
      })}
    </ul>
  );
}
