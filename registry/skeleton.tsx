import { twMerge } from "tailwind-merge";

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      data-slot="skeleton"
      className={twMerge(
        "rounded-lg bg-fill motion-safe:animate-pulse",
        className,
      )}
    />
  );
}
