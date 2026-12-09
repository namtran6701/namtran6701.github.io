import type { ComponentType } from "react";
import * as Radix from "radix-ui";
import { useDemoPortal } from "./framework-shims";

export * from "radix-ui";

function scopedPortal<
  Props extends { container?: Element | DocumentFragment | null },
>(Portal: ComponentType<Props>) {
  return function ScopedPortal(props: Props) {
    const host = useDemoPortal();
    return (
      <Portal {...props} container={props.container ?? host ?? undefined} />
    );
  };
}

export const AlertDialog = {
  ...Radix.AlertDialog,
  Portal: scopedPortal(Radix.AlertDialog.Portal),
};
export const ContextMenu = {
  ...Radix.ContextMenu,
  Portal: scopedPortal(Radix.ContextMenu.Portal),
};
export const Dialog = {
  ...Radix.Dialog,
  Portal: scopedPortal(Radix.Dialog.Portal),
};
export const DropdownMenu = {
  ...Radix.DropdownMenu,
  Portal: scopedPortal(Radix.DropdownMenu.Portal),
};
export const HoverCard = {
  ...Radix.HoverCard,
  Portal: scopedPortal(Radix.HoverCard.Portal),
};
export const Menubar = {
  ...Radix.Menubar,
  Portal: scopedPortal(Radix.Menubar.Portal),
};
export const Popover = {
  ...Radix.Popover,
  Portal: scopedPortal(Radix.Popover.Portal),
};
export const Select = {
  ...Radix.Select,
  Portal: scopedPortal(Radix.Select.Portal),
};
export const Tooltip = {
  ...Radix.Tooltip,
  Portal: scopedPortal(Radix.Tooltip.Portal),
};
