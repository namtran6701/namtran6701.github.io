// @ts-nocheck
"use client";

import { navigateSound } from "../../../lib/sounds/navigate.ts";
import { SoundPreviewPad } from "./sound-pad.tsx";

export function NavigateSoundPreview() {
  return <SoundPreviewPad name="Navigate" sounds={[navigateSound]} />;
}
