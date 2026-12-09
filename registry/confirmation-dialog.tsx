"use client";

import { AlertDialog } from "radix-ui";
import { motion, useReducedMotion } from "motion/react";
import { actionClass, useAppPortal } from "./app-controls";

export function ConfirmationDialog({
  trigger,
  title,
  description,
  confirmLabel,
  onConfirm,
  destructive,
}: {
  trigger: string;
  title: string;
  description: string;
  confirmLabel: string;
  onConfirm: () => void;
  destructive?: boolean;
}) {
  const { container, triggerRef } = useAppPortal();
  const reduce = useReducedMotion();
  return (
    <AlertDialog.Root>
      <AlertDialog.Trigger ref={triggerRef} className={actionClass}>
        {trigger}
      </AlertDialog.Trigger>
      <AlertDialog.Portal container={container}>
        <AlertDialog.Overlay className="fixed inset-0 z-40 bg-label/30" />
        <AlertDialog.Content className="fixed inset-0 z-50 m-auto h-fit max-h-[calc(100dvh-2rem)] w-[min(25rem,calc(100vw-2rem))] overflow-auto outline-none">
          <motion.div
            initial={reduce ? false : { scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="grid gap-3 rounded-[1.25rem] border border-separator bg-surface p-4 text-label shadow-xl sm:p-6"
          >
            <AlertDialog.Title className="text-xl/6 font-semibold wrap-anywhere">
              {title}
            </AlertDialog.Title>
            <AlertDialog.Description className="text-sm/5 wrap-anywhere text-secondary-label">
              {description}
            </AlertDialog.Description>
            <div className="mt-2 flex flex-wrap justify-end gap-2">
              <AlertDialog.Cancel className={actionClass}>
                Cancel
              </AlertDialog.Cancel>
              <AlertDialog.Action
                onClick={onConfirm}
                className={
                  actionClass +
                  (destructive ? " text-destructive" : " font-semibold")
                }
              >
                {confirmLabel}
              </AlertDialog.Action>
            </div>
          </motion.div>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}
