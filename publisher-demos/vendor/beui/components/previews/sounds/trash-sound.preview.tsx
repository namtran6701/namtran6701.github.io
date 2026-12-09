// @ts-nocheck
"use client";

import { trashSound } from "../../../lib/sounds/trash.ts";
import { SoundPreviewPad } from "./sound-pad.tsx";

export function TrashSoundPreview() {
  return <SoundPreviewPad name="Trash" sounds={[trashSound]} />;
}
