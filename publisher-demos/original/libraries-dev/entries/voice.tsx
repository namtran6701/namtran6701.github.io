import { useState } from "react";
import { VoiceBeam } from "voice-glow";
import { Action, voiceSample } from "../EffectControls";

export default function VoiceGlowDemo() {
  const [speaking, setSpeaking] = useState(false);
  return (
    <VoiceBeam level={speaking ? voiceSample : 0}>
      <div className="grid w-[min(16rem,65vw)] gap-3 rounded-2xl bg-neutral-900 px-4 py-4 text-center text-white">
        <span className="text-sm font-semibold">Voice response</span>
        <Action onClick={() => setSpeaking(!speaking)}>
          {speaking ? "Stop sample" : "Play sample"}
        </Action>
      </div>
    </VoiceBeam>
  );
}
