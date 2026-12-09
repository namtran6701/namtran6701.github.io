// @ts-nocheck
"use client";

import { timerSound } from "../../../lib/sounds/timer.ts";
import { SoundPreviewPad } from "./sound-pad.tsx";

export function TimerSoundPreview() {
  return <SoundPreviewPad name="Timer" sounds={[timerSound]} />;
}
