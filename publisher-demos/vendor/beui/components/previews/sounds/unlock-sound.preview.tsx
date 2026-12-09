// @ts-nocheck
"use client";

import { unlockSound } from "../../../lib/sounds/unlock.ts";
import { SoundPreviewPad } from "./sound-pad.tsx";

export function UnlockSoundPreview() {
  return <SoundPreviewPad name="Unlock" sounds={[unlockSound]} />;
}
