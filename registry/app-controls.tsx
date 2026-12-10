"use client";

import { useCallback, useState } from "react";

export const fieldClass =
  "block min-h-11 w-full min-w-0 rounded-xl border border-secondary-label/65 bg-surface px-3 py-2 text-sm/5 text-label placeholder:text-secondary-label focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50";
export const actionClass =
  "inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full border border-separator bg-surface px-3 py-2 text-sm/5 font-medium text-label enabled:cursor-pointer enabled:hover:bg-fill focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent disabled:opacity-50";
export const panelClass =
  "z-50 max-h-[min(70dvh,var(--radix-popper-available-height,70dvh))] max-w-[calc(100vw-2rem)] overflow-auto rounded-xl border border-separator bg-surface p-2 text-label shadow-md";

export function useAppPortal() {
  const [container, setContainer] = useState<HTMLElement>();
  const triggerRef = useCallback((node: HTMLElement | null) => {
    // Native modal dialogs only expose content inside their own top layer.
    if (node) setContainer(node.closest("dialog") ?? undefined);
  }, []);
  return { container, triggerRef };
}
