// @ts-nocheck
"use client";

import { receiveSound } from "../../../lib/sounds/receive.ts";
import { SoundPreviewPad } from "./sound-pad.tsx";

export function ReceiveSoundPreview() {
  return <SoundPreviewPad name="Receive" sounds={[receiveSound]} />;
}
