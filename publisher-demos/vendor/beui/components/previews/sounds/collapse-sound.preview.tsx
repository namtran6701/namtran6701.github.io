// @ts-nocheck
"use client";

import { collapseSound } from "../../../lib/sounds/collapse.ts";
import { SoundPreviewPad } from "./sound-pad.tsx";

export function CollapseSoundPreview() {
  return <SoundPreviewPad name="Collapse" sounds={[collapseSound]} />;
}
