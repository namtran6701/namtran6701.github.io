"use client";
import type { ButtonHTMLAttributes } from "react";
import { twMerge } from "tailwind-merge";

export function NamButton({
  variant = "primary",
  className = "",
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "outline";
}) {
  const variants = {
    primary: "bg-accent text-on-accent hover:bg-accent/85",
    secondary: "bg-fill text-accent hover:bg-separator",
    outline: "border border-separator bg-surface text-label hover:bg-fill",
  };
  return (
    <button
      type={type}
      className={twMerge(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
