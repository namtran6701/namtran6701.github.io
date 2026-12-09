// @ts-nocheck
"use client";

import { refreshSound } from "../../../lib/sounds/refresh.ts";
import { SoundPreviewPad } from "./sound-pad.tsx";

export function RefreshSoundPreview() {
  return <SoundPreviewPad name="Refresh" sounds={[refreshSound]} />;
}
