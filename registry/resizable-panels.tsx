"use client";

import {
  Columns2,
  GripHorizontal,
  GripVertical,
  PanelLeft,
  PanelRight,
  PanelTop,
  PanelBottom,
  Rows2,
} from "lucide-react";
import { useId, type ReactNode } from "react";
import { Group, Panel, Separator, useGroupRef } from "react-resizable-panels";
import { twMerge } from "tailwind-merge";

export interface ResizablePanelsProps {
  first: ReactNode;
  second: ReactNode;
  firstLabel: string;
  secondLabel: string;
  orientation?: "horizontal" | "vertical";
  className?: string;
}

export function ResizablePanels({
  first,
  second,
  firstLabel,
  secondLabel,
  orientation = "horizontal",
  className,
}: ResizablePanelsProps) {
  const id = useId();
  const groupRef = useGroupRef();
  const firstId = id + "-first";
  const secondId = id + "-second";
  const horizontal = orientation === "horizontal";
  const Grip = horizontal ? GripVertical : GripHorizontal;
  const presets = [
    {
      label: "More Room for " + firstLabel,
      size: 68,
      Icon: horizontal ? PanelLeft : PanelTop,
    },
    { label: "Equal Split", size: 50, Icon: horizontal ? Columns2 : Rows2 },
    {
      label: "More Room for " + secondLabel,
      size: 32,
      Icon: horizontal ? PanelRight : PanelBottom,
    },
  ];

  return (
    <div className="grid w-full min-w-0 gap-2 text-label">
      <div className={twMerge("h-48 w-full min-w-0", className)}>
        <Group
          orientation={orientation}
          groupRef={groupRef}
          resizeTargetMinimumSize={{ fine: 24, coarse: 44 }}
          className="rounded-xl border border-separator bg-canvas"
        >
          <Panel id={firstId} defaultSize="50%" minSize="28%">
            <section
              aria-label={firstLabel}
              className="h-full overflow-auto p-2"
            >
              {first}
            </section>
          </Panel>
          <Separator
            aria-label={"Resize " + firstLabel + " and " + secondLabel}
            className={twMerge(
              "relative grid shrink-0 place-items-center bg-separator text-label focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent",
              horizontal ? "w-4 cursor-col-resize" : "h-4 cursor-row-resize",
            )}
          >
            <Grip size={14} aria-hidden="true" />
          </Separator>
          <Panel id={secondId} defaultSize="50%" minSize="28%">
            <section
              aria-label={secondLabel}
              className="h-full overflow-auto p-2"
            >
              {second}
            </section>
          </Panel>
        </Group>
      </div>
      <div
        role="group"
        aria-label="Panel size presets"
        className="flex flex-wrap justify-center gap-1"
      >
        {presets.map(({ label, size, Icon }) => (
          <button
            key={size}
            title={label}
            aria-label={label}
            type="button"
            onClick={() =>
              groupRef.current?.setLayout({
                [firstId]: size,
                [secondId]: 100 - size,
              })
            }
            className="grid size-11 cursor-pointer place-items-center rounded-lg border border-separator bg-surface hover:bg-fill focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
          >
            <Icon size={16} aria-hidden="true" />
          </button>
        ))}
      </div>
    </div>
  );
}
