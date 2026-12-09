// @ts-nocheck
"use client";

import { QrCode } from "lucide-react";
import { useState } from "react";
import { Button } from "../../motion/button/index.tsx";
import { AnimatedQrCode, type QrCodeVariant } from "../../motion/qr-code.tsx";
import { Tabs, TabsList, TabsTrigger } from "../../motion/tabs.tsx";

const VARIANTS: { value: QrCodeVariant; label: string }[] = [
  { value: "swarm", label: "Swarm" },
  { value: "ripple", label: "Ripple" },
  { value: "scan", label: "Scan" },
  { value: "smoke", label: "Smoke" },
];

export function QrCodePreview() {
  const [variant, setVariant] = useState<QrCodeVariant>("swarm");
  const [shown, setShown] = useState(false);

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <Tabs value={variant} onValueChange={(v) => setVariant(v as QrCodeVariant)} variant="pill">
        <TabsList aria-label="Arrival style" wrapperClassName="w-auto">
          {VARIANTS.map((v) => (
            <TabsTrigger key={v.value} value={v.value} className="text-xs">
              {v.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
      <AnimatedQrCode value="https://beui.dev" shown={shown} variant={variant} />
      <Button size="sm" onClick={() => setShown((s) => !s)} aria-pressed={shown}>
        <QrCode className="size-4" aria-hidden />
        {shown ? "Hide code" : "Show code"}
      </Button>
    </div>
  );
}
