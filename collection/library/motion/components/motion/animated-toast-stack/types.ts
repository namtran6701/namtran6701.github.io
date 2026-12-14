import type { ReactNode } from "react";

export type ToastStatus = "neutral" | "info" | "loading" | "success" | "error";

export type ToastPosition =
  | "top-left"
  | "top-center"
  | "top-right"
  | "bottom-left"
  | "bottom-center"
  | "bottom-right";

export interface AnimatedToastAction {
  label: ReactNode;
  onClick: (toast: AnimatedToast) => void;
}

export interface ToastInput {
  /** Generated when omitted. */
  id?: string;
  title: ReactNode;
  description?: ReactNode;
  /** Default: "neutral" */
  status?: ToastStatus;
  /** Replaces the status icon. */
  icon?: ReactNode;
  action?: AnimatedToastAction;
  /** Milliseconds before auto-dismiss; 0 or less keeps it open. */
  duration?: number;
  /** Set false to hide the close button and block swipe. */
  dismissible?: boolean;
}

export interface AnimatedToast extends ToastInput {
  id: string;
  /** When the countdown started; set by `useAnimatedToastStack`. */
  createdAt?: number;
}

export interface ToastClassNames {
  root?: string;
  surface?: string;
  item?: string;
  iconWrap?: string;
  content?: string;
  title?: string;
  description?: string;
  action?: string;
  close?: string;
}

export interface UseAnimatedToastStackOptions {
  initialToasts?: ToastInput[];
  /** Milliseconds. Default: 4200 */
  defaultDuration?: number;
  /** Keep only the newest this many toasts. */
  limit?: number;
}
