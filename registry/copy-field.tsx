"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { actionClass } from "./app-controls";

export function CopyField({ label, value }: { label: string; value: string }) {
  const [result, setResult] = useState<{
    value: string;
    state: "copied" | "failed";
  }>();
  useEffect(() => {
    if (result?.state !== "copied") return;
    const timer = window.setTimeout(() => setResult(undefined), 2000);
    return () => window.clearTimeout(timer);
  }, [result]);

  const status = result?.value === value ? result.state : undefined;
  return (
    <div className="grid w-full min-w-0 gap-2 text-label">
      <p className="text-sm/5 font-medium">{label}</p>
      <div className="flex min-w-0 items-center gap-2 rounded-xl border border-separator bg-canvas px-2 py-1">
        <code className="min-w-0 flex-1 select-all px-1 text-sm/5 wrap-anywhere">
          {value}
        </code>
        <button
          type="button"
          title={status === "copied" ? "Copied" : "Copy " + label}
          aria-label={"Copy " + label}
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(value);
              setResult({ value, state: "copied" });
            } catch {
              setResult({ value, state: "failed" });
            }
          }}
          className={actionClass + " shrink-0"}
        >
          {status === "copied" ? (
            <Check size={16} aria-hidden="true" className="text-success" />
          ) : (
            <Copy size={16} aria-hidden="true" />
          )}
        </button>
      </div>
      <span
        role="status"
        className={
          status === "failed" ? "text-sm/5 text-destructive" : "sr-only"
        }
      >
        {status === "copied"
          ? "Copied."
          : status === "failed"
            ? "Copy failed. Select the value and copy it manually."
            : ""}
      </span>
    </div>
  );
}
