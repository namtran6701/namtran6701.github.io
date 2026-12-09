// @ts-nocheck
"use client";

import { snapSound } from "../../../lib/sounds/snap.ts";
import { SoundPreviewPad } from "./sound-pad.tsx";

export function SnapSoundPreview() {
  return <SoundPreviewPad name="Snap" sounds={[snapSound]} />;
}
