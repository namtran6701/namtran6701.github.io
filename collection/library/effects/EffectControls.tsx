import type { ComponentProps } from "react";

export function Action(props: ComponentProps<"button">) {
  return (
    <button
      type="button"
      className="min-h-11 rounded-xl border border-separator bg-surface px-4 text-sm font-semibold text-label"
      {...props}
    />
  );
}

export function voiceSample() {
  return 0.52 + Math.sin(performance.now() / 250) * 0.23;
}
