// @ts-nocheck
"use client";

import { copySound } from "../../../lib/sounds/copy.ts";
import { SoundPreviewPad } from "./sound-pad.tsx";

export function CopySoundPreview() {
  return <SoundPreviewPad name="Copy" sounds={[copySound]} />;
}
