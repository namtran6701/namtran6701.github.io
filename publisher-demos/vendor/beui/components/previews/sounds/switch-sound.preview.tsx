// @ts-nocheck
"use client";

import { switchSound } from "../../../lib/sounds/switch.ts";
import { SoundPreviewPad } from "./sound-pad.tsx";

export function SwitchSoundPreview() {
  return <SoundPreviewPad name="Switch" sounds={[switchSound]} />;
}
