"use client";

// Inspired by https://beui.dev/components/motion/breadcrumb
import { ChevronRight, Ellipsis } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { twMerge } from "tailwind-merge";

export interface BreadcrumbLink {
  label: string;
  href: string;
}

export interface AnimatedBreadcrumbProps {
  ancestors: readonly BreadcrumbLink[];
  current: string;
  collapseLabel?: string;
  label?: string;
  className?: string;
}

const linkStyle =
  "inline-flex min-h-11 min-w-11 items-center rounded-lg px-2 py-1 text-sm/5 wrap-anywhere text-secondary-label underline-offset-4 hover:bg-fill hover:text-label hover:underline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent";

function Divider() {
  return (
    <ChevronRight
      size={14}
      aria-hidden="true"
      className="shrink-0 text-secondary-label rtl:rotate-180"
    />
  );
}

export function AnimatedBreadcrumb({
  ancestors,
  current,
  collapseLabel = "Show parent pages",
  label = "Breadcrumb",
  className,
}: AnimatedBreadcrumbProps) {
  const reduceMotion = useReducedMotion();
  const compact = ancestors.length > 2;

  return (
    <nav aria-label={label} className={twMerge("w-full min-w-0", className)}>
      <ol className="flex flex-wrap items-center gap-x-1">
        {(compact ? ancestors.slice(0, 1) : ancestors).map((link) => (
          <li
            key={link.href}
            className="flex min-w-0 max-w-full items-center gap-1"
          >
            <a href={link.href} className={linkStyle}>
              {link.label}
            </a>
            <Divider />
          </li>
        ))}
        {compact && (
          <li className="flex items-center gap-1">
            <details
              className="relative"
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget))
                  event.currentTarget.open = false;
              }}
              onKeyDown={(event) => {
                if (event.key !== "Escape" || !event.currentTarget.open) return;
                event.preventDefault();
                event.stopPropagation();
                event.currentTarget.open = false;
                event.currentTarget.querySelector("summary")?.focus();
              }}
            >
              <summary
                title={collapseLabel}
                aria-label={collapseLabel}
                className="grid size-11 cursor-pointer list-none place-items-center rounded-lg bg-fill text-label focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent [&::-webkit-details-marker]:hidden"
              >
                <Ellipsis size={16} aria-hidden="true" />
              </summary>
              <ul className="absolute start-0 top-full z-10 mt-1 grid w-max max-w-40 rounded-xl border border-separator bg-surface p-1 shadow-sm">
                {ancestors.slice(1).map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className={twMerge(linkStyle, "w-full")}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
            <Divider />
          </li>
        )}
        <motion.li
          key={current}
          aria-current="page"
          initial={reduceMotion ? false : { opacity: 0, x: -4 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.17, ease: "easeOut" }}
          className="min-w-0 max-w-full px-2 py-1 text-sm/5 font-semibold wrap-anywhere text-label"
        >
          {current}
        </motion.li>
      </ol>
    </nav>
  );
}
