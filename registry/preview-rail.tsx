"use client";

// Inspired by https://beui.dev/components/motion/preview-rail
import { motion, useReducedMotion } from "motion/react";
import { useId, useState, type MouseEvent } from "react";
import { twMerge } from "tailwind-merge";

export interface PreviewRailItem {
  id: string;
  href: string;
  label: string;
  description: string;
}

export interface PreviewRailProps {
  items: readonly PreviewRailItem[];
  label: string;
  activeId?: string;
  onNavigate?: (
    event: MouseEvent<HTMLAnchorElement>,
    item: PreviewRailItem,
  ) => void;
  className?: string;
}

const tickSpring = { type: "spring", duration: 0.22, bounce: 0.12 } as const;
const easeOut = [0.22, 1, 0.36, 1] as const;

export function PreviewRail({
  items,
  label,
  activeId,
  onNavigate,
  className,
}: PreviewRailProps) {
  const id = useId();
  const reduceMotion = useReducedMotion();
  const [hoveredId, setHoveredId] = useState<string>();
  const [focusedId, setFocusedId] = useState<string>();
  const preview =
    items.find((item) => item.id === hoveredId) ??
    items.find((item) => item.id === focusedId) ??
    items.find((item) => item.id === activeId) ??
    items[0];
  if (!preview) return null;

  const previewIndex = items.indexOf(preview);

  return (
    <div
      className={twMerge("@container w-full min-w-0", className)}
      onPointerLeave={() => setHoveredId(undefined)}
    >
      <div className="grid items-start gap-3 @min-[20rem]:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <nav aria-label={label}>
          <ul className="grid gap-1">
            {items.map((item, index) => {
              const current = item.id === activeId;
              const highlighted = item === preview;
              const tickScale = Math.max(
                0.25,
                1 - Math.abs(previewIndex - index) * 0.32,
              );
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    aria-current={current ? "page" : undefined}
                    aria-describedby={`${id}-${index}`}
                    onPointerEnter={(event) => {
                      if (event.pointerType === "mouse") setHoveredId(item.id);
                    }}
                    onFocus={(event) => {
                      if (!event.currentTarget.matches(":focus-visible"))
                        return;
                      setHoveredId(undefined);
                      setFocusedId(item.id);
                    }}
                    onBlur={() => setFocusedId(undefined)}
                    onClick={(event) => onNavigate?.(event, item)}
                    className={twMerge(
                      "flex min-h-11 min-w-11 items-center gap-2 rounded-xl px-3 py-2 text-sm/5 text-label hover:underline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent",
                      highlighted && "bg-fill",
                      current && "font-semibold",
                    )}
                  >
                    <motion.span
                      aria-hidden="true"
                      initial={false}
                      animate={{ scaleX: tickScale }}
                      transition={reduceMotion ? { duration: 0 } : tickSpring}
                      className="h-0.5 w-4 shrink-0 origin-left rounded-full bg-current rtl:origin-right"
                    />
                    <span className="min-w-0 wrap-anywhere">{item.label}</span>
                  </a>
                  <span hidden id={`${id}-${index}`}>
                    {item.description}
                  </span>
                </li>
              );
            })}
          </ul>
        </nav>
        <div
          aria-hidden="true"
          className="grid min-w-0 self-stretch rounded-[1.25rem] border border-separator bg-surface p-4 wrap-anywhere"
        >
          {items.map((item) => {
            const visible = item === preview;
            return (
              <div
                key={item.id}
                className="col-start-1 row-start-1"
                style={{ visibility: visible ? "visible" : "hidden" }}
              >
                <motion.div
                  initial={false}
                  animate={{
                    opacity: reduceMotion || visible ? 1 : 0,
                    x: reduceMotion || visible ? 0 : -4,
                  }}
                  transition={{
                    duration: reduceMotion || !visible ? 0 : 0.16,
                    ease: easeOut,
                  }}
                >
                  <p className="text-[1.0625rem]/6 font-semibold text-label">
                    {item.label}
                  </p>
                  <p className="mt-1 text-sm/5 text-secondary-label">
                    {item.description}
                  </p>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
