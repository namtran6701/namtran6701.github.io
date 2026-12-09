// @ts-nocheck
"use client";

import { heartSound } from "../../../lib/sounds/heart.ts";
import { SoundPreviewPad } from "./sound-pad.tsx";

export function HeartSoundPreview() {
  return <SoundPreviewPad name="Heart" sounds={[heartSound]} />;
}
