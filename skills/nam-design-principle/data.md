# Data

Charts, KPI tiles, tables, and dashboards. Builds on [foundations.md](foundations.md). A dashboard tells a story: someone should see what matters, what changed, and what to do in about five seconds.

## Dashboard hierarchy

- The most important number sits top-left and is the largest thing on the page. Everything else is smaller and lower.
- Lead with 3 to 5 KPIs at most. More than that means nothing is primary; move the rest into a table or a drill-down.
- Order sections by the question people ask: how are we doing, what changed, why, what next.
- One view, one question. Split a dashboard that answers two unrelated questions.
- Filters and date range sit above the content they affect and are reflected in the URL.

❌ Don't: a wall of equal-sized tiles, or charts added because the data exists.

## KPI tiles

- A number never stands alone. Pair it with its context: change vs the previous period, vs target, or a sparkline of the trend.
- Show the change as an arrow plus a signed value ("▲ 12% vs last month"). Color it by direction (`success` green up, `destructive` red down, as in Stocks) when direction is the point; flip the meaning for locales where red means up, such as China. Otherwise keep it `secondary-label`.
- The label sits above the number in Footnote, front-loaded ("Revenue, this month"). Definitions go in a tooltip on the label.
- Value uses Large Title (or Display for a single hero number) with `tabular-nums`. Keep tiles in a row the same height.

✅ Do: "Returns rate **4.2%** ▼ 0.8 pts vs Q2".
- A bounded value (storage used, quota, progress toward a goal) may use a capacity gauge or ring, labeled with its current value and both ends of the range. Never reuse Activity-ring styling for unrelated data.

❌ Don't: a gauge or donut for an unbounded number, or a colored delta pill on every tile.

## Start from the message

Apple starts here too: decide what people should learn before choosing a chart ([Design an effective chart](https://developer.apple.com/videos/play/wwdc2022/110340/)). Product charts of a person's own data answer a question; take their form from [charts.md](charts.md). Reports, decks, client readouts, and published analysis make a point:

1. Write the takeaway as one sentence with a number before choosing a form ("Pros trust us twice as much as the category leader"). It becomes the title.
2. Pick the form that proves that sentence, from the table below. The same data gets a different chart for a different message.
3. Choose the one comparison that gives the number meaning: vs target, last period, competitors, or the average. Other comparisons go in a tooltip, table, or appendix.
4. Fit the audience: executives get the answer and one chart; analysts get the same chart plus filters, the breakdown, and "view as table".

| The message | Form | Emphasis |
|---|---|---|
| We lead, or X is biggest | Sorted horizontal bar | The hero bar in `chart-1`, the rest `chart-muted` |
| The gap closed or widened | Dumbbell; slope chart for 2–10 items | The gap labeled with its value |
| It changed when something happened | Line or columns | The event as an annotated rule |
| On or off track | Line or bar against a target rule; capacity bar for one value | The shortfall or surplus labeled |
| A few things make up most of it | Sorted bar, top 3 colored and the rest gray | The share the top items account for |
| What drove the change | Waterfall from start to end value, sorted by size | The biggest driver |
| X moves with Y | Scatter with a trend line | The points the message is about, labeled |
| This is unusual | Dot or strip plot, or points against a typical-range band | The outlier labeled |
| Groups disagree | Diverging bar or dot plot, centered on the average or zero | The group the message is about |
| N in 10 do this | Waffle, or a big number with one line of context | The share |
| Ranks shifted | Bump chart | The mover |
| People move between stages | Sankey, or slope for two stages | The biggest flow or leak |

**Several charts in a row** (decks, reports, long pages)
- One chart, one idea. A title that needs "and" is two charts.
- Order them as an argument: where we stand, what changed or what's wrong, why, what to do. Read in order, the titles alone tell the story.
- Keep an entity's color and a shared metric's scale the same across every chart.
- Build up instead of revealing everything at once: the context first, then the same chart with the hero added.
- The last chart's title says what to do, not just what happened.

❌ Don't: choose a chart before writing the takeaway, show every comparison the data allows, or title a sequence of charts with metric names.

## Choosing a chart

Pick by the relationship you're showing, not by variety.

| Showing | Use | Avoid |
|---|---|---|
| Change over time | Line; column for few periods; sparkline inline | Area stacks with many series |
| Ranking or comparison | Horizontal bar, sorted | Unsorted bars, radar |
| Part of a whole | One segmented capsule bar with narrow gaps between segments and a legend below (Storage); pie or donut for casual reading with 2–5 parts | Pie or donut with more than 7 parts, or when precision matters; treemap with tiny slices |
| Distribution | Histogram, box or dot plot | Averages alone |
| Relationship | Scatter, with the trend line if it matters | Dual-axis lines |
| Gap or deviation | Diverging bar, dumbbell | Two side-by-side charts |
| Survey scale (Likert) | 100% stacked bar, neutral in the middle; Top-2-Box as one sorted bar when only agreement matters | Separate bars per answer option |
| Values by place | Choropleth of normalized values; sorted bar when geography isn't the point | Raw counts on a map, bubble maps for rates |
| Exact values | Table | A chart with every value labeled |

- Prefer these common forms, as Apple does. A novel form from [Make it visual](#make-it-visual) only when it's central to the view.
- If the data doesn't need conveying or analyzing, use a sortable, searchable table instead of a chart.
- Pie or donut: 2–5 parts (7 at most), largest first, "Other" last, small gaps between slices; switch to a horizontal bar when precision matters.
- Gauge: one value in a bounded range, with the current value and both ends labeled.
- 3D only when the shape of spatial data matters more than exact values, and people can interact with it. Never radar charts.
- Horizontal bars when labels are long or there are more than about 7 categories.
- Small multiples beat one chart with more than 4 series.
- Likert: one style per deck, the same answer order and colors on every question, and the base shown.
- Maps: normalized values only (per capita, share, rate), 5–7 classed steps, and a visible legend.

## Make it visual

Apple prefers common chart types: a bar, line, point, or range chart styled well is the default, not a failure. A novel form is allowed only when it's central to the view, taught with a short "how to read" cue, and passes the five-second test.

- At most one novel form per view, so the page still reads as one system. Supporting charts stay common.

| Instead of | Try | When it wins |
|---|---|---|
| Grouped bars, two groups | Dumbbell | The gap between two groups or two periods is the point |
| Before-and-after bars | Slope chart | 2–10 items, start vs now, crossings matter |
| Long sorted bar | Lollipop or dot plot | 10+ items, bars feel heavy |
| A single percentage tile | Waffle or unit chart (10×10 grid or 10 icons) | One share is the hero ("7 in 10 Pros…") |
| Box plot or an average | Beeswarm or strip plot | Individual points matter, under about 500 of them |
| Rank table over time | Bump chart | Rank changes, 10 items or fewer |
| Line with 4+ series | Highlight-one small multiples | Each series has its own story |
| 100% stacked bar | Treemap | 6 parts or fewer, each big enough to label inside |
| Stage table | Sankey or alluvial | Where people move between stages, about 5 nodes per stage max |
| KPI tile | Big-number hero with sparkline and context line | One number carries the whole view |

**Polish that makes any chart look designed**
- Interactive charts lead with the summary header (see [Apple-style chart anatomy](#apple-style-chart-anatomy)); the takeaway is a plain sentence with numbers ("Up 12%, totaling 1,234"). Report charts use a takeaway title in Title 3.
- Strong contrast between the hero mark (`chart-1`, full saturation) and everything else (`chart-muted`, light). The contrast is what makes it look intentional.
- Category labels get an icon from the one icon family, or the brand logo for brands.
- Value labels sit on or at the end of the mark, in `label` (or `secondary-label` for context marks); series colors are too light for text. The hero value is bold and larger.
- No chart chrome: no box, no background, minimal axes. Let the chart use the full width of its container.
- Lines get rounded caps and an end dot with the label. Interactive charts keep a light trailing axis and reveal exact values by scrubbing; static previews drop axes and labels. Value labels instead of an axis are for reports and video only.
- An on-topic photo or illustration of the subject may sit beside the hero chart, never behind the data.
- Charts build in their reading order (axes, context, hero last), per [Motion](#motion).

**Guardrails**
- Five-second test: the novel form reads as fast as the common one, or it goes.
- Unfamiliar forms (beeswarm, bump, sankey) get a one-line "how to read" tooltip on the title.
- No pure decoration: every shape, icon, and color maps to data or identity.
- The [honesty check](#honesty-check) applies in full.

**Where to find ideas**
- Pick by data shape: [From Data to Viz](https://www.data-to-viz.com/), [Data Viz Project](https://datavizproject.com/), [Data Visualisation Catalogue](https://datavizcatalogue.com/), [FT Visual Vocabulary](https://github.com/Financial-Times/chart-doctor/tree/main/visual-vocabulary).
- Inspiration: [Information is Beautiful Awards](https://www.informationisbeautifulawards.com/showcase), [The Pudding](https://pudding.cool/), [Visual Cinnamon](https://www.visualcinnamon.com/portfolio/), [Dear Data](https://www.dear-data.com/), [Flourish gallery](https://public.flourish.studio/).
- Try unusual forms fast: [RAWGraphs](https://www.rawgraphs.io/).
- Story and message-first choice: [Storytelling with Data](https://www.storytellingwithdata.com/) (Cole Nussbaumer Knaflic); the FT Visual Vocabulary above, which groups forms by message.

## Telling the story on the chart

- The title states the takeaway, not the dataset: "Returns fell 18% after the policy change", not "Returns by month". The subtitle carries units and period.
- Highlight what matters, mute the rest: the key series in `chart-1`, context series in `chart-muted`.
- Annotate the moment that explains the shape (launch, price change, outage) directly on the chart with a short label.
- Label line series at the end of the line instead of a legend, unless direct labels collide. Stacked and segmented composition charts get a legend below, as Swift Charts does.
- Show the target or benchmark as a thin reference line with a label, not a second series.

## Apple-style chart anatomy

Model interactive charts on Health, Fitness, Stocks, and Screen Time. [charts.md](charts.md) catalogs which form each Apple app uses for which question.

- **Three size tiers:**
  - **Preview:** a static chart in a card or widget, with no axes, gridlines, labels, or interaction; the whole card links to the detail.
  - **Interactive:** full view width, light axes, scrubbing, and a time range control.
  - **Expanded:** the detail view with every control. Each tier keeps the previous one's shape, colors, and numbers, so the chart reads as the same object growing.

- **Summary header above the plot:** label in Footnote `secondary-label` ("Daily average"), the value in Large Title with its unit smaller in `secondary-label` ("7,432 steps"), and the range in Footnote ("Nov 1–7, 2026"). The header replaces a chart title on dashboards; the takeaway goes in the header label or a line below.
- **Scrubbing:** the whole plot area is the hit target. Dragging or hovering shows a thin vertical rule at the nearest value and swaps the header to that value and date. Leaving restores the summary.
- **Average and target:** a rule with a short label at its end ("Avg"), not a second series. Health and Screen Time appear to draw it as a 1px dashed line in `secondary-label` (observed, verify on device); Apple's only documented example is a solid 3px rule with a headline label.
- **Time range control:** a segmented control above the header (D, W, M, 6M, Y) when the range is the main way people explore.
- **Highlighted bar:** the selected or current bar in the series color, the others in the same hue at about 30% opacity.
- **Selection:** a gray rule at about 30% opacity behind the marks; an annotation fitted to the chart width, sitting above the plot rather than over the data; the header swaps to the selected value.
- **Range selection:** as in Stocks, choosing two points shades the span between them and shows its change, colored by that span's own direction. On the web: shift-drag, or a two-finger touch.
- **Scrollable time windows:** a fixed visible span (a week, a month) that pages by swiping or arrow buttons and snaps to whole days; the header totals whatever is visible.
- **Consistent scales:** keep the same Y scale across states when people compare them; when the metric changes, change the color too so the switch is noticed.
- **Screen readers:** each chart has a title and a short summary of its trend and extremes, and each mark (or group) has an accessible label with value, unit, and period.

## Annotations

- One to three per chart. More than that and none of them reads as the point.
- Text is Caption, sentence case, 2 to 6 words ("Price cut, Mar 4"). The highlighted annotation may use `label`; the rest stay `secondary-label`.
- Place the text in empty space next to the mark, 8px away, never over data. Keep every label horizontal.
- Use a leader line only when the text can't sit next to its mark: 1px `separator`, straight or one elbow, ending 4px short of the mark. No arrowheads.
- An event on a time axis gets a thin vertical rule (1px dashed `separator`) running full plot height, labeled at the top.
- A range (a promo period, a recession) gets a shaded band in `chart-muted` at 8–12% opacity behind the data, labeled at the top left.
- A highlighted point is a 6px dot in the series color with a 2px `surface` ring; the value label sits above it in `label`.
- Annotations never repeat the title. The title says what happened; the annotation says when or why.

❌ Don't: callout boxes, arrows, rotated text, or labeling every peak.

## Chart marks

- Axis ranges follow Apple: fixed when the bounds mean something (battery, 0–100%), dynamic when values vary (step counts). Bars start at zero; ranges and points may start elsewhere when zero hides the story.
- About four faint horizontal gridlines in `separator` at familiar steps (0, 5, 10), plus faint vertical gridlines at period boundaries (7-day steps, month or quarter starts). No chart borders or backgrounds.
- Value axis labels sit on the trailing (right) edge, as in Health and Stocks; time runs along the bottom with sparse labels (first, middle, last, or each period start).
- Axis text is Caption in `secondary-label`. Remove axis titles that repeat the subtitle.
- Bars: rounded data end (4px radius, or half the bar width when narrower), square at the baseline; gaps about 30–50% of bar width. Lines: 2px, 2.5px for the highlighted series. Points only where values are read.
- Tooltips on hover and focus show the exact value, unit, and period. The chart must still make sense without them.
- Sort categories by value unless the order is inherent (time, age bands, steps).
- Interpolation: linear by default; monotone when smoothing, because Catmull-Rom overshoots real values; step lines for states.
- Test with real data early. Lines mislead across gaps and zeros; switch to bars when the data has them.
- Contiguous colored areas (stacked segments, pie slices) get a thin gap in the background color between them.
- Equal-status series get colors of even saturation and lightness that people can name. To highlight, remove color from the context or give the focus color more weight (Fitness tints recent data stronger).
- Compact charts: maximize plot width, keep Y labels short, move units into the title, and put long category labels inside the plot.
- Heat maps are a grid of rectangles on a sequential scale with a legend.

## Honesty check

- Pick the date range for the question, not for the trend. If a longer range changes the story, show it.
- Use per capita, percent, or indexed values when groups differ in size. Raw counts only when the total itself is the point.
- Ink matches value: no area or bubble scaling for one-dimensional data, no cropped bar baselines.
- Reports, decks, and published analysis carry a source line: "Source: [org], [dataset], [period]". Product charts of a person's own data carry none, as in Apple's apps.
- Normalized or indexed data says so in the subtitle ("Index, Jan 2025 = 100").

## Series colors

Charts get their own tokens, used in this order for categories with no inherent color.

| Token | Light | Dark |
|---|---|---|
| `chart-1` | #0088ff | #0091ff |
| `chart-2` | #ff8d28 | #ff9230 |
| `chart-3` | #00c3d0 | #00d2e0 |
| `chart-4` | #cb30e0 | #db34f2 |
| `chart-5` | #ff2d55 | #ff375f |
| `chart-6` | #ffcc00 | #ffd600 |
| `chart-muted` | #8e8e93 | #8e8e93 |

- Values are Apple's 2025 system colors in their default appearance, in this order: blue, orange, teal, purple, pink, yellow.
- Apple also colors by meaning, and those uses come first when they apply:
  - **Direction:** green up, red down (Stocks), flipped for locales where red means up.
  - **Domain:** a category with a fixed color keeps it everywhere (each Health category, the Activity rings).
  - **Intensity:** a multi-hue scale when it communicates purpose, such as cold blue to hot red for temperature.
- One series: `chart-1` only. More than 6 series: group the tail into "Other", use small multiples, or color the top 3 and gray the rest (Screen Time).
- A category keeps its color across every chart on the page.
- Sequential data (heatmaps, choropleths): one hue from a light tint to `chart-1`, unless a semantic multi-hue scale fits. Diverging data: `chart-2` and `chart-1` through a neutral gray midpoint, centered on a meaningful value (zero, target, average).
- Brand colors replace these values, never the roles or the rules.
- Never rely on color alone: pair it with direct labels, position, or pattern.

## Accessibility

- Test the palette under red-green and blue-yellow color-blindness simulation. Adjacent series stay distinct or get direct labels.
- When brand colors fail that test, fall back to the Okabe-Ito palette.
- Every chart has a text alternative that states the takeaway and key values. Dashboards offer "view as table".
- Data points and legends are reachable by keyboard and show the same content as the hover tooltip.
- Series that are hard to tell apart by color also differ by point shape (circle, diamond, square) or get direct labels.
- Apple's chart accessibility model (Audio Graphs), mapped to the web:
  - A visually hidden overview: the chart type, what each axis measures and its bounds, the number of series, and a one- or two-sentence summary.
  - Labels per mark or per group, chosen by the chart's purpose, context first ("June 1, 36 pancakes"). Spell out dates and units, describe meaning rather than color, and use no subjective words ("great", "only").
  - Axis and tick text gets `aria-hidden`, since the overview covers it. A tiny chart inside a link gets one label for the whole chart.
- Keyboard: arrow keys move along the X axis, Home and End jump to the ends; very large datasets step through summarized subsets; the focus indicator is as large as a touch target.
- When the data changes, announce it through an `aria-live` region.

## Tables

- Right-align numbers, left-align text, and align headers with their column. Use `font-variant-numeric: tabular-nums`.
- Same decimals within a column. Units go in the header, not every cell.
- Row separators in `separator` or none; no zebra stripes and no vertical rules.
- Sticky header on scroll; sortable columns show the current sort direction.
- Inline bars or sparklines in a cell are fine for one column; color the whole cell only for a heatmap with a legend.
- On phones, keep the identifying column and 1–2 key values; move the rest into a row detail.

## Numbers

- Abbreviate large values in tiles and axes (1.2M, $4.5K); show full values in tables and tooltips.
- Round to what matters: 2 significant digits on axes, the precision people act on everywhere else.
- Percent change vs percentage-point change: say which ("▲ 3 pts" for a rate going from 40% to 43%).
- Dates in one format per view, with the period always visible ("Nov 1–30, 2026").
- Every number is real and sourced. Placeholder data is labeled as placeholder.

## Uncertainty and sample size

- Survey and sample-based charts show the base ("n=412") in the subtitle or footnote.
- Bases under 50 get a "small base" marker. Under 30, don't chart the cut; footnote it.
- Values within the margin of error are "about the same", never "higher". Show error bars when the gap is the point.
- Ranges and error bars are thin and `chart-muted`, behind the point estimate.
- Forecasts and projections are dashed with a shaded range, never solid.

## Check it rendered

Never call a chart done from the code. Open it in the browser (or render the frames, for video) and look at it.

- Screenshot at the real size it ships: desktop width, phone width (375px), and inside its actual container or slide.
- Five-second read: from the screenshot alone, the takeaway, the hero mark, and the key value are obvious. If not, fix the emphasis or the form.
- Labels and annotations don't collide, clip, or overlap data; nothing truncates at phone width.
- It fits its context: matches the surrounding page's type, colors, and density, and the chart form suits the audience.
- Values on screen match the source data. Spot-check the hero value and one other.
- Run color-blindness emulation (DevTools rendering panel or equivalent) and check that series stay distinct.
- Hover and keyboard focus show correct tooltips; loading and empty states look right.
- Video: render stills at the frame the finding lands and at the end of the hold, at final output size, and check them the same way.
- Fix what you find and screenshot again. Report what you checked.

## States

- Loading: skeleton in the final chart shape and size, so nothing shifts.
- Empty: say why (no data for this range, filter too narrow) and offer the fix.
- Partial or incomplete periods: mark them (dashed line segment, "partial" label), never let a half month look like a drop.
- One data point: show the number, not a chart.
- Error: keep the last good data visible with a stale marker when possible.

## Motion

- Charts draw in once on load with the smooth spring (0.5s, no bounce), and animate between states when filters change so people track what moved. Pair every animated change with a non-animated signal, such as a live-region announcement.
- No looping or animation on scroll. Reduced motion cross-fades to the final chart.
- Numbers may count up or roll to a new value (the `number-ticker` registry item):
  - Count up once on load with the smooth spring, landing exactly on the sourced value with its final formatting. Never overshoot or loop.
  - Use it only on the one or two hero numbers in a view; every other number is static.
  - When a value changes (a filter or live update), roll to the new value instead of counting from zero.
  - Reserve the final width with `tabular-nums` so nothing shifts, and keep the real value available to screen readers.
  - Reduced motion shows the final value immediately.

## Charts in video

Same rules as above, adapted to a timeline the viewer can't pause or hover. Video projects with their own shot spec (for example nam-looks-into-it's C4) follow that spec first.

- One chart, one finding. If the narration makes two points, cut to a second chart.
- No tooltips exist, so every value the narration names is labeled on the chart. Label nothing it doesn't name, except the axis.
- Build order: frame and axes, then context series or bars, then the finding last. The finding lands on the frame its key word is spoken, not before.
- Timing at 30fps: axes 8 frames; each context element 6–10 frames with a 3–4 frame stagger; the finding 12–18 frames, ease out, no overshoot.
- Hold the finished chart at least 2s after the finding lands, and 4–8s total on screen. The viewer needs reading time for the title before anything moves.
- Annotations appear on their spoken word, after the finding, never with it.
- Bars grow from the baseline; lines draw left to right. Don't fly, spin, or bounce elements in, and keep the camera locked while the chart builds.
- Size for the smallest screen it plays on: on a 1080px-wide vertical frame, axis text at least 28px, value labels at least 36px, title at least 56px. Keep everything inside the platform safe zone.
- Show at most 8 bars or 3 lines. Round values to what is spoken ("about 40%" on screen reads 40%, not 39.7%).
- Values that count up must stop exactly on the verified number, on its word (Motion rule above).
