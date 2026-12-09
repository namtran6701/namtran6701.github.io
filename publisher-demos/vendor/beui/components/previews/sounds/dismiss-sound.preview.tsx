// @ts-nocheck
"use client";

import { dismissSound } from "../../../lib/sounds/dismiss.ts";
import { SoundPreviewPad } from "./sound-pad.tsx";

export function DismissSoundPreview() {
  return <SoundPreviewPad name="Dismiss" sounds={[dismissSound]} />;
}
