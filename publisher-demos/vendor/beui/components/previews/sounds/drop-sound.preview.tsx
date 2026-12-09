// @ts-nocheck
"use client";

import { dropSound } from "../../../lib/sounds/drop.ts";
import { SoundPreviewPad } from "./sound-pad.tsx";

export function DropSoundPreview() {
  return <SoundPreviewPad name="Drop" sounds={[dropSound]} />;
}
