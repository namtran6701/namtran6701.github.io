// @ts-nocheck
"use client";

import { chimeSound } from "../../../lib/sounds/chime.ts";
import { SoundPreviewPad } from "./sound-pad.tsx";

export function ChimeSoundPreview() {
  return <SoundPreviewPad name="Chime" sounds={[chimeSound]} />;
}
