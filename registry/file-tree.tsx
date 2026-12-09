"use client";

import { ChevronRight, FileText, Folder } from "lucide-react";

export interface FileTreeNode {
  id: string;
  label: string;
  children?: readonly FileTreeNode[];
}

export function FileTree({
  label,
  nodes,
  currentId,
  onSelect,
}: {
  label: string;
  nodes: readonly FileTreeNode[];
  currentId?: string;
  onSelect: (node: FileTreeNode) => void;
}) {
  const row =
    "flex min-h-11 w-full min-w-0 cursor-pointer items-center gap-2 rounded-lg px-2 py-1 text-start text-sm/5 text-label hover:bg-fill focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent";
  function render(items: readonly FileTreeNode[]) {
    return items.map((item) => (
      <li key={item.id}>
        {item.children ? (
          <details className="group/folder">
            <summary
              className={row + " list-none [&::-webkit-details-marker]:hidden"}
            >
              <ChevronRight
                size={14}
                aria-hidden="true"
                className="shrink-0 transition-transform group-open/folder:rotate-90 motion-reduce:transition-none"
              />
              <Folder
                size={16}
                aria-hidden="true"
                className="shrink-0 text-secondary-label"
              />
              <span className="min-w-0 wrap-anywhere">{item.label}</span>
            </summary>
            {item.children.length ? (
              <ul className="ms-3 border-s border-separator ps-2">
                {render(item.children)}
              </ul>
            ) : (
              <p className="px-3 py-2 text-sm/5 text-secondary-label">
                Empty folder
              </p>
            )}
          </details>
        ) : (
          <button
            type="button"
            aria-pressed={item.id === currentId}
            onClick={() => onSelect(item)}
            className={row + " aria-pressed:bg-fill aria-pressed:font-semibold"}
          >
            <FileText
              size={16}
              aria-hidden="true"
              className="ms-4 shrink-0 text-secondary-label"
            />
            <span className="min-w-0 wrap-anywhere">{item.label}</span>
          </button>
        )}
      </li>
    ));
  }
  return nodes.length ? (
    <ul aria-label={label} className="w-full min-w-0">
      {render(nodes)}
    </ul>
  ) : (
    <p className="text-sm/5 text-secondary-label">No files.</p>
  );
}
