// @ts-nocheck
"use client";

import { RefreshButton } from "../../motion/refresh-button.tsx";
import { useAutoplay } from "./autoplay.ts";

export function RefreshButtonPreview() {
  const stage = useAutoplay(() => stage.ref.current?.querySelector("button")?.click(), 1500);

  return (
    <div {...stage}>
      <RefreshButton sound />
    </div>
  );
}
