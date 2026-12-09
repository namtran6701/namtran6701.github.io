// @ts-nocheck
"use client";

import { liftSound } from "../../../lib/sounds/lift.ts";
import { SoundPreviewPad } from "./sound-pad.tsx";

export function LiftSoundPreview() {
  return <SoundPreviewPad name="Lift" sounds={[liftSound]} />;
}
