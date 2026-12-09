// @ts-nocheck
"use client";

import { starSound } from "../../../lib/sounds/star.ts";
import { SoundPreviewPad } from "./sound-pad.tsx";

export function StarSoundPreview() {
  return <SoundPreviewPad name="Star" sounds={[starSound]} />;
}
