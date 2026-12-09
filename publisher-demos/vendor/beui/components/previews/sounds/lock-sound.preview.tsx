// @ts-nocheck
"use client";

import { lockSound } from "../../../lib/sounds/lock.ts";
import { SoundPreviewPad } from "./sound-pad.tsx";

export function LockSoundPreview() {
  return <SoundPreviewPad name="Lock" sounds={[lockSound]} />;
}
