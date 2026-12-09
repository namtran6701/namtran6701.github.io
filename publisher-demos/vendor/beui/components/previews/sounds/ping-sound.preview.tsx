// @ts-nocheck
"use client";

import { pingSound } from "../../../lib/sounds/ping.ts";
import { SoundPreviewPad } from "./sound-pad.tsx";

export function PingSoundPreview() {
  return <SoundPreviewPad name="Ping" sounds={[pingSound]} />;
}
