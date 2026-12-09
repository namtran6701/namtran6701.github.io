// @ts-nocheck
"use client";

import { selectSound } from "../../../lib/sounds/select.ts";
import { SoundPreviewPad } from "./sound-pad.tsx";

export function SelectSoundPreview() {
  return <SoundPreviewPad name="Select" sounds={[selectSound]} />;
}
