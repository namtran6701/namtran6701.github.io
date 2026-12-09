"use client";

import { X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { actionClass } from "./app-controls";

export function BulkActionBar({
  count,
  onClear,
  children,
}: {
  count: number;
  onClear: () => void;
  children: ReactNode;
}) {
  const reduce = useReducedMotion();
  return (
    <div className="min-w-0">
      <span role="status" className="sr-only">
        {count > 0 ? count + " selected" : "Nothing selected"}
      </span>
      {count > 0 && (
        <motion.div
          initial={reduce ? false : { y: 6, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          role="group"
          aria-label="Bulk actions"
          className="flex flex-wrap items-center gap-2 rounded-xl border border-separator bg-surface p-2 text-label"
        >
          <span
            aria-hidden="true"
            className="me-auto px-1 text-sm/5 font-medium"
          >
            {count} selected
          </span>
          {children}
          <button
            type="button"
            title="Clear selection"
            aria-label="Clear selection"
            onClick={onClear}
            className={actionClass}
          >
            <X size={16} aria-hidden="true" />
          </button>
        </motion.div>
      )}
    </div>
  );
}
