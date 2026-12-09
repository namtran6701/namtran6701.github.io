// @ts-nocheck
"use client";

import { InlineSlider } from "../../motion/range-slider-inline.tsx";

export function InlineSliderPreview() {
  return (
    <div className="w-full max-w-sm">
      <InlineSlider
        sound
        defaultValue={48}
        min={8}
        max={128}
        step={8}
        label="Icon size"
        aria-label="Icon size"
        formatValueText={(value) => `${value} pixels`}
      />
    </div>
  );
}
