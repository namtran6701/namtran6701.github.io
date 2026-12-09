"use client";

import { SlidersHorizontal } from "lucide-react";
import { Popover } from "radix-ui";
import type { ReactNode } from "react";
import { actionClass, panelClass, useAppPortal } from "./app-controls";

export function FilterPopover({
  label = "Filters",
  count = 0,
  children,
}: {
  label?: string;
  count?: number;
  children: ReactNode;
}) {
  const { container, triggerRef } = useAppPortal();
  return (
    <Popover.Root>
      <Popover.Trigger ref={triggerRef} className={actionClass}>
        <SlidersHorizontal size={16} aria-hidden="true" />
        {label}
        {count > 0 && (
          <span className="rounded-md bg-fill px-1.5 tabular-nums">
            {count}
            <span className="sr-only"> active</span>
          </span>
        )}
      </Popover.Trigger>
      <Popover.Portal container={container}>
        <Popover.Content
          sideOffset={6}
          collisionPadding={12}
          align="start"
          aria-label={label}
          className={panelClass + " w-64 p-3"}
        >
          <div className="grid gap-3">
            {children}
            <Popover.Close className={actionClass + " justify-self-end"}>
              Done
            </Popover.Close>
          </div>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
