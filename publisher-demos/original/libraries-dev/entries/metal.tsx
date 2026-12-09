import { useState } from "react";
import { MetalFx } from "metal-fx";
import { Action } from "../EffectControls";

export default function MetalDemo() {
  const [saved, setSaved] = useState(false);
  return (
    <MetalFx variant="button">
      <Action onClick={() => setSaved(!saved)}>
        {saved ? "Preset saved" : "Save preset"}
      </Action>
    </MetalFx>
  );
}
