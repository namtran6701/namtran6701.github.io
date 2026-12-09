// @ts-nocheck
"use client";

import { openSound } from "../../../lib/sounds/open.ts";
import { SoundPreviewPad } from "./sound-pad.tsx";

export function OpenSoundPreview() {
  return <SoundPreviewPad name="Open" sounds={[openSound]} />;
}
