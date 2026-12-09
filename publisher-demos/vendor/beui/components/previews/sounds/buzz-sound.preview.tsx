// @ts-nocheck
"use client";

import { buzzSound } from "../../../lib/sounds/buzz.ts";
import { SoundPreviewPad } from "./sound-pad.tsx";

export function BuzzSoundPreview() {
  return <SoundPreviewPad name="Buzz" sounds={[buzzSound]} />;
}
