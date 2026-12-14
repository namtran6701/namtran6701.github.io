import type { ReactNode, RefObject } from "react";
import type { TableMessages } from "./messages.ts";

export type SortDirection = "asc" | "desc";

export interface SortState {
  key: string;
  direction: SortDirection;
}

export type InsertPosition = "before" | "after";

export interface TableColumn<T> {
  /** Unique column id; also the row field read when there is no `cell`. */
  key: string;
  header: ReactNode;
  /** Custom cell renderer. Without it the cell shows `row[key]`. */
  cell?: (row: T) => ReactNode;
  /** Value to sort by. Without it the column sorts by `row[key]`. */
  sortValue?: (row: T) => string | number;
  sortable?: boolean;
  /** Renders the cell as an input when the column has no `cell`. */
  editable?: boolean;
  align?: "left" | "center" | "right";
  /** CSS width, e.g. "180px" or "12rem". */
  width?: string;
}

/** A data row paired with its stable id. */
export interface TableRow<T> {
  row: T;
  id: string;
}

export type HeaderCellRefs = RefObject<
  Record<string, HTMLTableCellElement | null>
>;

export interface TableProps<T> {
  data: T[];
  columns: TableColumn<T>[];
  /** Stable id per row. Default: the row's index. */
  getRowId?: (row: T, index: number) => string;
  selectable?: boolean;
  selectedRowIds?: string[];
  defaultSelectedRowIds?: string[];
  onSelectionChange?: (ids: string[]) => void;
  sort?: SortState | null;
  defaultSort?: SortState | null;
  onSortChange?: (sort: SortState | null) => void;
  resizable?: boolean;
  minColumnWidth?: number;
  onColumnResize?: (key: string, width: number) => void;
  reorderable?: boolean;
  onColumnOrderChange?: (keys: string[]) => void;
  onCellEdit?: (rowId: string, columnKey: string, value: string) => void;
  onColumnRename?: (columnKey: string, value: string) => void;
  onInsertRow?: (index: number, position: InsertPosition) => void;
  onDeleteRow?: (rowId: string, index: number) => void;
  onInsertColumn?: (index: number, position: InsertPosition) => void;
  onDeleteColumn?: (columnKey: string, index: number) => void;
  rowHeight?: number;
  height?: number;
  overscan?: number;
  onEndReached?: () => void;
  loading?: boolean;
  skeletonRows?: number;
  emptyState?: ReactNode;
  labels?: Partial<TableMessages>;
  className?: string;
}
