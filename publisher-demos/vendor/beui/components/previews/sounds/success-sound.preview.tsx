// @ts-nocheck
"use client";

import { successSound } from "../../../lib/sounds/success.ts";
import { SoundPreviewPad } from "./sound-pad.tsx";

export function SuccessSoundPreview() {
  return <SoundPreviewPad name="Success" sounds={[successSound]} />;
}
