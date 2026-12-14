import type { ReactNode } from "react";
import type { PriceTargetFanMessages } from "./messages.ts";

export interface PriceHistoryPoint {
  /** ISO date, e.g. "2026-09-14". Points must ascend with unique dates. */
  date: string;
  price: number;
}

export interface PriceTarget {
  /** Unique name shown in the header and labels, e.g. "High". */
  key: string;
  price: number;
  analysts: number;
  /** Projection color. Defaults to success, accent and warning in order. */
  color?: string;
}

export type PriceTargetFanActive = { type: "target"; key: string } | { type: "history"; date: string };

export interface PriceTargetFanProps {
  children?: ReactNode;
  className?: string;
  label?: string;
  current: number;
  /** Exactly three targets: high, mean, low. */
  targets: PriceTarget[];
  /** Axis label overrides; the horizon also titles the target card. */
  dates?: { start?: string; mid?: string; horizon?: string };
  history?: PriceHistoryPoint[];
  active?: PriceTargetFanActive | null;
  defaultActive?: PriceTargetFanActive | null;
  onActiveChange?: (active: PriceTargetFanActive | null) => void;
  labels?: Partial<PriceTargetFanMessages>;
}
