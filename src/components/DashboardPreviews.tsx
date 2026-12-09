import { useState, type ReactNode } from "react";
import { ActivityTimeline } from "../../registry/activity-timeline";
import { AnimatedWorkQueue } from "../../registry/animated-work-queue";
import { DistributionChart } from "../../registry/distribution-chart";
import { FileTree } from "../../registry/file-tree";
import { MetricCard } from "../../registry/metric-card";
import { MetricSparkline } from "../../registry/metric-sparkline";
import { ReorderList } from "../../registry/reorder-list";
import { ReportBarChart } from "../../registry/report-bar-chart";
import {
  SortableDataTable,
  type TableColumn,
} from "../../registry/sortable-data-table";
import { AppPreview, demoDetail } from "./AppPreviewSurface";

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
const formatMoney = (value: number) => usd.format(value);
const forecast = [
  { name: "Evergreen", amount: 8200 },
  { name: "Northstar", amount: 12500 },
  { name: "Oak & Co.", amount: 4800 },
];
const columns: TableColumn<(typeof forecast)[number]>[] = [
  {
    id: "name",
    label: "Account",
    cell: (row) => row.name,
    compare: (a, b) => a.name.localeCompare(b.name),
  },
  {
    id: "value",
    label: "Forecast",
    cell: (row) => formatMoney(row.amount),
    compare: (a, b) => a.amount - b.amount,
    numeric: true,
  },
];

function TablePreview() {
  const [chosen, setChosen] = useState<string[]>([]);
  return (
    <div className="w-full max-w-sm min-w-0">
      <SortableDataTable
        label="Account forecasts"
        columns={columns}
        rows={forecast}
        rowKey={(row) => row.name}
        selection={chosen}
        onSelectionChange={setChosen}
      />
      <p role="status" className={demoDetail}>
        {chosen.length} selected
      </p>
    </div>
  );
}

const trend = [
  { label: "Jul", value: 42 },
  { label: "Aug", value: 48 },
  { label: "Sep", value: 44 },
  { label: "Oct", value: 51 },
  { label: "Nov", value: 53 },
  { label: "Dec", value: 56 },
];
const stages = [
  { id: "draft", label: "Draft", value: 4 },
  { id: "review", label: "In review", value: 8 },
  { id: "approved", label: "Approved", value: 12 },
];

const files = [
  {
    id: "forecasts",
    label: "Forecasts",
    children: [
      { id: "dec", label: "December.csv" },
      { id: "nov", label: "November.csv" },
    ],
  },
  { id: "team", label: "Team notes.pdf" },
];
function TreePreview() {
  const [file, setFile] = useState({ id: "team", label: "Team notes.pdf" });
  return (
    <AppPreview>
      <FileTree
        label="Report files"
        nodes={files}
        currentId={file.id}
        onSelect={setFile}
      />
      <p role="status" className={demoDetail}>
        Selected: {file.label}
      </p>
    </AppPreview>
  );
}

const priorities = [
  { id: "scope", label: "Review scope" },
  { id: "check", label: "Check margin" },
  { id: "share", label: "Share report" },
];
function ReorderPreview() {
  const [items, setItems] = useState(priorities);
  return (
    <AppPreview>
      <ReorderList
        label="Review priorities"
        items={items}
        onReorder={setItems}
      />
    </AppPreview>
  );
}

const queue = [
  { id: "north", label: "Northstar", detail: "Budget needs review" },
  { id: "oak", label: "Oak & Co.", detail: "Awaiting approval" },
  { id: "evergreen", label: "Evergreen", detail: "Ready to share" },
];
function QueuePreview() {
  const [selected, setSelected] = useState(queue[0].id);
  return (
    <AppPreview>
      <AnimatedWorkQueue
        label="Review queue"
        items={queue}
        value={selected}
        onValueChange={setSelected}
      />
    </AppPreview>
  );
}

export const dashboardPreviews: Record<string, ReactNode> = {
  "sortable-data-table": <TablePreview />,
  "metric-card": (
    <div className="w-full max-w-sm min-w-0">
      <MetricCard
        label="Forecast revenue"
        value="$112,400"
        delta="+$8,600"
        context="vs. November plan"
      />
    </div>
  ),
  "metric-sparkline": (
    <AppPreview>
      <MetricSparkline label="Active accounts" points={trend} />
    </AppPreview>
  ),
  "report-bar-chart": (
    <AppPreview>
      <ReportBarChart
        label="Forecast by account"
        rows={forecast.map((row) => ({
          id: row.name,
          label: row.name,
          value: row.amount,
        }))}
        format={formatMoney}
      />
    </AppPreview>
  ),
  "distribution-chart": (
    <AppPreview>
      <DistributionChart label="Reports by status" parts={stages} />
    </AppPreview>
  ),
  "file-tree": <TreePreview />,
  "activity-timeline": (
    <AppPreview>
      <ActivityTimeline
        label="Report history"
        events={[
          {
            id: "approved",
            title: "Forecast approved",
            time: "Today",
            detail: "Alex Chen approved the December plan.",
          },
          {
            id: "updated",
            title: "Estimate updated",
            time: "Yesterday",
            detail: "The Northstar forecast changed.",
          },
          { id: "created", title: "Report created", time: "Dec 1" },
        ]}
      />
    </AppPreview>
  ),
  "reorder-list": <ReorderPreview />,
  "animated-work-queue": <QueuePreview />,
};
