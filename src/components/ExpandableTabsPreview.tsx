import {
  Activity,
  FileText,
  FolderOpen,
  Images,
  Users,
  type LucideIcon,
} from "lucide-react";
import {
  ExpandableTabs,
  type ExpandableTabsItem,
} from "../../registry/expandable-tabs";

function PanelRows({
  rows,
}: {
  rows: readonly { label: string; detail: string; icon: LucideIcon }[];
}) {
  return (
    <ul className="@container w-60 max-w-full divide-y divide-separator rounded-xl border border-separator bg-canvas px-3">
      {rows.map(({ label, detail, icon: Icon }) => (
        <li
          key={label}
          className="grid min-h-11 grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 py-2 @min-[12rem]:grid-cols-[auto_minmax(0,1fr)_auto]"
        >
          <Icon
            size={16}
            className="shrink-0 text-secondary-label"
            aria-hidden="true"
          />
          <span className="min-w-0 text-sm/5 font-medium text-label">
            {label}
          </span>
          <span className="col-start-2 text-xs/4 text-secondary-label @min-[12rem]:col-start-3 @min-[12rem]:text-right">
            {detail}
          </span>
        </li>
      ))}
    </ul>
  );
}

const items: readonly ExpandableTabsItem[] = [
  {
    id: "files",
    label: "Files",
    icon: <FolderOpen />,
    content: (
      <PanelRows
        rows={[
          { label: "Project brief", detail: "PDF", icon: FileText },
          { label: "Brand assets", detail: "12 files", icon: Images },
          { label: "Release notes", detail: "DOC", icon: FileText },
        ]}
      />
    ),
  },
  {
    id: "activity",
    label: "Activity",
    icon: <Activity />,
    content: (
      <PanelRows
        rows={[
          { label: "Brief approved", detail: "Today", icon: FileText },
          { label: "Assets uploaded", detail: "Yesterday", icon: Images },
        ]}
      />
    ),
  },
  {
    id: "team",
    label: "Team",
    icon: <Users />,
    content: (
      <PanelRows
        rows={[
          { label: "Alex Chen", detail: "Design", icon: Users },
          { label: "Morgan Lee", detail: "Product", icon: Users },
          { label: "Jordan Kim", detail: "Engineering", icon: Users },
        ]}
      />
    ),
  },
];

export function ExpandableTabsPreview() {
  return (
    <div className="flex min-h-56 w-full min-w-0 items-end justify-center pb-4">
      <ExpandableTabs
        items={items}
        label="Project panels"
        defaultValue="files"
      />
    </div>
  );
}
