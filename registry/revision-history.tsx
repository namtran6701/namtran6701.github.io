"use client";

import { useId } from "react";

export interface RevisionChange {
  id: string;
  field: string;
  before: string | null;
  after: string | null;
}

export interface RevisionEntry {
  id: string;
  label: string;
  author: string;
  time: string;
  dateTime?: string;
  changes: readonly RevisionChange[];
}

export interface RevisionHistoryProps {
  title: string;
  revisions: readonly RevisionEntry[];
  selectedId?: string;
  onSelect: (id: string) => void;
}

export function RevisionHistory({
  title,
  revisions,
  selectedId,
  onSelect,
}: RevisionHistoryProps) {
  const id = useId();
  const active =
    revisions.find((revision) => revision.id === selectedId) ?? revisions[0];

  return (
    <section
      aria-labelledby={id + "-title"}
      className="grid w-full min-w-0 gap-3 text-label"
    >
      <h3 id={id + "-title"} className="text-sm/5 font-semibold wrap-anywhere">
        {title}
      </h3>
      {active ? (
        <>
          <label className="grid min-w-0 gap-1 text-sm/5 font-medium">
            Revision
            <select
              value={active.id}
              onChange={(event) => onSelect(event.currentTarget.value)}
              className="min-h-11 w-full min-w-0 rounded-xl border border-secondary-label/65 bg-surface px-2 py-2 text-sm/5 text-label focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
            >
              {revisions.map((revision) => (
                <option key={revision.id} value={revision.id}>
                  {revision.label}
                </option>
              ))}
            </select>
          </label>
          <div
            role="region"
            aria-labelledby={id + "-revision"}
            className="min-w-0 rounded-xl border border-separator bg-canvas p-3"
          >
            <h4
              id={id + "-revision"}
              className="text-sm/5 font-semibold wrap-anywhere"
            >
              {active.label}
            </h4>
            <p className="mt-1 text-xs/4 wrap-anywhere text-secondary-label">
              {active.author} ·{" "}
              <time dateTime={active.dateTime}>{active.time}</time>
            </p>
            {active.changes.length ? (
              <dl className="mt-3 grid gap-3">
                {active.changes.map((change) => (
                  <div
                    key={change.id}
                    className="grid min-w-0 gap-1 border-t border-separator pt-2"
                  >
                    <dt className="text-xs/4 font-semibold wrap-anywhere">
                      {change.field}
                    </dt>
                    <dd className="grid grid-cols-2 gap-2 text-sm/5 wrap-anywhere">
                      <span className="min-w-0">
                        <span className="block text-xs/4 text-secondary-label">
                          Before
                        </span>
                        {change.before ?? "No value"}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs/4 text-secondary-label">
                          After
                        </span>
                        {change.after ?? "No value"}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="mt-2 text-sm/5 text-secondary-label">
                No recorded changes.
              </p>
            )}
          </div>
        </>
      ) : (
        <p className="text-sm/5 text-secondary-label">No revisions yet.</p>
      )}
    </section>
  );
}
