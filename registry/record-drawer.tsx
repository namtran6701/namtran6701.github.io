"use client";

import { X } from "lucide-react";
import { Dialog } from "radix-ui";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { actionClass, useAppPortal } from "./app-controls";

export function RecordDrawer({
  trigger,
  title,
  description,
  children,
}: {
  trigger: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  const { container, triggerRef } = useAppPortal();
  const reduce = useReducedMotion();
  return (
    <Dialog.Root>
      <Dialog.Trigger ref={triggerRef} className={actionClass}>
        {trigger}
      </Dialog.Trigger>
      <Dialog.Portal container={container}>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-label/30" />
        <Dialog.Content asChild>
          <motion.div
            initial={reduce ? false : { x: 24, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed inset-y-0 end-0 z-50 h-dvh w-[min(28rem,100vw)] overflow-y-auto overscroll-contain border-s border-separator bg-surface p-4 text-label shadow-xl sm:p-6"
          >
            <div className="flex items-start justify-between gap-2">
              <Dialog.Title className="min-w-0 text-xl/6 font-semibold wrap-anywhere">
                {title}
              </Dialog.Title>
              <Dialog.Close
                title="Close record"
                aria-label="Close record"
                className={actionClass + " shrink-0"}
              >
                <X size={16} aria-hidden="true" />
              </Dialog.Close>
            </div>
            <Dialog.Description className="mt-2 text-sm/5 wrap-anywhere text-secondary-label">
              {description}
            </Dialog.Description>
            <div className="mt-4 min-w-0">{children}</div>
          </motion.div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
