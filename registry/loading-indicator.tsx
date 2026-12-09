// Inspired by https://beui.dev/components/motion/loader
import { LoaderCircle } from "lucide-react";
import { twMerge } from "tailwind-merge";

export interface LoadingIndicatorProps {
  label: string;
  variant?: "dots" | "bars" | "spinner";
  className?: string;
}

const delays = [0, 150, 300];

export function LoadingIndicator({
  label,
  variant = "dots",
  className,
}: LoadingIndicatorProps) {
  return (
    <span
      role="status"
      className={twMerge(
        "inline-flex max-w-full items-center gap-3 text-sm/5 wrap-anywhere text-label",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="inline-flex h-5 w-8 shrink-0 items-center justify-center gap-1 text-info"
      >
        {variant === "spinner" ? (
          <LoaderCircle size={16} className="motion-safe:animate-spin" />
        ) : (
          delays.map((delay) => (
            <span
              key={delay}
              style={{ animationDelay: `${delay}ms` }}
              className={twMerge(
                "w-1.5 rounded-full bg-current motion-safe:animate-pulse",
                variant === "bars" ? "h-4" : "h-1.5",
              )}
            />
          ))
        )}
      </span>
      {label}
    </span>
  );
}
