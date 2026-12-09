"use client";

import { CheckCircle, X } from "lucide-react";
import { Toast } from "radix-ui";
import { actionClass } from "./app-controls";

export interface AppToast {
  id: string;
  title: string;
  description?: string;
  action?: { label: string; altText: string; onSelect: () => void };
}

export function ToastStack({
  items,
  onDismiss,
  duration = 5500,
  inline = false,
}: {
  items: readonly AppToast[];
  onDismiss: (id: string) => void;
  duration?: number;
  inline?: boolean;
}) {
  const timeout = Number.isFinite(duration) ? Math.max(duration, 5000) : 5500;
  return (
    <Toast.Provider duration={timeout} swipeDirection="right">
      {items.map((item) => (
        <Toast.Root
          open
          key={item.id}
          onOpenChange={(open) => {
            if (!open) onDismiss(item.id);
          }}
          className="flex flex-wrap items-start gap-2 rounded-xl border border-separator bg-surface p-2 text-label shadow-sm"
        >
          <CheckCircle
            size={16}
            aria-hidden="true"
            className="ms-1 mt-2 shrink-0 text-success"
          />
          <div className="min-w-0 flex-1 px-1 py-1 text-sm/5 wrap-anywhere">
            <Toast.Title className="font-semibold">{item.title}</Toast.Title>
            {item.description && (
              <Toast.Description className="text-secondary-label">
                {item.description}
              </Toast.Description>
            )}
          </div>
          {item.action && (
            <Toast.Action
              altText={item.action.altText}
              className={actionClass}
              onClick={item.action.onSelect}
            >
              {item.action.label}
            </Toast.Action>
          )}
          <Toast.Close
            title="Dismiss notification"
            aria-label="Dismiss notification"
            className={actionClass}
          >
            <X size={16} aria-hidden="true" />
          </Toast.Close>
        </Toast.Root>
      ))}
      <Toast.Viewport
        label="Notifications ({hotkey})"
        className={
          (inline
            ? "w-full"
            : "fixed end-4 bottom-4 z-50 w-[min(23rem,calc(100vw-2rem))]") +
          " grid min-w-0 gap-2"
        }
      />
    </Toast.Provider>
  );
}
