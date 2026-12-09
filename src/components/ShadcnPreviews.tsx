import { useEffect, useRef, useState, type ReactNode } from "react";
import { Progress } from "../../registry/progress";
import { ResizablePanels } from "../../registry/resizable-panels";
import { Skeleton } from "../../registry/skeleton";
import { ToggleGroup } from "../../registry/toggle-group";
import { AppPreview } from "./AppPreviewSurface";

const actionClass =
  "mt-3 min-h-11 min-w-11 cursor-pointer rounded-xl border border-separator bg-surface px-3 py-2 text-sm/5 font-medium text-label hover:bg-fill focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent";

const reports = [
  { label: "Revenue forecast", total: "$12,500" },
  { label: "Operations spend", total: "$8,200" },
  { label: "Capacity plan", total: "24 seats" },
];

function SkeletonPreview() {
  const [loading, setLoading] = useState(true);
  return (
    <AppPreview>
      <p className="mb-2 text-sm/5 font-semibold">Recent reports</p>
      <span role="status" className="sr-only">
        {loading ? "Loading reports" : "Reports loaded"}
      </span>
      <ul
        aria-busy={loading}
        aria-hidden={loading || undefined}
        className="divide-y divide-separator rounded-xl bg-canvas px-2"
      >
        {reports.map((report, index) => (
          <li
            key={report.label}
            className="grid min-h-14 grid-cols-[minmax(0,1fr)_minmax(0,4.5rem)] items-center gap-2 py-1.5 text-sm/5"
          >
            {loading ? (
              <>
                <Skeleton className={index === 1 ? "h-3 w-2/3" : "h-3 w-5/6"} />
                <Skeleton className="h-3 w-11 justify-self-end" />
              </>
            ) : (
              <>
                <span className="min-w-0 wrap-anywhere">{report.label}</span>
                <span className="text-end text-secondary-label tabular-nums">
                  {report.total}
                </span>
              </>
            )}
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={() => setLoading(!loading)}
        className={actionClass}
      >
        {loading ? "Show reports" : "Show skeleton"}
      </button>
    </AppPreview>
  );
}

function ProgressPreview() {
  const [value, setValue] = useState(35);
  return (
    <AppPreview>
      <Progress
        label="Import progress"
        value={value}
        max={105}
        formatValue={(current, max) => current + " of " + max + " rows"}
      />
      <button
        type="button"
        onClick={() => setValue(value === 105 ? 0 : Math.min(105, value + 35))}
        className={actionClass}
      >
        {value === 105 ? "Reset example" : "Process next batch"}
      </button>
    </AppPreview>
  );
}

function ResizablePreview() {
  const ref = useRef<HTMLDivElement>(null);
  const [horizontal, setHorizontal] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const measure = () => setHorizontal(element.clientWidth >= 288);
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="w-full max-w-sm min-w-0">
      <ResizablePanels
        firstLabel="Reports"
        secondLabel="Details"
        orientation={horizontal ? "horizontal" : "vertical"}
        first={
          <>
            <p className="text-sm/5 font-semibold">Reports</p>
            <p className="text-sm/5 wrap-anywhere text-secondary-label">
              December forecast
            </p>
          </>
        }
        second={
          <>
            <p className="text-sm/5 font-semibold">Details</p>
            <p className="text-sm/5 wrap-anywhere text-secondary-label">
              Owner: Morgan Lee
            </p>
          </>
        }
      />
    </div>
  );
}

const statuses = [
  { id: "draft", label: "Draft", reports: 4 },
  { id: "review", label: "In review", reports: 8 },
  { id: "approved", label: "Approved", reports: 12 },
];

function ToggleGroupPreview() {
  const [selected, setSelected] = useState(["review"]);
  const count = statuses.reduce(
    (sum, status) =>
      selected.includes(status.id) ? sum + status.reports : sum,
    0,
  );
  return (
    <AppPreview>
      <ToggleGroup
        label="Report status"
        options={statuses}
        value={selected}
        onValueChange={setSelected}
      />
      <p role="status" className="mt-3 text-sm/5 text-secondary-label">
        {count} matching reports
      </p>
    </AppPreview>
  );
}

export const shadcnPreviews: Record<string, ReactNode> = {
  skeleton: <SkeletonPreview />,
  progress: <ProgressPreview />,
  "resizable-panels": <ResizablePreview />,
  "toggle-group": <ToggleGroupPreview />,
};
