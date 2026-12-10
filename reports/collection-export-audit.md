# Collection export audit

544 of 607 collection exports passed strict TypeScript checking on December 10, 2026. The gallery and component sources were left as found.

| Collection pack | Passed | Failed |
| --- | ---: | ---: |
| core | 175 | 9 |
| effects | 8 | 1 |
| extras | 0 | 2 |
| motion | 139 | 49 |
| transitions | 15 | 2 |
| widgets | 207 | 0 |

## Reproduce

From the repository root, run with the lockfile dependencies installed.

```sh
node scripts/export-collection.mjs --audit > collection-audit.json
node scripts/export-collection.mjs tabs /tmp/exported-tabs
```

Each slug gets its own source tree and access to its declared npm packages through links to the locked installation. The audit compiles the trees in batches with browser libraries, React JSX, strict checking, and library declaration checking skipped. It removes file-level TypeScript checking opt-outs from the scratch copies. A pass requires a complete import graph and zero compiler errors. The JSON includes every diagnostic. The single-export command requires a new output directory and writes the demo path, possible component modules, style requirements and known unresolved imports to `export.json`.

The check covers the demo and its transitive source dependencies. It does not build Tailwind, fetch media, render the preview, or exercise interactions. Component candidates are inferred from import paths. Some demos implement their own UI or compose several primitives and need manual identification of their public component API.

## Failed exports

Fifteen exports have missing local imports and five import the gallery workbench. The remaining 43 have complete source graphs and fail strict typing. Each row gives the first unresolved import or compiler diagnostic.

| Pack | Slug | First issue |
| --- | --- | --- |
| core | `chart` | faithful/chart.tsx(146,37): error TS2769: No overload matches this call. |
| core | `chart-area-interactive` | registry/new-york-v4/charts/chart-area-interactive.tsx(238,37): error TS2769: No overload matches this call. |
| core | `chart-bar-interactive` | registry/new-york-v4/charts/chart-bar-interactive.tsx(207,37): error TS2769: No overload matches this call. |
| core | `chart-line-interactive` | registry/new-york-v4/charts/chart-line-interactive.tsx(207,37): error TS2769: No overload matches this call. |
| core | `chart-pie-legend` | registry/new-york-v4/charts/chart-pie-legend.tsx(72,15): error TS2322: Type '{ content: Element; className: string; }' is not assignable to type 'IntrinsicAttributes & Omit<Props, "layout" \| "payload" \| "ref" \| "verticalAlign"> & { content?: ContentType \| undefined; ... 10 more ...; offset?: number \| undefined; }'. |
| core | `chart-radar-legend` | registry/new-york-v4/charts/chart-radar-legend.tsx(81,26): error TS2322: Type '{ className: string; content: Element; }' is not assignable to type 'IntrinsicAttributes & Omit<Props, "layout" \| "payload" \| "ref" \| "verticalAlign"> & { content?: ContentType \| undefined; ... 10 more ...; offset?: number \| undefined; }'. |
| core | `chart-tooltip-label-formatter` | registry/new-york-v4/charts/chart-tooltip-label-formatter.tsx(79,37): error TS2769: No overload matches this call. |
| core | `dashboard-01` | registry/new-york-v4/blocks/dashboard-01/components/chart-area-interactive.tsx(264,37): error TS2769: No overload matches this call. |
| core | `date-picker` | registry/new-york-v4/examples/date-picker-demo.tsx(39,11): error TS2322: Type '{ mode: "single"; selected: Date \| undefined; onSelect: Dispatch<SetStateAction<Date \| undefined>>; initialFocus: true; }' is not assignable to type 'IntrinsicAttributes & (DayPickerProps & { buttonVariant?: "default" \| "destructive" \| "ghost" \| "link" \| "outline" \| "secondary" \| null \| undefined; })'. |
| effects | `orbs` | External gallery file: src/components/WorkbenchPreview.tsx |
| extras | `animated-list` | External gallery file: src/components/WorkbenchPreview.tsx |
| extras | `stepper` | External gallery file: src/components/WorkbenchPreview.tsx |
| motion | `agent-activity` | Missing local import: components/agents/agent-activity/activity-row.tsx -> ./types |
| motion | `ai-sidebar` | Missing local import: components/agents/ai-sidebar.tsx -> ./ai-sidebar/types |
| motion | `animated-toast-stack` | Missing local import: components/motion/animated-toast-stack.tsx -> ./animated-toast-stack/types |
| motion | `approval-card` | Missing local import: components/agents/approval-card/index.tsx -> ./types |
| motion | `attachment-upload` | Missing local import: components/motion/attachment-upload.tsx -> ./attachment-upload/types |
| motion | `availability-scheduler` | components/motion/tooltip.tsx(578,9): error TS2591: Cannot find name 'process'. Do you need to install type definitions for node? Try `npm i --save-dev @types/node` and then add 'node' to the types field in your tsconfig. |
| motion | `avatar-group` | components/motion/tooltip.tsx(578,9): error TS2591: Cannot find name 'process'. Do you need to install type definitions for node? Try `npm i --save-dev @types/node` and then add 'node' to the types field in your tsconfig. |
| motion | `back-to-top` | components/motion/tooltip.tsx(578,9): error TS2591: Cannot find name 'process'. Do you need to install type definitions for node? Try `npm i --save-dev @types/node` and then add 'node' to the types field in your tsconfig. |
| motion | `bar-chart` | components/motion/tooltip.tsx(578,9): error TS2591: Cannot find name 'process'. Do you need to install type definitions for node? Try `npm i --save-dev @types/node` and then add 'node' to the types field in your tsconfig. |
| motion | `bump-chart` | components/motion/tooltip.tsx(578,9): error TS2591: Cannot find name 'process'. Do you need to install type definitions for node? Try `npm i --save-dev @types/node` and then add 'node' to the types field in your tsconfig. |
| motion | `center-morph-modal` | components/motion/tooltip.tsx(578,9): error TS2591: Cannot find name 'process'. Do you need to install type definitions for node? Try `npm i --save-dev @types/node` and then add 'node' to the types field in your tsconfig. |
| motion | `chat-app` | Missing local import: components/agents/agent-activity/activity-row.tsx -> ./types |
| motion | `code-block` | components/motion/tooltip.tsx(578,9): error TS2591: Cannot find name 'process'. Do you need to install type definitions for node? Try `npm i --save-dev @types/node` and then add 'node' to the types field in your tsconfig. |
| motion | `composition-chart` | components/motion/tooltip.tsx(578,9): error TS2591: Cannot find name 'process'. Do you need to install type definitions for node? Try `npm i --save-dev @types/node` and then add 'node' to the types field in your tsconfig. |
| motion | `context-meter` | components/motion/tooltip.tsx(578,9): error TS2591: Cannot find name 'process'. Do you need to install type definitions for node? Try `npm i --save-dev @types/node` and then add 'node' to the types field in your tsconfig. |
| motion | `date-range-picker` | Missing local import: components/motion/date-range-picker.tsx -> ./date-range-picker/types |
| motion | `file-diff` | components/motion/tooltip.tsx(578,9): error TS2591: Cannot find name 'process'. Do you need to install type definitions for node? Try `npm i --save-dev @types/node` and then add 'node' to the types field in your tsconfig. |
| motion | `file-upload-2` | components/motion/tooltip.tsx(578,9): error TS2591: Cannot find name 'process'. Do you need to install type definitions for node? Try `npm i --save-dev @types/node` and then add 'node' to the types field in your tsconfig. |
| motion | `flight-seat-map` | components/motion/tooltip.tsx(578,9): error TS2591: Cannot find name 'process'. Do you need to install type definitions for node? Try `npm i --save-dev @types/node` and then add 'node' to the types field in your tsconfig. |
| motion | `funnel-chart` | components/motion/tooltip.tsx(578,9): error TS2591: Cannot find name 'process'. Do you need to install type definitions for node? Try `npm i --save-dev @types/node` and then add 'node' to the types field in your tsconfig. |
| motion | `heat-calendar` | Missing local import: components/charts/heat-calendar.tsx -> ./heat-calendar/types |
| motion | `knockout-bracket` | components/motion/tooltip.tsx(578,9): error TS2591: Cannot find name 'process'. Do you need to install type definitions for node? Try `npm i --save-dev @types/node` and then add 'node' to the types field in your tsconfig. |
| motion | `knockout-wheel` | components/motion/tooltip.tsx(578,9): error TS2591: Cannot find name 'process'. Do you need to install type definitions for node? Try `npm i --save-dev @types/node` and then add 'node' to the types field in your tsconfig. |
| motion | `liquidity-heatmap` | components/motion/tooltip.tsx(578,9): error TS2591: Cannot find name 'process'. Do you need to install type definitions for node? Try `npm i --save-dev @types/node` and then add 'node' to the types field in your tsconfig. |
| motion | `message` | components/motion/tooltip.tsx(578,9): error TS2591: Cannot find name 'process'. Do you need to install type definitions for node? Try `npm i --save-dev @types/node` and then add 'node' to the types field in your tsconfig. |
| motion | `message-bubble` | components/motion/tooltip.tsx(578,9): error TS2591: Cannot find name 'process'. Do you need to install type definitions for node? Try `npm i --save-dev @types/node` and then add 'node' to the types field in your tsconfig. |
| motion | `message-scroller` | components/motion/tooltip.tsx(578,9): error TS2591: Cannot find name 'process'. Do you need to install type definitions for node? Try `npm i --save-dev @types/node` and then add 'node' to the types field in your tsconfig. |
| motion | `password-reveal` | components/motion/tooltip.tsx(578,9): error TS2591: Cannot find name 'process'. Do you need to install type definitions for node? Try `npm i --save-dev @types/node` and then add 'node' to the types field in your tsconfig. |
| motion | `pin-button` | components/motion/tooltip.tsx(578,9): error TS2591: Cannot find name 'process'. Do you need to install type definitions for node? Try `npm i --save-dev @types/node` and then add 'node' to the types field in your tsconfig. |
| motion | `prediction-market-card` | components/motion/tooltip.tsx(578,9): error TS2591: Cannot find name 'process'. Do you need to install type definitions for node? Try `npm i --save-dev @types/node` and then add 'node' to the types field in your tsconfig. |
| motion | `price-target-fan` | Missing local import: components/charts/price-target-fan.tsx -> ./price-target-fan/types |
| motion | `prompt-input` | components/motion/tooltip.tsx(578,9): error TS2591: Cannot find name 'process'. Do you need to install type definitions for node? Try `npm i --save-dev @types/node` and then add 'node' to the types field in your tsconfig. |
| motion | `range-slider-inline` | components/motion/range-slider-inline.tsx(333,30): error TS2550: Property 'findLast' does not exist on type '{ value: number; x: number; }[]'. Do you need to change your target library? Try changing the 'lib' compiler option to 'es2023' or later. |
| motion | `returns-calendar` | Missing local import: components/charts/returns-calendar.tsx -> ./returns-calendar/types |
| motion | `sankey-chart` | components/charts/sankey-chart/context.tsx(81,9): error TS2591: Cannot find name 'process'. Do you need to install type definitions for node? Try `npm i --save-dev @types/node` and then add 'node' to the types field in your tsconfig. |
| motion | `sparkline` | components/charts/sparkline.tsx(139,28): error TS2550: Property 'findLastIndex' does not exist on type '(number \| null)[]'. Do you need to change your target library? Try changing the 'lib' compiler option to 'es2023' or later. |
| motion | `status-bar` | components/motion/tooltip.tsx(578,9): error TS2591: Cannot find name 'process'. Do you need to install type definitions for node? Try `npm i --save-dev @types/node` and then add 'node' to the types field in your tsconfig. |
| motion | `streaming-response` | components/motion/tooltip.tsx(578,9): error TS2591: Cannot find name 'process'. Do you need to install type definitions for node? Try `npm i --save-dev @types/node` and then add 'node' to the types field in your tsconfig. |
| motion | `swap` | Missing local import: components/motion/swap.tsx -> ./swap/types |
| motion | `swipe-deck` | components/motion/tooltip.tsx(578,9): error TS2591: Cannot find name 'process'. Do you need to install type definitions for node? Try `npm i --save-dev @types/node` and then add 'node' to the types field in your tsconfig. |
| motion | `table` | Missing local import: components/motion/table/index.tsx -> ./types |
| motion | `table-async` | Missing local import: components/motion/table/index.tsx -> ./types |
| motion | `table-editable` | Missing local import: components/motion/table/index.tsx -> ./types |
| motion | `tool-result` | components/motion/tooltip.tsx(578,9): error TS2591: Cannot find name 'process'. Do you need to install type definitions for node? Try `npm i --save-dev @types/node` and then add 'node' to the types field in your tsconfig. |
| motion | `tooltip` | components/motion/tooltip.tsx(578,9): error TS2591: Cannot find name 'process'. Do you need to install type definitions for node? Try `npm i --save-dev @types/node` and then add 'node' to the types field in your tsconfig. |
| motion | `treemap` | components/motion/tooltip.tsx(578,9): error TS2591: Cannot find name 'process'. Do you need to install type definitions for node? Try `npm i --save-dev @types/node` and then add 'node' to the types field in your tsconfig. |
| motion | `voice-note` | components/motion/tooltip.tsx(578,9): error TS2591: Cannot find name 'process'. Do you need to install type definitions for node? Try `npm i --save-dev @types/node` and then add 'node' to the types field in your tsconfig. |
| motion | `volume-profile` | components/motion/tooltip.tsx(578,9): error TS2591: Cannot find name 'process'. Do you need to install type definitions for node? Try `npm i --save-dev @types/node` and then add 'node' to the types field in your tsconfig. |
| motion | `wallet-card` | Missing local import: components/motion/wallet-card/account-avatar.tsx -> ./types |
| transitions | `deployment-checklist-2` | External gallery file: src/components/WorkbenchPreview.tsx |
| transitions | `revision-timeline` | External gallery file: src/components/WorkbenchPreview.tsx |
