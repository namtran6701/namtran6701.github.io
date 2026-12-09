"use client";

import { ChevronDown } from "lucide-react";
import { DropdownMenu } from "radix-ui";
import type { ReactNode } from "react";
import { actionClass, panelClass, useAppPortal } from "./app-controls";

export interface MenuAction {
  id: string;
  label: string;
  icon?: ReactNode;
  disabled?: boolean;
  destructive?: boolean;
  onSelect: () => void;
}

export function ActionMenu({
  label = "Actions",
  actions,
}: {
  label?: string;
  actions: readonly MenuAction[];
}) {
  const { container, triggerRef } = useAppPortal();
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger
        ref={triggerRef}
        disabled={!actions.length}
        className={actionClass}
      >
        {label}
        <ChevronDown size={14} aria-hidden="true" />
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal container={container}>
        <DropdownMenu.Content
          align="start"
          sideOffset={6}
          collisionPadding={12}
          className={panelClass + " min-w-36"}
        >
          {actions.map((action) => (
            <DropdownMenu.Item
              key={action.id}
              disabled={action.disabled}
              onSelect={action.onSelect}
              className={
                "flex min-h-11 cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm/5 wrap-anywhere outline-none data-[highlighted]:bg-fill data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 " +
                (action.destructive ? "text-destructive" : "text-label")
              }
            >
              {action.icon && (
                <span aria-hidden="true" className="shrink-0">
                  {action.icon}
                </span>
              )}
              {action.label}
            </DropdownMenu.Item>
          ))}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
