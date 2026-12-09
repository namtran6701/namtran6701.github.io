// @ts-nocheck
"use client";

import { checkSound } from "../../../lib/sounds/check.ts";
import { SoundPreviewPad } from "./sound-pad.tsx";

export function CheckSoundPreview() {
  return <SoundPreviewPad name="Check" sounds={[checkSound]} />;
}
