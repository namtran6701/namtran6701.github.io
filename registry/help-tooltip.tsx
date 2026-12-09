"use client";

import { Tooltip } from "radix-ui";
import type { ReactElement } from "react";
import { useAppPortal } from "./app-controls";

export function HelpTooltip({
  text,
  children,
}: {
  text: string;
  children: ReactElement;
}) {
  const { container, triggerRef } = useAppPortal();
  return (
    <Tooltip.Provider delayDuration={350}>
      <Tooltip.Root>
        <Tooltip.Trigger asChild ref={triggerRef}>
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
