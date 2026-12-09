"use client";

import { Bell } from "lucide-react";
import { Popover } from "radix-ui";
import { actionClass, panelClass, useAppPortal } from "./app-controls";

export interface InboxItem {
  id: string;
  title: string;
  detail?: string;
  time?: string;
  unread: boolean;
}

export function NotificationInbox({
  items,
  onRead,
  onReadAll,
}: {
  items: readonly InboxItem[];
  onRead: (id: string) => void;
  onReadAll: () => void;
}) {
  const { container, triggerRef } = useAppPortal();
  const unread = items.filter((item) => item.unread).length;
  return (
    <Popover.Root>
      <Popover.Trigger
        ref={triggerRef}
        className={actionClass}
        aria-label={"Notifications, " + unread + " unread"}
      >
        <Bell size={16} aria-hidden="true" />
        Notifications
        {unread > 0 && (
          <span aria-hidden="true" className="rounded-md bg-fill px-1.5">
            {unread}
          </span>
        )}
      </Popover.Trigger>
      <Popover.Portal container={container}>
        <Popover.Content
          sideOffset={6}
          align="start"
          collisionPadding={12}
          aria-label="Notification inbox"
          className={panelClass + " w-72"}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 px-1 pb-2">
            <span className="text-sm/5 font-semibold">Inbox</span>
            <button
              type="button"
              disabled={!unread}
              onClick={onReadAll}
              className={actionClass}
            >
              Mark all read
            </button>
          </div>
          {items.length ? (
            <ul className="divide-y divide-separator">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex min-w-0 flex-wrap items-center gap-2 p-2"
                >
                  <div className="min-w-24 flex-1 wrap-anywhere">
                    <p
                      className={
                        "text-sm/5 " +
                        (item.unread ? "font-semibold" : "font-medium")
                      }
                    >
                      {item.title}
                    </p>
                    {item.detail && (
                      <p className="text-sm/5 text-secondary-label">
                        {item.detail}
                      </p>
                    )}
                    {item.time && (
                      <p className="text-xs/4 text-secondary-label">
                        {item.time}
                      </p>
                    )}
                  </div>
                  {item.unread && (
                    <button
                      type="button"
                      aria-label={"Mark " + item.title + " read"}
                      onClick={() => onRead(item.id)}
                      className={actionClass}
                    >
                      Mark read
                    </button>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p className="p-3 text-sm/5 text-secondary-label">
              No notifications.
            </p>
          )}
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
