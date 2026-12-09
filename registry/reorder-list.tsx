"use client";

import { ArrowDown, ArrowUp, GripVertical } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";

export interface ReorderItem {
  id: string;
  label: string;
}
const moveButton =
  "grid size-11 shrink-0 cursor-pointer place-items-center rounded-lg hover:bg-fill focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-40";

export function ReorderList({
  label,
  items,
  onReorder,
}: {
  label: string;
  items: readonly ReorderItem[];
  onReorder: (items: ReorderItem[]) => void;
}) {
  const [dragging, setDragging] = useState<string>();
  const [status, setStatus] = useState("");
  const reduceMotion = useReducedMotion();
  function move(id: string, index: number) {
    const from = items.findIndex((item) => item.id === id);
    if (from < 0 || from === index || index < 0 || index >= items.length)
      return;
    const updated = [...items];
    const [item] = updated.splice(from, 1);
    updated.splice(index, 0, item);
    onReorder(updated);
    setStatus(item.label + " moved to position " + (index + 1) + ".");
  }
  return (
    <div className="grid w-full min-w-0 gap-2">
      {!items.length && (
        <p className="text-sm/5 text-secondary-label">Nothing to reorder.</p>
      )}
      <ol aria-label={label} className="grid gap-2">
        {items.map((item, index) => (
          <motion.li
            key={item.id}
            layout={reduceMotion || dragging ? false : "position"}
            transition={{ type: "spring", duration: 0.24, bounce: 0.08 }}
            onDragOver={(event) => {
              if (dragging) event.preventDefault();
            }}
            onDrop={(event) => {
              if (!dragging) return;
              event.preventDefault();
              move(dragging, index);
              setDragging(undefined);
            }}
            className={
              "flex min-w-0 flex-wrap items-center gap-1 rounded-xl border border-separator p-1 text-label " +
              (dragging === item.id ? "bg-fill" : "bg-surface")
            }
          >
            <span className="flex min-w-24 flex-1 items-center gap-1 ps-1 text-sm/5 wrap-anywhere">
              <span
                draggable
                onDragStart={(event) => {
                  setDragging(item.id);
                  event.dataTransfer.effectAllowed = "move";
                  event.dataTransfer.setData("text/plain", item.label);
                }}
                onDragEnd={() => setDragging(undefined)}
                className="grid size-8 shrink-0 cursor-grab place-items-center text-secondary-label"
                aria-hidden="true"
              >
                <GripVertical size={16} />
              </span>
              {item.label}
            </span>
            <div className="ms-auto flex">
              <button
                type="button"
                title="Move up"
                aria-label={"Move " + item.label + " up"}
                disabled={index === 0}
                onClick={() => move(item.id, index - 1)}
                className={moveButton}
              >
                <ArrowUp size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                title="Move down"
                aria-label={"Move " + item.label + " down"}
                disabled={index === items.length - 1}
                onClick={() => move(item.id, index + 1)}
                className={moveButton}
              >
                <ArrowDown size={16} aria-hidden="true" />
              </button>
            </div>
          </motion.li>
        ))}
      </ol>
      <span role="status" className="sr-only">
        {status}
      </span>
    </div>
  );
}
