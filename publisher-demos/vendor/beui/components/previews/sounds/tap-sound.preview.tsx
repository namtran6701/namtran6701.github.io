// @ts-nocheck
"use client";

import { tapSound } from "../../../lib/sounds/tap.ts";
import { SoundPreviewPad } from "./sound-pad.tsx";

export function TapSoundPreview() {
  return <SoundPreviewPad name="Tap" sounds={[tapSound]} />;
}
