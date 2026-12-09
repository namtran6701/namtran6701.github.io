// @ts-nocheck
"use client";

import { swipeSound } from "../../../lib/sounds/swipe.ts";
import { SoundPreviewPad } from "./sound-pad.tsx";

export function SwipeSoundPreview() {
  return <SoundPreviewPad name="Swipe" sounds={[swipeSound]} />;
}
