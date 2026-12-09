// @ts-nocheck
"use client";

import { revealSound } from "../../../lib/sounds/reveal.ts";
import { SoundPreviewPad } from "./sound-pad.tsx";

export function RevealSoundPreview() {
  return <SoundPreviewPad name="Reveal" sounds={[revealSound]} />;
}
