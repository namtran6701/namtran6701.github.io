import { useState } from "react";
import { BotAvatar } from "bot-avatars";
import { Action } from "../EffectControls";

export default function BotAvatarDemo() {
  const [working, setWorking] = useState(false);
  return (
    <div className="grid justify-items-center gap-3">
      <BotAvatar type="clover" state={working ? "working" : "default"} />
      <Action onClick={() => setWorking(!working)}>
        {working ? "End work" : "Show working state"}
      </Action>
    </div>
  );
}
