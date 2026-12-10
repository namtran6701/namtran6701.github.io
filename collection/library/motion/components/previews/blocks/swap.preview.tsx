// @ts-nocheck
"use client";

import { MultiChainSwap } from "../../motion/swap.tsx";

export function SwapPreview() {
  return (
    <div className="flex w-full items-center justify-center">
      <MultiChainSwap />
    </div>
  );
}
