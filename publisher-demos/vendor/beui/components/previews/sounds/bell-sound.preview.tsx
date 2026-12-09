// @ts-nocheck
"use client";

import { bellSound } from "../../../lib/sounds/bell.ts";
import { SoundPreviewPad } from "./sound-pad.tsx";

export function BellSoundPreview() {
  return <SoundPreviewPad name="Bell" sounds={[bellSound]} />;
}
