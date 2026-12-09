// @ts-nocheck
"use client";

import { notifySound } from "../../../lib/sounds/notify.ts";
import { SoundPreviewPad } from "./sound-pad.tsx";

export function NotifySoundPreview() {
  return <SoundPreviewPad name="Notify" sounds={[notifySound]} />;
}
