import { useEffect, useRef, useState } from "react";
import { ImageGeneration, type ImageGenerationHandle } from "img-fx";
import { Action } from "../EffectControls";

function sampleImage() {
  const canvas = document.createElement("canvas");
  canvas.width = 360;
  canvas.height = 200;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";
  const color = ctx.createLinearGradient(0, 200, 360, 0);
  color.addColorStop(0, "#2455c4");
  color.addColorStop(1, "#40c9a2");
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, 360, 200);
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 30px system-ui";
  ctx.fillText("Weekly report", 27, 63);
  for (const [index, height] of [
    40, 57, 50, 73, 63, 85, 76, 90, 82,
  ].entries()) {
    ctx.fillRect(27 + index * 34, 174 - height, 19, height);
  }
  return canvas.toDataURL();
}

export default function ImageFxDemo() {
  const effect = useRef<ImageGenerationHandle>(null);
  const [images, setImages] = useState<string[]>([]);
  useEffect(() => setImages([sampleImage()]), []);
  return (
    <div className="grid w-full max-w-xs justify-items-center gap-3">
      <ImageGeneration ref={effect} images={images} preset="pixels-organic">
        <div className="h-32 w-[min(15rem,65vw)] rounded-2xl bg-fill" />
      </ImageGeneration>
      <Action onClick={() => effect.current?.triggerReveal()}>
        Reveal report
      </Action>
    </div>
  );
}
