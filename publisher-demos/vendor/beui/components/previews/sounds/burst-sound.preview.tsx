// @ts-nocheck
"use client";

import { burstSound } from "../../../lib/sounds/burst.ts";
import { SoundPreviewPad } from "./sound-pad.tsx";

export function BurstSoundPreview() {
  return <SoundPreviewPad name="Burst" sounds={[burstSound]} />;
}
