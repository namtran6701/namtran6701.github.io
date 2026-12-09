// @ts-nocheck
"use client";

import { sendSound } from "../../../lib/sounds/send.ts";
import { SoundPreviewPad } from "./sound-pad.tsx";

export function SendSoundPreview() {
  return <SoundPreviewPad name="Send" sounds={[sendSound]} />;
}
