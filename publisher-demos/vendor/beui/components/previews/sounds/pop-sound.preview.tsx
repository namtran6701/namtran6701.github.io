// @ts-nocheck
"use client";

import { popSound } from "../../../lib/sounds/pop.ts";
import { SoundPreviewPad } from "./sound-pad.tsx";

export function PopSoundPreview() {
  return <SoundPreviewPad name="Pop" sounds={[popSound]} />;
}
