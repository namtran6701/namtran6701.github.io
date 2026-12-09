"use client";

// Inspired by https://beui.dev/components/motion/tilt-card
import { useReducedMotion } from "motion/react";
import { type PointerEvent, type ReactNode } from "react";
import { twMerge } from "tailwind-merge";

export interface TiltCardProps {
  children: ReactNode;
  className?: string;
}

export function TiltCard({ children, className }: TiltCardProps) {
  const reduceMotion = useReducedMotion();

  function tilt(event: PointerEvent<HTMLDivElement>) {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const surface = event.currentTarget;
    const bounds = surface.getBoundingClientRect();
    const x =
      Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width)) -
      0.5;
    const y =
      Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height)) -
      0.5;
    surface.style.setProperty("--tilt-x", `${-y * 12}deg`);
    surface.style.setProperty("--tilt-y", `${x * 12}deg`);
    surface.style.setProperty("--glare-x", `${(x + 0.5) * 100}%`);
    surface.style.setProperty("--glare-y", `${(y + 0.5) * 100}%`);
  }

  return (
    <div
      onPointerMove={tilt}
      onPointerLeave={(event) => {
        event.currentTarget.style.removeProperty("--tilt-x");
        event.currentTarget.style.removeProperty("--tilt-y");
      }}
      className={twMerge(
        "group relative isolate w-full min-w-0 rounded-[1.25rem] border border-separator bg-surface text-label shadow-sm [transform:perspective(820px)_rotateX(var(--tilt-x,0deg))_rotateY(var(--tilt-y,0deg))] transition-transform duration-200 ease-out motion-reduce:transform-none motion-reduce:transition-none",
        className,
      )}
    >
      {children}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] bg-[radial-gradient(circle_at_var(--glare-x,50%)_var(--glare-y,50%),var(--fill),transparent_64%)] opacity-0 transition-opacity duration-200 group-hover:opacity-75 motion-reduce:hidden"
      />
    </div>
  );
}
