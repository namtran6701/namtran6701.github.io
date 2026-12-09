"use client";

import { ArrowDown, ArrowDownUp, ArrowUp } from "lucide-react";
import { useState, type ReactNode } from "react";

export interface TableColumn<Row> {
  id: string;
  label: string;
  cell: (row: Row) => ReactNode;
  compare?: (a: Row, b: Row) => number;
  numeric?: boolean;
}

export function SortableDataTable<Row>({
  label,
  columns,
  rows,
  rowKey,
  selection,
  onSelectionChange,
  empty = "No results.",
}: {
  label: string;
  columns: readonly TableColumn<Row>[];
  rows: readonly Row[];
  rowKey: (row: Row) => string;
  selection?: readonly string[];
  onSelectionChange?: (ids: string[]) => void;
  empty?: string;
}) {
  const [sort, setSort] = useState<{ id: string; descending: boolean }>();
  const compare = columns.find((column) => column.id === sort?.id)?.compare;
  const sorted =
    compare && sort
      ? [...rows].sort((a, b) =>
          sort.descending ? compare(b, a) : compare(a, b),
        )
      : rows;
  if (!columns.length) return null;

  return (
    <div
      role="region"
      aria-label={label}
      tabIndex={0}
      className="@container w-full max-w-full overflow-x-auto rounded-xl border border-separator bg-surface text-label focus-visible:outline-2 focus-visible:outline-accent"
    >
      <table className="w-full border-collapse text-sm/5">
        <caption className="sr-only">{label}</caption>
        <thead className="bg-canvas">
          <tr>
            {onSelectionChange && (
              <th scope="col" className="w-11 py-2">
                <span className="sr-only">Select row</span>
              </th>
            )}
            {columns.map((column) => {
              const current = sort?.id === column.id;
              const Icon = current
                ? sort.descending
                  ? ArrowDown
                  : ArrowUp
                : ArrowDownUp;
              return (
                <th
                  key={column.id}
                  scope="col"
                  aria-sort={
                    current
                      ? sort.descending
                        ? "descending"
                        : "ascending"
                      : undefined
                  }
                  className={
                    "px-1 text-xs/4 font-medium @min-[16rem]:px-3 @min-[16rem]:text-sm/5 " +
                    (column.numeric ? "text-end" : "text-start")
                  }
                >
                  {column.compare ? (
                    <button
                      type="button"
                      onClick={() =>
                        setSort({
                          id: column.id,
                          descending: current ? !sort.descending : false,
                        })
                      }
                      className="inline-flex min-h-11 cursor-pointer items-center gap-1 rounded-lg py-1 text-inherit hover:underline focus-visible:outline-2 focus-visible:outline-accent @min-[16rem]:gap-2"
                    >
                      {column.label}
                      <Icon
                        size={14}
                        aria-hidden="true"
                        className="shrink-0 text-secondary-label"
                      />
                    </button>
                  ) : (
                    <span className="inline-block py-3">{column.label}</span>
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {sorted.map((row) => {
            const key = rowKey(row);
            const chosen = selection?.includes(key) ?? false;
            return (
              <tr
                key={key}
                className="border-t border-separator hover:bg-canvas"
              >
                {onSelectionChange && (
                  <td>
                    <label className="flex size-11 cursor-pointer items-center justify-center">
                      <input
                        type="checkbox"
                        aria-label={"Select " + key}
                        checked={chosen}
                        onChange={() =>
                          onSelectionChange(
                            chosen
                              ? (selection ?? []).filter((id) => id !== key)
                              : [...(selection ?? []), key],
                          )
                        }
                        className="size-4 accent-accent"
                      />
                    </label>
                  </td>
                )}
                {columns.map((column) => (
                  <td
                    key={column.id}
                    className={
                      "px-1 py-2 wrap-anywhere @min-[16rem]:px-3 " +
                      (column.numeric
                        ? "text-end whitespace-nowrap tabular-nums"
                        : "")
                    }
                  >
                    {column.cell(row)}
                  </td>
                ))}
              </tr>
            );
          })}
          {!sorted.length && (
            <tr>
              <td
                colSpan={columns.length + (onSelectionChange ? 1 : 0)}
                className="p-4 text-center text-secondary-label"
              >
                {empty}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
