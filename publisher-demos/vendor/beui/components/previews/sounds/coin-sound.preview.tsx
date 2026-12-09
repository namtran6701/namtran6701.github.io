// @ts-nocheck
"use client";

import { coinSound } from "../../../lib/sounds/coin.ts";
import { SoundPreviewPad } from "./sound-pad.tsx";

export function CoinSoundPreview() {
  return <SoundPreviewPad name="Coin" sounds={[coinSound]} />;
}
