import { useRef, useState } from "react";
import { Check } from "lucide-react";
import { DistortionWave } from "distortion-waves";

export default function DistortionDemo() {
  const [confirmed, setConfirmed] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  return (
    <DistortionWave
      revealed={confirmed}
      source={button}
      className="w-full max-w-xs overflow-hidden rounded-2xl border border-separator"
      revealedContent={
        <div className="grid min-h-40 justify-items-center gap-2 bg-surface p-4 pt-8 text-sm font-semibold">
          <Check size={21} aria-hidden="true" /> Export ready
        </div>
      }
      overlay={
        <div className="absolute inset-x-0 bottom-3 grid place-items-center">
          <button
            ref={button}
            type="button"
            className="min-h-11 rounded-xl bg-label px-4 text-sm font-medium text-surface"
            onClick={() => setConfirmed(!confirmed)}
          >
            {confirmed ? "Reset demo" : "Export report"}
          </button>
        </div>
      }
    >
      <div className="grid min-h-40 justify-items-center bg-surface p-6 text-sm font-semibold">
        Weekly metrics
      </div>
    </DistortionWave>
  );
}
