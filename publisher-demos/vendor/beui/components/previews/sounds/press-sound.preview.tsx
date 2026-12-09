// @ts-nocheck
"use client";

import { pressSound } from "../../../lib/sounds/press.ts";
import { SoundPreviewPad } from "./sound-pad.tsx";

export function PressSoundPreview() {
  return <SoundPreviewPad name="Press" sounds={[pressSound]} />;
}
