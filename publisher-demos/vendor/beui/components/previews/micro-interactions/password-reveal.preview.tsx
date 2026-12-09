// @ts-nocheck
"use client";

import { useState } from "react";
import { PasswordReveal } from "../../motion/password-reveal.tsx";
import { useAutoplay } from "./autoplay.ts";

export function PasswordRevealPreview() {
  const [visible, setVisible] = useState(false);
  const stage = useAutoplay(() => setVisible((value) => !value), 1800);

  return (
    <div {...stage} className="w-64">
      <PasswordReveal
        sound
        defaultValue="hunter2-beui"
        visible={visible}
        onVisibleChange={setVisible}
      />
    </div>
  );
}
