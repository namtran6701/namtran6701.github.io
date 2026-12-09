// @ts-nocheck
"use client";

import { ThinkingShimmer } from "../../agents/loading-states/thinking-shimmer.tsx";

export function ThinkingShimmerPreview() {
  return (
    <ThinkingShimmer className="text-lg" duration={1.8}>
      Thinking…
    </ThinkingShimmer>
  );
}
