"use client";

import { Moon, Sun } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { actionClass } from "./app-controls";

export function AppThemeToggle({
  mode,
  onModeChange,
}: {
  mode: "light" | "dark";
  onModeChange: (mode: "light" | "dark") => void;
}) {
  const reduce = useReducedMotion();
  const next = mode === "dark" ? "light" : "dark";
  const Icon = next === "light" ? Sun : Moon;
  return (
    <button
      type="button"
      title={"Switch to " + next + " mode"}
      aria-label={"Switch to " + next + " mode"}
      onClick={() => onModeChange(next)}
      className={actionClass}
    >
      <motion.span
        key={mode}
        initial={reduce ? false : { rotate: -16, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        transition={{ duration: 0.2 }}
      >
        <Icon size={16} aria-hidden="true" />
      </motion.span>
    </button>
  );
}
