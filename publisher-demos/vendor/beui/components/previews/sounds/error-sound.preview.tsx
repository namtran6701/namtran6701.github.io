// @ts-nocheck
"use client";

import { errorSound } from "../../../lib/sounds/error.ts";
import { SoundPreviewPad } from "./sound-pad.tsx";

export function ErrorSoundPreview() {
  return <SoundPreviewPad name="Error" sounds={[errorSound]} />;
}
