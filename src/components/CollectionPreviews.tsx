import {
  Bell,
  FileText,
  FolderOpen,
  Layers,
  Palette,
  SlidersHorizontal,
} from "lucide-react";
import { useEffect, useId, useState, type ReactNode } from "react";
import { AdaptiveStepper } from "../../registry/adaptive-stepper";
import { AnimatedAlert } from "../../registry/animated-alert";
import { AnimatedAvatarGroup } from "../../registry/animated-avatar-group";
import { AnimatedBadge } from "../../registry/animated-badge";
import { AnimatedBreadcrumb } from "../../registry/animated-breadcrumb";
import { AnimatedCheckbox } from "../../registry/animated-checkbox";
import { AnimatedPagination } from "../../registry/animated-pagination";
import { AnimatedSwitch } from "../../registry/animated-switch";
import { AnimatedTabs } from "../../registry/animated-tabs";
import { BeforeAfterSlider } from "../../registry/before-after-slider";
import { ColorSelector } from "../../registry/color-selector";
import { LoadingIndicator } from "../../registry/loading-indicator";
import { NamButton } from "../../registry/nam-button";
import { RangeSlider } from "../../registry/range-slider";
import { TiltCard } from "../../registry/tilt-card";

function PreviewSurface({ children }: { children: ReactNode }) {
  return (
    <div className="w-full max-w-sm min-w-0 rounded-[1.25rem] border border-separator bg-surface p-4 text-label">
      {children}
    </div>
  );
}

export function SwitchPreview() {
  return (
    <PreviewSurface>
      <p className="mb-2 flex items-center gap-2 text-sm/5 font-semibold">
        <Bell size={16} aria-hidden="true" /> Notifications
      </p>
      <div className="divide-y divide-separator">
        <AnimatedSwitch label="Push notifications" defaultChecked />
        <AnimatedSwitch label="Weekly email" />
      </div>
    </PreviewSurface>
  );
}

const exportOptions = ["Project brief", "Design assets", "Release notes"];

export function CheckboxPreview() {
  const [checked, setChecked] = useState([exportOptions[0]]);
  return (
    <PreviewSurface>
      <fieldset>
        <legend className="text-sm/5 font-semibold">Files to export</legend>
        <div className="my-1 border-b border-separator">
          <AnimatedCheckbox
            label="Select all files"
            checked={checked.length === exportOptions.length}
            indeterminate={
              checked.length > 0 && checked.length < exportOptions.length
            }
            onChange={(event) =>
              setChecked(event.currentTarget.checked ? exportOptions : [])
            }
          />
        </div>
        {exportOptions.map((option) => (
          <AnimatedCheckbox
            key={option}
            label={option}
            checked={checked.includes(option)}
            onChange={(event) => {
              const next = event.currentTarget.checked;
              setChecked((current) =>
                next
                  ? [...current, option]
                  : current.filter((file) => file !== option),
              );
            }}
          />
        ))}
      </fieldset>
    </PreviewSurface>
  );
}

export function RangeSliderPreview() {
  const [value, setValue] = useState(65);
  return (
    <PreviewSurface>
      <div className="mb-4 flex items-center justify-between gap-2">
        <SlidersHorizontal
          size={20}
          aria-hidden="true"
          className="text-secondary-label"
        />
        <span
          aria-hidden="true"
          className="text-[1.5rem]/[1.25] font-semibold tabular-nums"
        >
          {value}%
        </span>
      </div>
      <RangeSlider
        label="Export quality"
        min={0}
        max={100}
        step={5}
        value={value}
        aria-valuetext={`${value}%`}
        onChange={(event) => setValue(event.currentTarget.valueAsNumber)}
      />
    </PreviewSurface>
  );
}

export function StepperPreview() {
  const [value, setValue] = useState(3);
  return (
    <PreviewSurface>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm/5 font-semibold">Team seats</p>
          <p className="text-sm/5 text-secondary-label">Studio plan</p>
        </div>
        <AdaptiveStepper
          label="seats"
          value={value}
          min={1}
          max={8}
          onValueChange={setValue}
        />
      </div>
    </PreviewSurface>
  );
}

const colors = [
  { id: "blue", label: "Blue", color: "var(--accent)" },
  { id: "teal", label: "Teal", color: "var(--chart-3)" },
  { id: "rose", label: "Rose", color: "var(--chart-5)" },
  { id: "olive", label: "Gold", color: "var(--chart-6)" },
];

export function ColorSelectorPreview() {
  const [color, setColor] = useState(colors[0]);
  return (
    <PreviewSurface>
      <div
        className="mb-4 flex min-h-16 items-center gap-3 rounded-xl border border-separator bg-canvas px-3 py-2"
        style={{
          borderInlineStartColor: color.color,
          borderInlineStartWidth: 4,
        }}
      >
        <Palette
          size={16}
          aria-hidden="true"
          className="shrink-0 text-secondary-label"
        />
        <div>
          <p className="text-sm/5 font-semibold">Project theme</p>
          <p className="text-sm/5 text-secondary-label">{color.label}</p>
        </div>
      </div>
      <ColorSelector
        label="Accent color"
        value={color.id}
        options={colors}
        onValueChange={(id) =>
          setColor(colors.find((option) => option.id === id) ?? colors[0])
        }
      />
    </PreviewSurface>
  );
}

const projectTabs = [
  {
    id: "details",
    label: "Details",
    detail: "Homepage redesign",
    note: "In review with the brand team",
  },
  {
    id: "files",
    label: "Files",
    detail: "Brand assets",
    note: "12 files in the shared folder",
  },
  {
    id: "history",
    label: "History",
    detail: "Brief approved",
    note: "Project activity from today",
  },
];

export function TabsPreview() {
  return (
    <PreviewSurface>
      <AnimatedTabs
        label="Project views"
        items={projectTabs.map((item) => ({
          ...item,
          content: (
            <div className="rounded-xl border border-separator bg-canvas p-3">
              <p className="text-sm/5 font-semibold">{item.detail}</p>
              <p className="mt-1 text-sm/5 text-secondary-label">{item.note}</p>
            </div>
          ),
        }))}
      />
    </PreviewSurface>
  );
}

const filePages = [
  ["Creative brief", "Kickoff notes"],
  ["Primary logo", "Color palette"],
  ["Page layouts", "Mobile views"],
  ["Release notes", "Handoff checklist"],
  ["Export pack", "Archive index"],
];

export function PaginationPreview() {
  const [page, setPage] = useState(1);
  return (
    <PreviewSurface>
      <div className="mb-3 flex items-center justify-between gap-2 text-sm/5">
        <span className="font-semibold">Project files</span>
        <span className="text-secondary-label">
          {page} / {filePages.length}
        </span>
      </div>
      <ul className="mb-3 divide-y divide-separator rounded-xl bg-canvas px-3">
        {filePages[page - 1].map((file) => (
          <li key={file} className="flex min-h-11 items-center gap-2 text-sm/5">
            <FileText
              size={16}
              aria-hidden="true"
              className="shrink-0 text-secondary-label"
            />
            {file}
          </li>
        ))}
      </ul>
      <AnimatedPagination
        label="Project file pages"
        page={page}
        pageCount={filePages.length}
        onPageChange={setPage}
      />
    </PreviewSurface>
  );
}

const parents = [
  { label: "Home", href: "./" },
  { label: "Collection", href: "#collection" },
  { label: "Principles", href: "#design-principles" },
];

export function BreadcrumbPreview() {
  return (
    <PreviewSurface>
      <AnimatedBreadcrumb ancestors={parents} current="Components" />
    </PreviewSurface>
  );
}

const statuses = [
  { label: "Draft", tone: "neutral" },
  { label: "In review", tone: "pending" },
  { label: "Approved", tone: "success" },
] as const;

export function BadgePreview() {
  const [statusIndex, setStatusIndex] = useState(0);
  return (
    <PreviewSurface>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-sm/5 font-semibold">Creative brief</span>
        <AnimatedBadge {...statuses[statusIndex]} announce />
      </div>
      <NamButton
        variant="outline"
        className="mt-4"
        onClick={() =>
          setStatusIndex((current) => (current + 1) % statuses.length)
        }
      >
        Next status
      </NamButton>
    </PreviewSurface>
  );
}

export function AlertPreview() {
  const [visible, setVisible] = useState(true);
  const toggleId = useId();
  return (
    <div className="flex w-full max-w-sm flex-col items-start gap-3">
      {visible && (
        <AnimatedAlert
          title="Your export is ready"
          tone="success"
          className="w-full"
          onDismiss={() => {
            setVisible(false);
            document.getElementById(toggleId)?.focus();
          }}
        >
          The files are available in Project assets.
        </AnimatedAlert>
      )}
      <NamButton
        id={toggleId}
        variant="outline"
        onClick={() => setVisible(!visible)}
      >
        {visible ? "Hide alert" : "Show alert"}
      </NamButton>
    </div>
  );
}

const people = [
  { id: "alex", name: "Alex Chen", initials: "AC" },
  { id: "morgan", name: "Morgan Lee", initials: "ML" },
  { id: "jordan", name: "Jordan Kim", initials: "JK" },
  { id: "sam", name: "Sam Patel", initials: "SP" },
  { id: "riley", name: "Riley Jones", initials: "RJ" },
];

export function AvatarGroupPreview() {
  return (
    <PreviewSurface>
      <p className="text-sm/5 font-semibold">Project team</p>
      <AnimatedAvatarGroup people={people} className="mt-3" />
    </PreviewSurface>
  );
}

export function LoaderPreview() {
  const [phase, setPhase] = useState<"idle" | "working" | "done">("idle");
  useEffect(() => {
    if (phase !== "working") return;
    const timeout = window.setTimeout(() => setPhase("done"), 1800);
    return () => window.clearTimeout(timeout);
  }, [phase]);

  return (
    <PreviewSurface>
      <p className="text-sm/5 font-semibold">Export project</p>
      <div className="my-3 flex min-h-11 items-center rounded-xl bg-canvas px-3">
        {phase === "working" ? (
          <LoadingIndicator label="Preparing files…" variant="bars" />
        ) : (
          <span role="status" className="text-sm/5 text-secondary-label">
            {phase === "done" ? "Export ready" : "No export running"}
          </span>
        )}
      </div>
      <NamButton
        variant="outline"
        disabled={phase === "working"}
        onClick={() => setPhase("working")}
      >
        Run export
      </NamButton>
    </PreviewSurface>
  );
}

function Cover({ revised }: { revised?: boolean }) {
  return (
    <div
      className={`grid h-full content-center justify-items-center gap-2 p-3 text-center text-label ${revised ? "bg-[linear-gradient(135deg,var(--surface),var(--fill))]" : "bg-canvas"}`}
    >
      <span
        className={`grid size-10 place-items-center rounded-xl ${revised ? "bg-accent text-on-accent" : "bg-fill text-secondary-label"}`}
      >
        <Layers size={20} />
      </span>
      <p
        className={
          revised
            ? "text-[1.5rem]/[1.2] font-semibold"
            : "text-sm/5 font-medium"
        }
      >
        Studio weekly
      </p>
      <span className="text-xs/4 text-secondary-label">Project notes</span>
    </div>
  );
}

export function BeforeAfterPreview() {
  return (
    <BeforeAfterSlider
      label="Compare project cover designs"
      description="The refined cover uses a larger title and an accent icon. The draft uses a small title and a neutral icon."
      before={<Cover />}
      after={<Cover revised />}
      beforeLabel="Draft"
      afterLabel="Refined"
      className="max-w-sm"
    />
  );
}

export function TiltCardPreview() {
  return (
    <TiltCard className="max-w-xs p-5">
      <span className="grid size-11 place-items-center rounded-xl bg-fill">
        <FolderOpen size={20} aria-hidden="true" />
      </span>
      <p className="mt-8 text-[1.5rem]/[1.25] font-semibold">Studio kit</p>
      <p className="mt-1 text-sm/5 text-secondary-label">
        Templates and reusable project assets
      </p>
    </TiltCard>
  );
}

export const collectionPreviews = {
  "animated-switch": <SwitchPreview />,
  "animated-checkbox": <CheckboxPreview />,
  "range-slider": <RangeSliderPreview />,
  "adaptive-stepper": <StepperPreview />,
  "color-selector": <ColorSelectorPreview />,
  "animated-tabs": <TabsPreview />,
  "animated-pagination": <PaginationPreview />,
  "animated-breadcrumb": <BreadcrumbPreview />,
  "animated-badge": <BadgePreview />,
  "animated-alert": <AlertPreview />,
  "animated-avatar-group": <AvatarGroupPreview />,
  "loading-indicator": <LoaderPreview />,
  "before-after-slider": <BeforeAfterPreview />,
  "tilt-card": <TiltCardPreview />,
};
