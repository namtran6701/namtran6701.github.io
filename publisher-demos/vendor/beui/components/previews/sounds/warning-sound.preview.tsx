// @ts-nocheck
"use client";

import { warningSound } from "../../../lib/sounds/warning.ts";
import { SoundPreviewPad } from "./sound-pad.tsx";

export function WarningSoundPreview() {
  return <SoundPreviewPad name="Warning" sounds={[warningSound]} />;
}
