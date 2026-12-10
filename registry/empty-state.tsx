"use client";
export interface EmptyStateProps {
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}
export function EmptyState({
  title = "A little space for your next idea.",
  description = "Create your first project and make something worth keeping.",
  actionLabel = "Create Project",
  onAction,
}: EmptyStateProps) {
  return (
    <section className="w-full max-w-md rounded-[26px] border border-dashed border-separator bg-surface p-8 text-center text-label">
      <div
        aria-hidden="true"
        className="mx-auto mb-5 flex size-12 items-center justify-center rounded-xl bg-fill text-2xl text-secondary-label"
      >
        +
      </div>
      <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
      <p className="mx-auto mt-2 max-w-64 text-sm leading-relaxed text-secondary-label">
        {description}
      </p>
      <button
        type="button"
        onClick={onAction}
        className="mt-5 min-h-11 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-on-accent transition-colors hover:bg-accent/85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        {actionLabel}
      </button>
    </section>
  );
}
