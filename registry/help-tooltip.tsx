"use client";

import { Tooltip } from "radix-ui";
import { useRef, useState, type ReactElement } from "react";
import { useAppPortal } from "./app-controls";

export function HelpTooltip({
  text,
  children,
}: {
  text: string;
  children: ReactElement;
}) {
  const { container, triggerRef } = useAppPortal();
  const [open, setOpen] = useState(false);
  // Touch has no hover, so a tap toggles the tooltip; tapping outside closes it.
  const touchRef = useRef(false);
  // Radix closes on any pointerdown outside the content, trigger included,
  // so remember the state from before that close.
  const wasOpenRef = useRef(false);
  return (
    <Tooltip.Provider delayDuration={350}>
      <Tooltip.Root open={open} onOpenChange={setOpen}>
        <Tooltip.Trigger
          asChild
          ref={triggerRef}
          onPointerDown={(e) => {
            touchRef.current = e.pointerType === "touch";
            wasOpenRef.current = open;
          }}
          onClick={(e) => {
            if (!touchRef.current) return;
            // Skip Radix's close-on-click so the tap can open it.
            e.preventDefault();
            setOpen(!wasOpenRef.current);
          }}
        >
          {children}
        </Tooltip.Trigger>
        <Tooltip.Portal container={container}>
          <Tooltip.Content
            sideOffset={6}
            collisionPadding={12}
            className="z-50 max-w-[min(14rem,calc(100vw-2rem))] rounded-lg bg-label px-3 py-2 text-sm/5 wrap-anywhere text-surface shadow-sm"
          >
            {text}
          </Tooltip.Content>
        </Tooltip.Portal>
      </Tooltip.Root>
    </Tooltip.Provider>
  );
}
