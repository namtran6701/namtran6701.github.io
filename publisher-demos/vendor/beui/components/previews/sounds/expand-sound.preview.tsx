// @ts-nocheck
"use client";

import { expandSound } from "../../../lib/sounds/expand.ts";
import { SoundPreviewPad } from "./sound-pad.tsx";

export function ExpandSoundPreview() {
  return <SoundPreviewPad name="Expand" sounds={[expandSound]} />;
}
