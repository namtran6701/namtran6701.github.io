// @ts-nocheck
"use client";

import { toggleOffSound, toggleOnSound } from "../../../lib/sounds/toggle.ts";
import { SoundPreviewPad } from "./sound-pad.tsx";

export function ToggleSoundPreview() {
  return <SoundPreviewPad name="Toggle" sounds={[toggleOnSound, toggleOffSound]} />;
}
