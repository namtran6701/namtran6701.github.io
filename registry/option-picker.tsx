"use client";

import { Command } from "cmdk";
import { Popover } from "radix-ui";
import { Check, ChevronsUpDown } from "lucide-react";
import { useState } from "react";
import {
  actionClass,
  fieldClass,
  panelClass,
  useAppPortal,
} from "./app-controls";

export interface PickerOption {
  id: string;
  label: string;
  disabled?: boolean;
}

export function OptionPicker({
  label,
  triggerText,
  options,
  selected,
  multiple,
  onChoose,
}: {
  label: string;
  triggerText: string;
  options: readonly PickerOption[];
  selected: readonly string[];
  multiple?: boolean;
  onChoose: (id: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const { container, triggerRef } = useAppPortal();
  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger
        ref={triggerRef}
        className={
          actionClass.replace("rounded-full", "rounded-xl") +
          " w-full min-w-0 justify-between text-start"
        }
        aria-label={label + ": " + triggerText}
      >
        <span className="min-w-0 wrap-anywhere">{triggerText}</span>
        <ChevronsUpDown
          size={16}
          aria-hidden="true"
          className="shrink-0 text-secondary-label"
        />
      </Popover.Trigger>
      <Popover.Portal container={container}>
        <Popover.Content
          align="start"
          sideOffset={6}
          collisionPadding={12}
          aria-label={label}
          className={panelClass + " w-[var(--radix-popover-trigger-width)]"}
        >
          <Command loop label={"Search " + label}>
            <Command.Input
              placeholder="Search options…"
              className={fieldClass}
            />
            <Command.List className="mt-1 max-h-48 overflow-auto">
              <Command.Empty className="p-3 text-sm text-secondary-label">
                No matches.
              </Command.Empty>
              {options.map((option) => (
                <Command.Item
                  key={option.id}
                  value={option.id}
                  keywords={[option.label]}
                  disabled={option.disabled}
                  onSelect={() => {
                    onChoose(option.id);
                    if (!multiple) setOpen(false);
                  }}
                  className="flex min-h-11 cursor-pointer items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm/5 wrap-anywhere data-[selected=true]:bg-fill data-[disabled=true]:cursor-not-allowed data-[disabled=true]:opacity-50"
                >
                  <span>
                    {option.label}
                    {selected.includes(option.id) && (
                      <span className="sr-only"> (chosen)</span>
                    )}
                  </span>
                  {selected.includes(option.id) && (
                    <Check
                      size={16}
                      aria-hidden="true"
                      className="shrink-0 text-info"
                    />
                  )}
                </Command.Item>
              ))}
            </Command.List>
          </Command>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
