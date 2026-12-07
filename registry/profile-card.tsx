"use client";
export interface ProfileCardProps {
  name?: string;
  role?: string;
  initials?: string;
  available?: boolean;
  onContact?: () => void;
}

export function ProfileCard({
  name = "Alex Morgan",
  role = "Product designer & maker",
  initials = "AM",
  available = true,
  onContact,
}: ProfileCardProps) {
  return (
    <article className="w-full max-w-80 rounded-2xl border border-separator bg-surface p-6 text-label shadow-sm">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div
          className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-fill text-xl font-semibold text-label"
          aria-hidden="true"
        >
          {initials}
        </div>
        <span className="rounded-full bg-fill px-3 py-1 text-xs text-secondary-label">
          {available ? "Available for work" : "Currently booked"}
        </span>
      </div>
      <h3 className="text-xl font-semibold tracking-tight">{name}</h3>
      <p className="mt-1 text-sm text-secondary-label">{role}</p>
      <button
        type="button"
        onClick={onContact}
        className="mt-6 flex min-h-11 w-full items-center justify-center rounded-xl bg-accent px-4 py-3 text-sm font-medium text-on-accent transition-colors hover:bg-accent/85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        Get in touch{" "}
        <span className="ml-2" aria-hidden="true">
          ↗
        </span>
      </button>
    </article>
  );
}
