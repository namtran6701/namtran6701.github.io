// @ts-nocheck
"use client";

import { SendButton } from "../../motion/send-button.tsx";
import { useAutoplay } from "./autoplay.ts";

export function SendButtonPreview() {
  const stage = useAutoplay(() => stage.ref.current?.querySelector("button")?.click(), 1500);

  return (
    <div {...stage}>
      <SendButton sound />
    </div>
  );
}
