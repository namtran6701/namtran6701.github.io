import { useState, type ReactNode } from "react";
import { AnimatedRadioGroup } from "../../registry/animated-radio-group";
import { DateRangeField } from "../../registry/date-range-field";
import { FileUpload } from "../../registry/file-upload";
import { MultiSelect } from "../../registry/multi-select";
import { PasswordField } from "../../registry/password-field";
import { SearchableCombobox } from "../../registry/searchable-combobox";
import { SelectField } from "../../registry/select-field";
import { ValidatedInput } from "../../registry/validated-input";
import { WorkflowStepper } from "../../registry/workflow-stepper";

import { AppPreview, demoDetail } from "./AppPreviewSurface";

function InputPreview() {
  const [name, setName] = useState("December forecast");
  const [touched, setTouched] = useState(false);
  return (
    <AppPreview>
      <ValidatedInput
        label="Report name"
        value={name}
        onChange={(event) => setName(event.currentTarget.value)}
        onBlur={() => setTouched(true)}
        hint="Use a name your team will recognize."
        valid={touched && !!name.trim()}
        error={touched && !name.trim() ? "Enter a report name." : undefined}
      />
    </AppPreview>
  );
}

function SelectPreview() {
  const [group, setGroup] = useState("Month");
  return (
    <AppPreview>
      <SelectField
        label="Group report by"
        value={group}
        onChange={(event) => setGroup(event.currentTarget.value)}
      >
        <option>Month</option>
        <option>Quarter</option>
        <option>Owner</option>
      </SelectField>
      <p role="status" className={demoDetail}>
        Grouped by {group.toLowerCase()}
      </p>
    </AppPreview>
  );
}

const owners = [
  { id: "alex", label: "Alex Chen" },
  { id: "morgan", label: "Morgan Lee" },
  { id: "jordan", label: "Jordan Kim" },
  { id: "sam", label: "Sam Patel" },
];
function ComboboxPreview() {
  const [owner, setOwner] = useState<string | null>(null);
  return (
    <AppPreview>
      <SearchableCombobox
        label="Report owner"
        options={owners}
        value={owner}
        onValueChange={setOwner}
        placeholder="Choose an owner"
      />
    </AppPreview>
  );
}

const statuses = [
  { id: "draft", label: "Draft" },
  { id: "review", label: "In review" },
  { id: "approved", label: "Approved" },
  { id: "closed", label: "Closed" },
];
function MultiSelectPreview() {
  const [chosen, setChosen] = useState(["review"]);
  return (
    <AppPreview>
      <MultiSelect
        label="Report status"
        options={statuses}
        value={chosen}
        onValueChange={setChosen}
      />
    </AppPreview>
  );
}

function RadioPreview() {
  const [value, setValue] = useState("team");
  return (
    <AppPreview>
      <AnimatedRadioGroup
        label="Report visibility"
        options={[
          { value: "team", label: "Team", hint: "People in this workspace" },
          { value: "private", label: "Private", hint: "Only you" },
        ]}
        value={value}
        onValueChange={setValue}
      />
    </AppPreview>
  );
}

function DatePreview() {
  const [range, setRange] = useState({
    start: "2026-12-01",
    end: "2026-12-31",
  });
  return (
    <AppPreview>
      <DateRangeField
        label="Reporting period"
        value={range}
        onValueChange={setRange}
      />
    </AppPreview>
  );
}

function UploadPreview() {
  const [files, setFiles] = useState<File[]>([]);
  return (
    <AppPreview>
      <FileUpload
        label="Choose a forecast CSV"
        accept=".csv"
        maxBytes={5 * 1024 * 1024}
        onFiles={setFiles}
      />
      {files.length > 0 && (
        <p role="status" className={demoDetail}>
          Ready to import: {files[0].name}
        </p>
      )}
    </AppPreview>
  );
}

function WorkflowPreview() {
  const [step, setStep] = useState(0);
  const [name, setName] = useState("December plan");
  const [done, setDone] = useState(false);
  if (done)
    return (
      <AppPreview>
        <p role="status" className="text-sm/5 font-medium">
          Created “{name}”.
        </p>
        <button
          type="button"
          onClick={() => {
            setStep(0);
            setDone(false);
          }}
          className="mt-2 min-h-11 cursor-pointer rounded-lg px-2 text-sm underline"
        >
          Start again
        </button>
      </AppPreview>
    );
  return (
    <AppPreview>
      <WorkflowStepper
        label="Set up report"
        step={step}
        onStepChange={setStep}
        onComplete={() => setDone(true)}
        canContinue={!!name.trim()}
        completeLabel="Create report"
        steps={[
          {
            id: "details",
            label: "Details",
            content: (
              <ValidatedInput
                label="Report name"
                value={name}
                onChange={(event) => setName(event.currentTarget.value)}
              />
            ),
          },
          {
            id: "review",
            label: "Review",
            content: (
              <p className="text-sm/5 wrap-anywhere text-secondary-label">
                Create the “{name}” report in this workspace.
              </p>
            ),
          },
        ]}
      />
    </AppPreview>
  );
}

export const appFormPreviews: Record<string, ReactNode> = {
  "validated-input": <InputPreview />,
  "select-field": <SelectPreview />,
  "searchable-combobox": <ComboboxPreview />,
  "multi-select": <MultiSelectPreview />,
  "animated-radio-group": <RadioPreview />,
  "date-range-field": <DatePreview />,
  "file-upload": <UploadPreview />,
  "workflow-stepper": <WorkflowPreview />,
  "password-field": (
    <AppPreview>
      <PasswordField
        label="Password"
        autoComplete="current-password"
        placeholder="Enter your password"
      />
    </AppPreview>
  ),
};
