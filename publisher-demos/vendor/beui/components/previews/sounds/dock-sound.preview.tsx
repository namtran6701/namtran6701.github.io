// @ts-nocheck
"use client";

import { dockSound } from "../../../lib/sounds/dock.ts";
import { SoundPreviewPad } from "./sound-pad.tsx";

export function DockSoundPreview() {
  return <SoundPreviewPad name="Dock" sounds={[dockSound]} />;
}
