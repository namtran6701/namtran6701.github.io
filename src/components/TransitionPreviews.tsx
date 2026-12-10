import { useEffect, useState, type ReactNode } from "react";
import {
  DeploymentChecklist,
  type DeploymentStep,
} from "../../registry/deployment-checklist";
import { RevisionHistory } from "../../registry/revision-history";
import { AppPreview } from "./AppPreviewSurface";

const jobs = [
  { id: "validate", label: "Validate input" },
  { id: "build", label: "Generate report" },
  { id: "publish", label: "Publish to workspace" },
];

function DeploymentPreview() {
  const [step, setStep] = useState(-1);
  const running = step >= 0 && step < jobs.length;
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setStep(step + 1), 700);
    return () => window.clearTimeout(timer);
  }, [running, step]);

  const steps: DeploymentStep[] = jobs.map((job, index) => ({
    ...job,
    status: index < step ? "passed" : index === step ? "running" : "pending",
  }));
  return (
    <AppPreview>
      <DeploymentChecklist
        title="Report pipeline"
        steps={steps}
        action={{
          label: step < 0 ? "Run example" : running ? "Running…" : "Run again",
          onClick: () => setStep(0),
          disabled: running,
        }}
      />
    </AppPreview>
  );
}

const revisions = [
  {
    id: "r3",
    label: "Revision 3",
    author: "Morgan Lee",
    time: "Dec 9, 10:20 AM",
    dateTime: "2026-12-09T10:20:00-05:00",
    changes: [
      {
        id: "forecast",
        field: "Forecast",
        before: "$10,500",
        after: "$12,500",
      },
    ],
  },
  {
    id: "r2",
    label: "Revision 2",
    author: "Alex Chen",
    time: "Dec 8, 4:15 PM",
    dateTime: "2026-12-08T16:15:00-05:00",
    changes: [
      { id: "status", field: "Status", before: "Draft", after: "In review" },
    ],
  },
  {
    id: "r1",
    label: "Revision 1",
    author: "Morgan Lee",
    time: "Dec 8, 11:00 AM",
    dateTime: "2026-12-08T11:00:00-05:00",
    changes: [
      { id: "forecast", field: "Forecast", before: null, after: "$10,500" },
    ],
  },
];

function RevisionsPreview() {
  const [selected, setSelected] = useState(revisions[0].id);
  return (
    <AppPreview>
      <RevisionHistory
        title="Forecast revision history"
        revisions={revisions}
        selectedId={selected}
        onSelect={setSelected}
      />
    </AppPreview>
  );
}

export const transitionPreviews: Record<string, ReactNode> = {
  "deployment-checklist": <DeploymentPreview />,
  "revision-history": <RevisionsPreview />,
};
