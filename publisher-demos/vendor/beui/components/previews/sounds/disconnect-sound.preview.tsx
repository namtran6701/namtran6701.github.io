// @ts-nocheck
"use client";

import { disconnectSound } from "../../../lib/sounds/disconnect.ts";
import { SoundPreviewPad } from "./sound-pad.tsx";

export function DisconnectSoundPreview() {
  return <SoundPreviewPad name="Disconnect" sounds={[disconnectSound]} />;
}
