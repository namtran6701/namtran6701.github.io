// @ts-nocheck
"use client";

import { closeSound } from "../../../lib/sounds/close.ts";
import { SoundPreviewPad } from "./sound-pad.tsx";

export function CloseSoundPreview() {
  return <SoundPreviewPad name="Close" sounds={[closeSound]} />;
}
