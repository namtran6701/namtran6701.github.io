// @ts-nocheck
"use client";

import { typeSound } from "../../../lib/sounds/type.ts";
import { SoundPreviewPad } from "./sound-pad.tsx";

export function TypeSoundPreview() {
  return <SoundPreviewPad name="Type" sounds={[typeSound]} />;
}
