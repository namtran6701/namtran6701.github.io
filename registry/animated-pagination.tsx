"use client";

// Inspired by https://beui.dev/components/motion/pagination
import { ChevronLeft, ChevronRight } from "lucide-react";
import { LayoutGroup, motion, useReducedMotion } from "motion/react";
import { useId } from "react";
import { twMerge } from "tailwind-merge";

export interface AnimatedPaginationProps {
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  label?: string;
  className?: string;
}

const buttonStyle =
  "relative isolate grid size-11 shrink-0 cursor-pointer place-items-center rounded-xl text-sm tabular-nums text-label hover:bg-fill focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-40";

export function AnimatedPagination({
  page,
  pageCount,
  onPageChange,
  label = "Pagination",
  className,
}: AnimatedPaginationProps) {
  const id = useId();
  const reduceMotion = useReducedMotion();
  if (!Number.isFinite(pageCount) || pageCount < 1) return null;

  const total = Math.floor(pageCount);
  const current = Number.isFinite(page)
    ? Math.max(1, Math.min(total, Math.trunc(page)))
    : 1;
  const firstVisible = Math.max(1, Math.min(current - 1, total - 2));
  const pages = Array.from(
    { length: Math.min(total, 3) },
    (_, index) => firstVisible + index,
  );

  return (
    <nav
      aria-label={label}
      className={twMerge("@container w-full min-w-0", className)}
    >
      <LayoutGroup id={id}>
        <div className="flex items-center justify-between gap-1 rounded-xl border border-separator bg-surface p-1">
          <button
            type="button"
            title="Previous page"
            aria-label="Previous page"
            disabled={current === 1}
            onClick={() => onPageChange(current - 1)}
            className={buttonStyle}
          >
            <ChevronLeft
              size={16}
              aria-hidden="true"
              className="rtl:rotate-180"
            />
          </button>
          <div className="hidden min-w-0 gap-1 @min-[16rem]:flex">
            {pages.map((number) => (
              <button
                key={number}
                type="button"
                aria-label={`Page ${number}`}
                aria-current={number === current ? "page" : undefined}
                onClick={() => {
                  if (number !== current) onPageChange(number);
                }}
                className={twMerge(
                  buttonStyle,
                  number === current && "font-semibold",
                )}
              >
                {number === current && (
                  <motion.span
                    aria-hidden="true"
                    layoutId={reduceMotion ? undefined : "current-page"}
                    className="pointer-events-none absolute inset-0 -z-10 rounded-xl bg-fill"
                    transition={{ type: "spring", duration: 0.24, bounce: 0.1 }}
                  />
                )}
                {number}
              </button>
            ))}
          </div>
          <span className="min-w-0 px-1 text-center text-sm/5 wrap-anywhere text-label @min-[16rem]:hidden">
            Page {current} of {total}
          </span>
          <button
            type="button"
            title="Next page"
            aria-label="Next page"
            disabled={current === total}
            onClick={() => onPageChange(current + 1)}
            className={buttonStyle}
          >
            <ChevronRight
              size={16}
              aria-hidden="true"
              className="rtl:rotate-180"
            />
          </button>
        </div>
      </LayoutGroup>
    </nav>
  );
}
