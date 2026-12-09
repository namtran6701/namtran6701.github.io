"use client";

import { PanelLeft } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useId, useState, type MouseEvent, type ReactNode } from "react";
import { actionClass } from "./app-controls";

export interface SidebarDestination {
  id: string;
  label: string;
  href: string;
  icon: ReactNode;
}

export function WorkspaceSidebar({
  label,
  items,
  current,
  onNavigate,
}: {
  label: string;
  items: readonly SidebarDestination[];
  current?: string;
  onNavigate?: (
    event: MouseEvent<HTMLAnchorElement>,
    item: SidebarDestination,
  ) => void;
}) {
  const id = useId();
  const reduce = useReducedMotion();
  const [collapsed, setCollapsed] = useState(false);
  if (!items.length) return null;
  return (
    <nav
      aria-label={label}
      className="w-fit max-w-full min-w-0 rounded-xl border border-separator bg-surface p-2 text-label"
    >
      <button
        type="button"
        title={collapsed ? "Expand navigation" : "Collapse navigation"}
        aria-label={collapsed ? "Expand navigation" : "Collapse navigation"}
        aria-expanded={!collapsed}
        aria-controls={id}
        onClick={() => setCollapsed(!collapsed)}
        className={actionClass}
      >
        <PanelLeft size={16} aria-hidden="true" />
      </button>
      <ul id={id} className="mt-2 grid gap-1">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={item.href}
              aria-label={collapsed ? item.label : undefined}
              title={collapsed ? item.label : undefined}
              aria-current={current === item.id ? "page" : undefined}
              onClick={(event) => onNavigate?.(event, item)}
              className="flex min-h-11 min-w-11 items-center gap-2 rounded-lg px-2 py-1 text-sm/5 text-label hover:bg-fill aria-[current=page]:bg-fill aria-[current=page]:font-semibold focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
            >
              <span
                className="grid w-7 shrink-0 place-items-center [&>svg]:size-4"
                aria-hidden="true"
              >
                {item.icon}
              </span>
              {!collapsed && (
                <motion.span
                  initial={reduce ? false : { x: -4, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.18 }}
                  className="min-w-0 wrap-anywhere"
                >
                  {item.label}
                </motion.span>
              )}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
