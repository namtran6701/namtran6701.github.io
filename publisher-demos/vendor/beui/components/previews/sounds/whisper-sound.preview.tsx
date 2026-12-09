// @ts-nocheck
"use client";

import { whisperSound } from "../../../lib/sounds/whisper.ts";
import { SoundPreviewPad } from "./sound-pad.tsx";

export function WhisperSoundPreview() {
  return <SoundPreviewPad name="Whisper" sounds={[whisperSound]} />;
}
