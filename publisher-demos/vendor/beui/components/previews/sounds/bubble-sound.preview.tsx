// @ts-nocheck
"use client";

import { bubbleSound } from "../../../lib/sounds/bubble.ts";
import { SoundPreviewPad } from "./sound-pad.tsx";

export function BubbleSoundPreview() {
  return <SoundPreviewPad name="Bubble" sounds={[bubbleSound]} />;
}
