// @ts-nocheck
"use client";

import { connectSound } from "../../../lib/sounds/connect.ts";
import { SoundPreviewPad } from "./sound-pad.tsx";

export function ConnectSoundPreview() {
  return <SoundPreviewPad name="Connect" sounds={[connectSound]} />;
}
