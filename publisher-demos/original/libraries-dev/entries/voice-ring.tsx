import { useState } from "react";
import { VoiceRing } from "voice-ring";
import { Action, voiceSample } from "../EffectControls";

export default function VoiceRingDemo() {
  const [speaking, setSpeaking] = useState(false);
  return (
    <div className="grid justify-items-center gap-2">
      <VoiceRing
        size={136}
        state={speaking ? "speaking" : "idle"}
        level={speaking ? voiceSample : 0}
      />
      <Action onClick={() => setSpeaking(!speaking)}>
        {speaking ? "Stop sample" : "Play sample"}
      </Action>
    </div>
  );
}
