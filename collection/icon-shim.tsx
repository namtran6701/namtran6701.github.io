import {
  ArrowDownIcon,
  CheckIcon,
  ChevronRightIcon,
  CopyIcon,
  Loader2Icon,
  PanelLeftIcon,
  SquareIcon,
  XIcon,
} from "lucide-react";
import type { ComponentProps } from "react";

const icons = {
  ArrowDownIcon,
  CheckIcon,
  ChevronRightIcon,
  CopyIcon,
  Loader2Icon,
  PanelLeftIcon,
  XIcon,
};

export function IconPlaceholder({
  lucide,
  className,
}: ComponentProps<typeof SquareIcon> & {
  lucide: string;
  tabler?: string;
  hugeicons?: string;
  phosphor?: string;
  remixicon?: string;
}) {
  const Icon = icons[lucide as keyof typeof icons] ?? SquareIcon;
  return <Icon aria-hidden="true" className={className} />;
}
