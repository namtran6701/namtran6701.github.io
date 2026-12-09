// @ts-nocheck
"use client";

import { tickSound } from "../../../lib/sounds/tick.ts";
import { SoundPreviewPad } from "./sound-pad.tsx";

export function TickSoundPreview() {
  return <SoundPreviewPad name="Tick" sounds={[tickSound]} />;
}
