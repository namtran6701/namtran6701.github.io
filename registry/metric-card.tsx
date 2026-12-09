import type { ReactNode } from "react";

export function MetricCard({
  label,
  value,
  delta,
  context,
  children,
}: {
  label: string;
  value: ReactNode;
  delta?: string;
  context?: string;
  children?: ReactNode;
}) {
  return (
    <section
      aria-label={label}
      className="grid w-full min-w-0 gap-2 rounded-[1.25rem] border border-separator bg-surface p-4 text-label"
    >
      <p className="text-sm/5 font-medium text-secondary-label">{label}</p>
      <p className="text-[2rem]/[1.2] font-semibold tracking-tight wrap-anywhere tabular-nums">
        {value}
      </p>
      {(delta || context) && (
        <p className="flex flex-wrap gap-x-2 text-sm/5">
          <span className="font-medium">{delta}</span>
          <span className="text-secondary-label">{context}</span>
        </p>
      )}
      {children}
    </section>
  );
}
