import type { ReactNode } from "react";
import type { AISidebarMessages } from "./messages.ts";

/** Folders and projects hold children; files and bookmarks are leaves. */
export type SidebarResourceKind = "folder" | "project" | "file" | "bookmark";

export interface SidebarResource {
  id: string;
  label: string;
  kind?: SidebarResourceKind;
  disabled?: boolean;
  children?: SidebarResource[];
}

export type SidebarResourceDropPosition = "before" | "inside" | "after";

export interface SidebarResourceMove {
  itemId: string;
  /** `null` moves the item to the end of the top level. */
  targetId: string | null;
  position: SidebarResourceDropPosition;
}

/** The keyboard moves available to a row, offered in its menu. */
export interface SidebarResourceMoveCommands {
  up?: () => void;
  down?: () => void;
  into?: { label: string; run: () => void };
  out?: () => void;
}

export interface SidebarResourceMenuControls {
  close: () => void;
  rename: () => void;
  moves: SidebarResourceMoveCommands;
}

export interface AISidebarProps {
  items?: SidebarResource[];
  defaultItems?: SidebarResource[];
  onItemsChange?: (items: SidebarResource[]) => void;
  /** Reject to roll the move back. */
  onMove?: (move: SidebarResourceMove) => void | Promise<void>;
  onMoveError?: (error: unknown, move: SidebarResourceMove) => void;
  /** Reject to roll the rename back. */
  onRename?: (item: SidebarResource, label: string) => void | Promise<void>;
  activeId?: string | null;
  defaultActiveId?: string | null;
  onActiveChange?: (id: string) => void;
  defaultExpandedIds?: string[];
  renderIcon?: (item: SidebarResource) => ReactNode;
  renderMenu?: (
    item: SidebarResource,
    controls: SidebarResourceMenuControls,
  ) => ReactNode;
  ariaLabel?: string;
  className?: string;
  labels?: Partial<AISidebarMessages>;
}

export interface FlatResource {
  item: SidebarResource;
  depth: number;
  parentId: string | null;
}

export interface DropTarget {
  /** `null` is the top-level drop zone below the tree. */
  id: string | null;
  position: SidebarResourceDropPosition;
}
