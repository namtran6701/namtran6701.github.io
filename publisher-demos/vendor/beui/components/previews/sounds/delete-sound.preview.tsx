// @ts-nocheck
"use client";

import { deleteSound } from "../../../lib/sounds/delete.ts";
import { SoundPreviewPad } from "./sound-pad.tsx";

export function DeleteSoundPreview() {
  return <SoundPreviewPad name="Delete" sounds={[deleteSound]} />;
}
