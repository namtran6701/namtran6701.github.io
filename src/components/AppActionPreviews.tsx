import {
  ChartNoAxesColumn,
  CircleHelp,
  FileText,
  LayoutDashboard,
  Settings,
} from "lucide-react";
import { useRef, useState, type ReactNode } from "react";
import { ActionMenu } from "../../registry/action-menu";
import { actionClass } from "../../registry/app-controls";
import { AppThemeToggle } from "../../registry/app-theme-toggle";
import { BulkActionBar } from "../../registry/bulk-action-bar";
import { CommandPalette } from "../../registry/command-palette";
import { ConfirmationDialog } from "../../registry/confirmation-dialog";
import { CopyField } from "../../registry/copy-field";
import { FilterPopover } from "../../registry/filter-popover";
import { HelpTooltip } from "../../registry/help-tooltip";
import { KeyboardShortcuts } from "../../registry/keyboard-shortcuts";
import { NotificationInbox } from "../../registry/notification-inbox";
import { RecordDrawer } from "../../registry/record-drawer";
import { ToastStack, type AppToast } from "../../registry/toast-stack";
import {
  WorkspaceSidebar,
  type SidebarDestination,
} from "../../registry/workspace-sidebar";
import { AppPreview, demoDetail } from "./AppPreviewSurface";

function MenuPreview() {
  const [format, setFormat] = useState("PDF");
  return (
    <AppPreview>
      <ActionMenu
        label="Export format"
        actions={["PDF", "CSV"].map((name) => ({
          id: name,
          label: name,
          icon: <FileText size={16} />,
          onSelect: () => setFormat(name),
        }))}
      />
      <p role="status" className={demoDetail}>
        Selected: {format}
      </p>
    </AppPreview>
  );
}

function FilterPreview() {
  const [review, setReview] = useState(false);
  const [mine, setMine] = useState(false);
  return (
    <AppPreview>
      <FilterPopover
        label="Report filters"
        count={Number(review) + Number(mine)}
      >
        <label className="flex min-h-11 items-center gap-2 text-sm/5">
          <input
            type="checkbox"
            className="size-4 accent-accent"
            checked={review}
            onChange={(event) => setReview(event.currentTarget.checked)}
          />
          In review
        </label>
        <label className="flex min-h-11 items-center gap-2 text-sm/5">
          <input
            type="checkbox"
            className="size-4 accent-accent"
            checked={mine}
            onChange={(event) => setMine(event.currentTarget.checked)}
          />
          Assigned to me
        </label>
      </FilterPopover>
      <p role="status" className={demoDetail}>
        {review || mine
          ? [review && "In review", mine && "Assigned to me"]
              .filter(Boolean)
              .join(" · ")
          : "All reports"}
      </p>
    </AppPreview>
  );
}

const definition = "Revenue expected to be earned in the selected month.";
function TooltipPreview() {
  const [expanded, setExpanded] = useState(false);
  return (
    <AppPreview>
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm/5 font-semibold">Projected revenue</span>
        <HelpTooltip text={definition}>
          <button
            type="button"
            aria-label="About projected revenue"
            aria-expanded={expanded}
            className={actionClass}
            onClick={() => setExpanded(!expanded)}
          >
            <CircleHelp size={16} aria-hidden="true" />
          </button>
        </HelpTooltip>
      </div>
      {expanded && <p className={demoDetail}>{definition}</p>}
    </AppPreview>
  );
}

function PalettePreview() {
  const [view, setView] = useState("Workspace");
  return (
    <AppPreview>
      <CommandPalette
        actions={["Forecasts", "Exports", "Team settings"].map((label) => ({
          id: label.toLowerCase(),
          label,
          onSelect: () => setView(label),
        }))}
      />
      <p role="status" className={demoDetail}>
        Current view: {view}
      </p>
    </AppPreview>
  );
}

function DrawerPreview() {
  return (
    <AppPreview>
      <p className="mb-3 text-sm/5 font-semibold">Northstar reporting</p>
      <RecordDrawer
        trigger="View record"
        title="Northstar"
        description="December revenue forecast"
      >
        <dl className="divide-y divide-separator rounded-xl border border-separator px-3 text-sm/5">
          {[
            ["Owner", "Morgan Lee"],
            ["Forecast", "$12,500"],
            ["Status", "In review"],
          ].map(([label, value]) => (
            <div
              key={label}
              className="flex flex-wrap justify-between gap-x-2 py-3"
            >
              <dt>{label}</dt>
              <dd className="font-medium">{value}</dd>
            </div>
          ))}
        </dl>
      </RecordDrawer>
    </AppPreview>
  );
}

function ConfirmPreview() {
  const [removed, setRemoved] = useState(false);
  return (
    <AppPreview>
      {removed ? (
        <button
          type="button"
          className={actionClass}
          onClick={() => setRemoved(false)}
        >
          Restore example
        </button>
      ) : (
        <ConfirmationDialog
          trigger="Remove draft"
          title="Remove December draft?"
          description="The draft will be removed from the workspace."
          confirmLabel="Remove draft"
          destructive
          onConfirm={() => setRemoved(true)}
        />
      )}
      <p role="status" className={demoDetail}>
        {removed ? "Draft removed." : "Draft: December forecast"}
      </p>
    </AppPreview>
  );
}

const destinations = [
  {
    id: "overview",
    label: "Overview",
    href: "#collection",
    icon: <LayoutDashboard />,
  },
  {
    id: "reports",
    label: "Reports",
    href: "#collection",
    icon: <ChartNoAxesColumn />,
  },
  {
    id: "settings",
    label: "Settings",
    href: "#design-principles",
    icon: <Settings />,
  },
];
function SidebarPreview() {
  const [destination, setDestination] = useState<SidebarDestination>(
    destinations[0],
  );
  return (
    <div className="flex w-full max-w-sm flex-wrap items-start gap-3">
      <WorkspaceSidebar
        label="Workspace sidebar"
        items={destinations}
        current={destination.id}
        onNavigate={(event, item) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
            return;
          event.preventDefault();
          setDestination(item);
        }}
      />
      <p
        role="status"
        className="min-w-0 flex-1 rounded-xl border border-separator bg-surface p-3 text-sm/5 font-semibold wrap-anywhere text-label"
      >
        {destination.label}
      </p>
    </div>
  );
}

const demoRows = ["November draft", "December draft"];
function BulkPreview() {
  const [rows, setRows] = useState(demoRows);
  const [checked, setChecked] = useState<string[]>([]);
  const [status, setStatus] = useState("");
  return (
    <AppPreview>
      <div className="grid gap-1">
        {rows.map((row) => (
          <label
            key={row}
            className="flex min-h-11 items-center gap-2 text-sm/5"
          >
            <input
              type="checkbox"
              className="size-4 accent-accent"
              checked={checked.includes(row)}
              onChange={(event) =>
                setChecked(
                  event.currentTarget.checked
                    ? [...checked, row]
                    : checked.filter((id) => id !== row),
                )
              }
            />
            {row}
          </label>
        ))}
      </div>
      <BulkActionBar count={checked.length} onClear={() => setChecked([])}>
        <button
          type="button"
          className={actionClass}
          onClick={() => {
            setRows(rows.filter((row) => !checked.includes(row)));
            setStatus(checked.length + " archived");
            setChecked([]);
          }}
        >
          Archive
        </button>
      </BulkActionBar>
      {status && (
        <p role="status" className={demoDetail}>
          {status}
        </p>
      )}
      {rows.length < demoRows.length && (
        <button
          type="button"
          className={actionClass + " mt-2"}
          onClick={() => {
            setRows(demoRows);
            setStatus("");
          }}
        >
          Restore drafts
        </button>
      )}
    </AppPreview>
  );
}

function ThemePreview() {
  const [mode, setMode] = useState<"light" | "dark">("light");
  return (
    <AppPreview>
      <div
        className="flex min-w-0 flex-wrap items-center justify-between gap-2 rounded-xl border border-separator p-3 text-sm/5"
        style={{ colorScheme: mode, background: "Canvas", color: "CanvasText" }}
      >
        <span>{mode === "light" ? "Light appearance" : "Dark appearance"}</span>
        <AppThemeToggle mode={mode} onModeChange={setMode} />
      </div>
    </AppPreview>
  );
}

function ToastPreview() {
  const nextId = useRef(0);
  const [items, setItems] = useState<AppToast[]>([]);
  function dismiss(id: string) {
    setItems((current) => current.filter((item) => item.id !== id));
  }
  return (
    <AppPreview>
      <button
        type="button"
        className={actionClass}
        onClick={() => {
          const id = String(++nextId.current);
          setItems((current) => [
            ...current.slice(-2),
            {
              id,
              title: "Report saved",
              description: "Your changes are ready to review.",
            },
          ]);
        }}
      >
        Save example
      </button>
      <div className="mt-2">
        <ToastStack items={items} onDismiss={dismiss} inline />
      </div>
    </AppPreview>
  );
}

const inbox = [
  { id: "one", title: "Forecast approved", time: "Today", unread: true },
  {
    id: "two",
    title: "Review requested",
    detail: "Northstar report",
    unread: true,
  },
  { id: "three", title: "Export completed", time: "Yesterday", unread: false },
];
function InboxPreview() {
  const [items, setItems] = useState(inbox);
  return (
    <AppPreview>
      <NotificationInbox
        items={items}
        onRead={(id) =>
          setItems((current) =>
            current.map((item) =>
              item.id === id ? { ...item, unread: false } : item,
            ),
          )
        }
        onReadAll={() =>
          setItems((current) =>
            current.map((item) => ({ ...item, unread: false })),
          )
        }
      />
    </AppPreview>
  );
}

export const appActionPreviews: Record<string, ReactNode> = {
  "action-menu": <MenuPreview />,
  "filter-popover": <FilterPreview />,
  "help-tooltip": <TooltipPreview />,
  "command-palette": <PalettePreview />,
  "record-drawer": <DrawerPreview />,
  "confirmation-dialog": <ConfirmPreview />,
  "workspace-sidebar": <SidebarPreview />,
  "bulk-action-bar": <BulkPreview />,
  "app-theme-toggle": <ThemePreview />,
  "toast-stack": <ToastPreview />,
  "notification-inbox": <InboxPreview />,
  "copy-field": (
    <AppPreview>
      <CopyField label="Report ID" value="FORECAST-042" />
    </AppPreview>
  ),
  "keyboard-shortcuts": (
    <AppPreview>
      <KeyboardShortcuts
        label="Workspace shortcuts"
        shortcuts={[
          { id: "palette", label: "Search commands", keys: ["Ctrl/⌘", "K"] },
          { id: "next", label: "Next result", keys: ["↓"] },
          { id: "close", label: "Dismiss a panel", keys: ["Esc"] },
        ]}
      />
    </AppPreview>
  ),
};
