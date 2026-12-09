// @ts-nocheck
"use client";

import { shutterSound } from "../../../lib/sounds/shutter.ts";
import { SoundPreviewPad } from "./sound-pad.tsx";

export function ShutterSoundPreview() {
  return <SoundPreviewPad name="Shutter" sounds={[shutterSound]} />;
}
