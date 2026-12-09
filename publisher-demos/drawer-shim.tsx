import type { ComponentProps } from "react";
import { Drawer as Vaul } from "vaul";
import { useDemoPortal } from "./framework-shims";

export * from "vaul";

export const Drawer = {
  ...Vaul,
  Portal(props: ComponentProps<typeof Vaul.Portal>) {
    const host = useDemoPortal();
    return (
      <Vaul.Portal
        {...props}
        container={props.container ?? host ?? undefined}
      />
    );
  },
};
