// @ts-nocheck
"use client";

import { cameraSound } from "../../../lib/sounds/camera.ts";
import { SoundPreviewPad } from "./sound-pad.tsx";

export function CameraSoundPreview() {
  return <SoundPreviewPad name="Camera" sounds={[cameraSound]} />;
}
