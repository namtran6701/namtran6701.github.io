import type { ReactNode } from "react";

export function AppPreview({ children }: { children: ReactNode }) {
  return (
    <div className="w-full max-w-sm min-w-0 rounded-[1.25rem] border border-separator bg-surface p-3 text-label sm:p-4">
      {children}
    </div>
  );
}

export const demoDetail = "mt-3 text-sm/5 wrap-anywhere text-secondary-label";
