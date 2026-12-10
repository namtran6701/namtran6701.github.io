"use client";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import { twMerge } from "tailwind-merge";

type Variant = "primary" | "secondary" | "ghost" | "outline";
type Size = "md" | "sm" | "icon";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-on-accent hover:bg-accent/85",
  secondary: "bg-fill text-accent hover:bg-separator",
  ghost: "text-accent hover:bg-fill",
  outline: "border border-separator bg-surface text-label hover:bg-fill",
};

// Compact sizes keep their look; the invisible ::before stretches the target to 44px.
const sizes: Record<Size, string> = {
  md: "min-h-11 rounded-full px-5 py-2.5",
  sm: "h-8 rounded-full px-3 text-xs before:absolute before:top-1/2 before:left-1/2 before:size-full before:min-h-11 before:min-w-11 before:-translate-1/2",
  icon: "size-11 rounded-full",
};

function buttonClass(variant: Variant, size: Size, className?: string) {
  return twMerge(
    "relative inline-flex items-center justify-center gap-2 text-[0.9375rem]/5 font-semibold transition-[color,background-color,transform] duration-200 select-none active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100 motion-reduce:transition-colors motion-reduce:active:scale-100",
    variants[variant],
    sizes[size],
    className,
  );
}

export function NamButton({
  variant = "primary",
  size = "md",
  loading = false,
  className,
  type = "button",
  disabled,
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
}) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={buttonClass(
        variant,
        size,
        twMerge(
          loading && "disabled:cursor-progress disabled:opacity-100",
          className,
        ),
      )}
      {...props}
    >
      {/* The label stays in place while loading so the width doesn't jump. */}
      <span
        className={twMerge(
          "inline-flex items-center gap-2",
          loading && "opacity-0",
        )}
      >
        {children}
      </span>
      {loading && (
        <span
          aria-hidden="true"
          className="absolute size-4 animate-spin rounded-full border-2 border-current border-t-transparent motion-reduce:animate-none"
        />
      )}
    </button>
  );
}

export function NamButtonLink({
  variant = "primary",
  size = "md",
  className,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant;
  size?: Size;
}) {
  return <a className={buttonClass(variant, size, className)} {...props} />;
}
