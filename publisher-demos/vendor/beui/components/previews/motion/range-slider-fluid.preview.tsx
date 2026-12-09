// @ts-nocheck
"use client";

import { useState } from "react";

import { FluidSlider } from "../../motion/range-slider-fluid.tsx";

export function RangeSliderFluidPreview() {
  const [value, setValue] = useState(35);

  return (
    <div className="w-full max-w-sm">
      <FluidSlider
        sound
        value={value}
        onValueChange={setValue}
        label="Brightness"
        aria-label="Brightness"
      />
    </div>
  );
}
