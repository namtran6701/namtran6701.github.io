// @ts-nocheck
"use client";

import { useState } from "react";
import { MuteToggle } from "../../motion/mute-toggle.tsx";
import { useAutoplay } from "./autoplay.ts";

export function MuteTogglePreview() {
  const [muted, setMuted] = useState(false);
  const stage = useAutoplay(() => setMuted((value) => !value), 1600);

  return (
    <div {...stage}>
      <MuteToggle sound muted={muted} onMutedChange={setMuted} />
    </div>
  );
}
