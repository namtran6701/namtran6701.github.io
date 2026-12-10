// @ts-nocheck
"use client";

import { useState } from "react";
import { LockToggle } from "../../motion/lock-toggle.tsx";
import { useAutoplay } from "./autoplay.ts";

export function LockTogglePreview() {
  const [locked, setLocked] = useState(true);
  const stage = useAutoplay(() => setLocked((value) => !value), 1600);

  return (
    <div {...stage}>
      <LockToggle sound locked={locked} onLockedChange={setLocked} />
    </div>
  );
}
