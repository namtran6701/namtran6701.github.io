"use client";

import { Command } from "cmdk";
import { Search, X } from "lucide-react";
import { Dialog } from "radix-ui";
import { useEffect, useState } from "react";
import { actionClass, fieldClass, useAppPortal } from "./app-controls";

export interface PaletteAction {
  id: string;
  label: string;
  keywords?: readonly string[];
  onSelect: () => void;
}

export function CommandPalette({
  label = "Search commands",
  actions,
  shortcut = false,
}: {
  label?: string;
  actions: readonly PaletteAction[];
  shortcut?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const { container, triggerRef } = useAppPortal();

  useEffect(() => {
    if (!shortcut) return;
    function handle(event: KeyboardEvent) {
      if (
        event.defaultPrevented ||
        event.repeat ||
        !(event.metaKey || event.ctrlKey) ||
        event.key.toLowerCase() !== "k"
      )
        return;
      event.preventDefault();
      setOpen((current) => !current);
    }
    document.addEventListener("keydown", handle);
    return () => document.removeEventListener("keydown", handle);
  }, [shortcut]);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger ref={triggerRef} className={actionClass}>
        <Search size={16} aria-hidden="true" />
        {label}
        {shortcut && (
          <kbd className="text-xs text-secondary-label">⌘/Ctrl K</kbd>
        )}
      </Dialog.Trigger>
      <Dialog.Portal container={container}>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-label/30" />
        <Dialog.Content
          className="fixed start-1/2 top-[15dvh] z-50 grid w-[min(28rem,calc(100vw-2rem))] -translate-x-1/2 gap-2 rounded-[1.25rem] border border-separator bg-surface p-3 text-label shadow-xl"
          aria-describedby={undefined}
        >
          <div className="flex items-center justify-between gap-2">
            <Dialog.Title className="text-base font-semibold">
              {label}
            </Dialog.Title>
            <Dialog.Close
              title="Close command palette"
              aria-label="Close command palette"
              className={actionClass}
            >
              <X size={16} aria-hidden="true" />
            </Dialog.Close>
          </div>
          <Command label="Search available commands" loop>
            <Command.Input
              autoFocus
              placeholder="Find an action…"
              className={fieldClass}
            />
            <Command.List className="mt-1 max-h-[min(17rem,55dvh)] overflow-auto">
              <Command.Empty className="p-3 text-sm text-secondary-label">
                No matching commands.
              </Command.Empty>
              {actions.map((action) => (
                <Command.Item
                  key={action.id}
                  value={action.id}
                  keywords={[action.label, ...(action.keywords ?? [])]}
                  onSelect={() => {
                    setOpen(false);
                    action.onSelect();
                  }}
                  className="flex min-h-11 cursor-pointer items-center rounded-lg px-3 py-2 text-sm/5 wrap-anywhere data-[selected=true]:bg-fill"
                >
                  {action.label}
                </Command.Item>
              ))}
            </Command.List>
          </Command>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
