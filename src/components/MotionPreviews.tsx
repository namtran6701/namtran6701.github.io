import {
  Bell,
  ChartNoAxesColumnIncreasing,
  Download,
  LockKeyhole,
} from "lucide-react";
import { useState } from "react";
import { NamButton } from "../../registry/nam-button";
import { NumberTicker } from "../../registry/number-ticker";
import { PreviewRail } from "../../registry/preview-rail";
import { SpringAccordion } from "../../registry/spring-accordion";

const repository = "https://github.com/namtran6701/namtran6701.github.io";

const destinations = [
  {
    id: "overview",
    label: "Overview",
    description: "Set up the gallery and install a component in your app.",
    href: `${repository}#readme`,
  },
  {
    id: "library",
    label: "Library",
    description: "Browse the reusable components and see their source.",
    href: `${repository}/tree/main/registry`,
  },
  {
    id: "principles",
    label: "Principles",
    description: "Find the rules behind color, layout, and motion.",
    href: `${repository}/tree/main/skills/nam-design-principle`,
  },
];

export function PreviewRailPreview() {
  const [activeId, setActiveId] = useState(destinations[0].id);
  return (
    <PreviewRail
      items={destinations}
      label="Design system resources"
      activeId={activeId}
      className="max-w-sm"
      onNavigate={(event, item) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
          return;
        event.preventDefault();
        setActiveId(item.id);
      }}
    />
  );
}

const settings = [
  {
    id: "access",
    title: "Project access",
    icon: <LockKeyhole />,
    content: "Project members can edit. Guests can view and leave comments.",
  },
  {
    id: "notifications",
    title: "Notifications",
    icon: <Bell />,
    content:
      "Mentions arrive as they happen. Other updates go in the weekly digest.",
  },
  {
    id: "export",
    title: "Export formats",
    icon: <Download />,
    content:
      "Use PDF for sharing, or CSV to work with the project data in a spreadsheet.",
  },
];

export function SpringAccordionPreview() {
  return (
    <SpringAccordion
      items={settings}
      defaultValue="access"
      headingLevel={4}
      className="max-w-sm"
    />
  );
}

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const months = [
  { name: "Apr", label: "April", forecast: 86420 },
  { name: "May", label: "May", forecast: 92780 },
  { name: "Jun", label: "June", forecast: 101250 },
];

export function NumberTickerPreview() {
  const [month, setMonth] = useState(months[0]);

  return (
    <div className="w-full max-w-xs min-w-0 rounded-[1.25rem] border border-separator bg-surface p-4 text-label sm:p-6">
      <div className="flex items-center gap-2 text-sm/5 text-secondary-label">
        <ChartNoAxesColumnIncreasing size={16} aria-hidden="true" />
        Forecast revenue
      </div>
      <div className="mt-2 text-[2rem]/[1.2] font-semibold tracking-tight">
        <NumberTicker value={month.forecast} formatter={currency} announce />
      </div>
      <div
        role="group"
        aria-label="Forecast month"
        className="mt-4 flex flex-wrap gap-1 border-t border-separator pt-3"
      >
        {months.map((option) => (
          <NamButton
            key={option.name}
            variant="outline"
            aria-label={option.label}
            aria-pressed={month === option}
            className="min-w-11 flex-1 border-transparent px-2.5 font-medium aria-pressed:bg-fill aria-pressed:font-semibold"
            onClick={() => setMonth(option)}
          >
            {option.name}
          </NamButton>
        ))}
      </div>
    </div>
  );
}
