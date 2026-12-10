# Apple's official chart guidance (HIG Charts, Charting data, Gauges, Swift Charts, chart accessibility)

Scope note: sources are Apple primary sources only (HIG pages fetched via their JSON endpoints, Apple developer documentation, WWDC session pages and transcripts). Both HIG chart pages still carry a single change-log entry, "September 23, 2022: New page", so the core design guidance has not been revised since 2022; newer guidance arrives through Swift Charts docs and WWDC sessions (2023 pies and selection, 2024 function and vectorized plots, 2025 3D). Web mappings (Recharts / D3) are marked as inferences because they are not Apple statements.

## 1. HIG Charts and Charting data pages: when to use a chart, marks, axes, gridlines, labels, legends, color, descriptions, interactivity, best practices, pies

### Takeaway

Apple's HIG treats a chart as a focused statement about a few key insights: use one only when you need to convey or analyze information (otherwise a sortable list or table), prefer common types (bar, line, point), summarize the main message in text above the chart, keep data visually dominant over axes and gridlines, never require interaction to reveal critical information, and make every chart accessible. The HIG chart pages say nothing about pie or donut charts; that guidance lives in the Swift Charts SectorMark docs and WWDC23 (see section 2).

### Cited Findings

**When to use a chart (Charting data page)**

- Charts can range from "a simple graphic that provides glanceable information to a rich, interactive experience"; listed tasks: analyzing trends from historical or predicted values, visualizing the current state of a process/system/quantity that changes over time, and comparing data across categories. [HIG Charting data](https://developer.apple.com/design/human-interface-guidelines/charting-data)
- "Not every collection of data needs to be displayed in a chart. If you simply need to provide data, and you don't need to convey information about it or help people analyze it, consider offering the data in other ways, such as in a list or table that people can scroll, search, and sort." [HIG Charting data](https://developer.apple.com/design/human-interface-guidelines/charting-data)
- Bold rules: "Use a chart when you want to highlight important information about a dataset." "Keep a chart simple, letting people choose when they want additional details." Too much data makes a chart overwhelming; reveal more gradually (levels of detail, subsets, or several versions of a chart each with more functionality). [HIG Charting data](https://developer.apple.com/design/human-interface-guidelines/charting-data)
- An effective chart "highlights a few key pieces of information in a dataset." [HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts)

**Designing effective charts (Charting data page)**

- "In general, prefer using common chart types" such as bar and line, so people already know how to read them. [HIG Charting data](https://developer.apple.com/design/human-interface-guidelines/charting-data)
- "If you need to create a chart that presents data in a novel way, help people learn how to interpret the chart" (example: Activity introduces each ring individually with animation at pairing). [HIG Charting data](https://developer.apple.com/design/human-interface-guidelines/charting-data)
- "Examine the data from multiple levels or perspectives": macro (totals, averages), mid (useful subsets), individual points (specific values). [HIG Charting data](https://developer.apple.com/design/human-interface-guidelines/charting-data)
- "Aid comprehension by adding descriptive text to the chart": titles, subtitles, annotations, and a brief headline/summary (Weather: "Chance of light rain in the next hour"). A headline "doesn't take the place of accessibility labels." [HIG Charting data](https://developer.apple.com/design/human-interface-guidelines/charting-data)
- "Match the size of a chart to its functionality, topic, and level of detail"; small charts suit glanceable info or a preview of a larger chart revealed elsewhere. [HIG Charting data](https://developer.apple.com/design/human-interface-guidelines/charting-data)
- "Prefer consistency across multiple charts, deviating only when you need to highlight differences." [HIG Charting data](https://developer.apple.com/design/human-interface-guidelines/charting-data)
- "Maintain continuity among multiple charts that use the same data": one chart type and consistent colors, annotations, layouts, and descriptive text (Health Trends small charts expand into the same style). [HIG Charting data](https://developer.apple.com/design/human-interface-guidelines/charting-data)

**Anatomy and marks (Charts page)**

- Vocabulary: mark, plotting, plot area, scale, axis, ticks, grid lines, labels, accessibility labels, titles/subtitles/annotations, legend ("describes chart properties that aren't related to a mark's position, such as the use of color or shape"). A legend is created "when needed." [HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts)
- "Choose a mark type based on the information you want to communicate about the data." Bar: compare categories or relative proportions of parts in a whole; for change over time "especially well when each value can represent a sum, like the total number of steps taken in a day." Line: change over time, slope shows magnitude of change and trends. Point: individual values, relationship between two properties, outliers and clusters. [HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts)
- "Consider combining mark types when it adds clarity" (points on a line to highlight individual values). [HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts)

**Axes and gridlines (Charts page)**

- "Use a fixed or dynamic axis range depending on the meaning of your chart." Fixed when min/max are meaningful (battery 0% to 100%); dynamic when values vary widely and marks should fill the plot (Health Steps upper bound adapts so the largest value is near the top). [HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts)
- "Define the value of the lower bound based on mark type and chart usage." Bars work with zero; a zero baseline on a heart rate chart would obscure resting vs active differences. [HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts)
- "Prefer familiar sequences of values in the tick and grid-line labels" (0, 5, 10, not 1, 6, 11). [HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts)
- "Tailor the appearance of grid lines and labels to a chart's use cases." Too many overwhelm, too few prevent estimation; if people can inspect points by interacting, "you might use fewer grid lines and light label colors." [HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts)

**Descriptive content (Charts page)**

- "Write descriptions that help people understand what a chart does before they view it" (especially for VoiceOver users and people with certain cognitive disabilities). [HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts)
- "Summarize the main message of your chart to help make it approachable and useful for everyone" (Weather title and subtitle describe precipitation in the next hour). [HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts)

**Best practices (Charts page)**

- "Establish a consistent visual hierarchy": data most prominent, descriptions and axes provide context "without competing with the data." [HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts)
- "In a compact environment, maximize the width of the plot area": keep vertical-axis labels short, move units into the title, place a long category label inside the plot area if it doesn't obscure data. [HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts)
- "Make every chart in your app accessible" (VoiceOver plus Audio Graphs). [HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts)
- "Let people interact with the data when it makes sense, but don't require interaction to reveal critical information." Stocks shows a line for the chosen period (1D, 3M, 5Y); people "can drag a vertical indicator through the line graph, revealing the value at the selected time." [HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts)
- "Make it easy for everyone to interact with a chart": when marks are too small to target, "consider expanding the hit target to include the entire plot area, letting people scrub across the area." [HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts)
- "Make an interactive chart easy to navigate when using keyboard commands (including full keyboard access) or Switch Control": specify a logical path (navigate along the X axis instead of jumping), or for very large datasets let focus move among subsets of values. [HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts)
- "Help people notice important changes in a chart": animate changes to marks or axes, but also highlight changes in other ways for VoiceOver users and people who turn off animations (UIAccessibility/NSAccessibility notifications). [HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts)
- "Align a chart with surrounding interface elements": align the chart's leading edge with other views; put vertical-gridline labels on their trailing side; "consider shifting the Y axis to the trailing side of the chart so that its tick labels don't protrude past the chart's leading edge"; anchor an orphaned label to a gridline with a tick. [HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts)

**Color (Charts page)**

- "Avoid relying solely on color to differentiate between different pieces of data or communicate essential information in a chart." Supplement with shapes or patterns (Health uses two different point shapes for systolic and diastolic blood pressure). [HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts)
- "Aid comprehension by adding visual separation between contiguous areas of color" (separators between stacked bar segments). [HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts)

**Platform**

- watchOS: "In general, avoid requiring complex chart interactions"; prefer glanceable info and simple interactions; push detail to the iPhone app (Heart Rate on watch shows today; Health on iPhone shows multiple periods and lets people inspect marks). Other platforms: no additional considerations. [HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts)

**Pie / donut on HIG pages**

- Neither HIG chart page mentions pie or donut charts. [HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts); [HIG Charting data](https://developer.apple.com/design/human-interface-guidelines/charting-data)

### Inferences

- The HIG never bans any chart type. Its stance is "prefer common types; if novel, teach it." Restriction lists in a derived skill are the skill's own choice, not Apple's.
- The HIG's trailing Y axis is framed as an alignment technique (clean leading edge), not as a universal rule; Swift Charts makes it the default (section 2).
- Web mapping: "entire plot area as hit target" maps to a Recharts `Tooltip` with `cursor` (which triggers on the whole chart area by default) or a transparent D3 overlay `rect` with `pointermove` plus `d3.bisector` to find the nearest x.

### Gaps

- The HIG chart pages have no explicit rules on legend placement, label font sizes, number of series, or line widths.
- No 2023 to 2026 revisions to either HIG chart page were found; the change log shows only the 2022 creation.

## 2. Swift Charts: mark types, plotting functions, selection, scrolling, annotations, backgrounds, series styling, interpolation, defaults

### Takeaway

Swift Charts is compositional: seven marks (Bar, Line, Point, Area, Rule, Rectangle, Sector) plus vectorized/function "Plot" counterparts, combined in one chart. Key additions: SectorMark, value/range/angle selection, and scrolling (iOS 17); function and vectorized plots (iOS 18 / June 2024); Chart3D and SurfacePlot (iOS/macOS/visionOS 26 / June 2025). Defaults: Y axis on the trailing edge, "nicely rounded" axis values, gridlines with axes, system colors that are easy to differentiate, an automatic legend below the chart when series are color-encoded, and automatic VoiceOver elements plus Audio Graphs.

### Cited Findings

**Framework and versions**

- Swift Charts framework availability: iOS 16, iPadOS 16, macOS 13, tvOS 16, watchOS 9, visionOS 1. [Swift Charts docs](https://developer.apple.com/documentation/charts)
- Marks listed: AreaMark ("Represents data using the area of one or more regions"), LineMark, PointMark, RectangleMark, RuleMark ("a single horizontal or vertical rule"), BarMark, SectorMark ("A pie or donut sector showing how categories make up a total"). Vectorized plots: AreaPlot, LinePlot, PointPlot, RectanglePlot, RulePlot, BarPlot, SectorPlot; plus SurfacePlot under 3D. Also NumberBins/DateBins, MarkStackingMethod, AnnotationPosition, AnnotationOverflowResolution, ChartScrollTargetBehavior. [Swift Charts docs](https://developer.apple.com/documentation/charts)
- June 2024 update: vectorized plots (`LinePlot`, `AreaPlot`, `BarPlot` and others conform to `VectorizedChartContent`) and function graphing via a closure on `LinePlot`/`AreaPlot`. June 2025 update: `Chart3D`, `SurfacePlot`, and `PointMark`, `RectangleMark`, `RuleMark` conform to `Chart3DContent`. [Swift Charts updates](https://developer.apple.com/documentation/updates/swiftcharts)

**Marks and what each is for**

- A mark is "a graphical element that represents data"; Swift Charts "provides a small number of basic building blocks by combining them in different ways, you can create a wide range of charts." Composed examples named: box plot, multi-series line, population pyramid, range plot, stream graph, multi-series scatter, heat map, vector field. [WWDC22 Swift Charts: Raise the bar](https://developer.apple.com/videos/play/wwdc2022/10137/)
- BarMark: "The orientation of the bar depends on where the quantitative property is." Ranged bars use `yStart`/`yEnd` (or `xStart`/`xEnd`). Width via `width: .ratio(0.6)`. [WWDC22 Raise the bar](https://developer.apple.com/videos/play/wwdc2022/10137/)
- Ranged AreaMark (`yStart: Daily Min`, `yEnd: Daily Max`) at `.opacity(0.3)` composed under a LineMark of the daily average is Apple's canonical range-plus-average chart. [WWDC22 Raise the bar](https://developer.apple.com/videos/play/wwdc2022/10137/)
- RuleMark for averages/thresholds, with annotation: `RuleMark(y: .value("Average", averageValue)).lineStyle(StrokeStyle(lineWidth: 3)).annotation(position: .top, alignment: .leading) { Text("Average: ...").font(.headline) }`. [WWDC22 Raise the bar](https://developer.apple.com/videos/play/wwdc2022/10137/)
- RectangleMark (`xStart`/`xEnd`) visualizes a brushed range selection; heat maps are listed as a RectangleMark use but not demonstrated. [WWDC22 Raise the bar](https://developer.apple.com/videos/play/wwdc2022/10137/)
- Stacked vs grouped: "While the stacked bar chart is great for showing the total sales value for the two cities, it's not very good for comparing between the two cities. To make it easier to compare, we can turn this into a grouped bar chart" (`.position(by:)`). [WWDC22 Raise the bar](https://developer.apple.com/videos/play/wwdc2022/10137/)
- Symbols on lines: applying `.symbol(by:)` to a LineMark draws points that adapt to the line; "To make the series differentiable without color, we set the symbol to be derived from the city." [WWDC22 Hello Swift Charts](https://developer.apple.com/videos/play/wwdc2022/10136/)
- Swapping x and y transposes the chart "and give[s] the labels for each bar more space." [WWDC22 Hello Swift Charts](https://developer.apple.com/videos/play/wwdc2022/10136/)

**SectorMark (pie/donut)**

- SectorMark availability: iOS 17, iPadOS 17, macOS 14, tvOS 17, watchOS 10, visionOS 1. Initializer `angle`, `innerRadius` ("A non-zero value produces a donut chart"), `outerRadius`, `angularInset`. [SectorMark docs](https://developer.apple.com/documentation/charts/sectormark)
- Apple's own pie rules in the SectorMark docs: use no more than 5 to 7 sectors, combine the rest into "Other"; consider horizontal bar charts instead (they scale to many bars, are easier to label, allow more accurate comparisons); positive values only; very small proportions may be hard to discern, especially with an angular inset; usually order by decreasing size with "Other" last; a small angular inset improves contrast and readability; keep inset and corner radius small so they don't distort relative size. Example donut: `innerRadius: .ratio(0.618)`, `outerRadius: .inset(10)`, `angularInset: 1`, `.cornerRadius(4)`. [SectorMark docs](https://developer.apple.com/documentation/charts/sectormark)
- WWDC23: "Pie charts do not have axes, and they are great for casual settings where precision is not critical." "They work the best when representing part-to-whole data relationships." People like them "because of their round, approachable shapes." Converting BarMark(x:) to SectorMark(angle:) is the only change needed. Donut center text is placed with `chartBackground` + `chartProxy.plotAreaFrame` (secondary callout label above a bold title2 value). [WWDC23 Explore pie charts and interactivity](https://developer.apple.com/videos/play/wwdc2023/10037/)

**Selection and scrolling (iOS 17)**

- `chartXSelection(value:)` availability: iOS 17, macOS 14, tvOS 17, watchOS 10, visionOS 1. [chartXSelection docs](<https://developer.apple.com/documentation/swiftui/view/chartxselection(value:)>)
- `chartXSelection(value:)` handles gesture recognition and stores the raw value (app must match it to a data point); `chartXSelection(range:)` default gesture is two-finger tap on iOS and drag on macOS; single-value selection on macOS uses hover; `chartAngleSelection(value:)` for pies/donuts, with unselected sectors dimmed via opacity; custom gestures via `chartGesture` and `proxy.selectXValue(at:)`. [WWDC23 Explore pie charts and interactivity](https://developer.apple.com/videos/play/wwdc2023/10037/)
- Selection indicator pattern: a `RuleMark` at the selected x in `Color.gray.opacity(0.3)` with `zIndex(-1)` (behind lines), and a popover via `.annotation(position: .top, overflowResolution: .init(x: .fit(to: .chart), y: .disabled))` so it never leaves the horizontal bounds and sits just above the chart. [WWDC23 Explore pie charts and interactivity](https://developer.apple.com/videos/play/wwdc2023/10037/)
- Scrolling: `chartScrollableAxes(.horizontal)`, `chartXVisibleDomain(length: 30 days)`, `chartScrollPosition(x:)` (bind it to show totals for the visible range), `chartScrollTargetBehavior(.valueAligned(matching: hour 0, majorAlignment: day 1))` to snap to days and page by month. [WWDC23 Explore pie charts and interactivity](https://developer.apple.com/videos/play/wwdc2023/10037/)
- Pre-iOS-17 interaction: `chartOverlay`/`chartBackground` give a `ChartProxy` with `position(for:)`, `value(atX:)`, `plotAreaFrame`; brushing example uses a DragGesture over a clear rectangle and draws the range with RectangleMark, filtering a details view below. [WWDC22 Raise the bar](https://developer.apple.com/videos/play/wwdc2022/10137/)

**Axes, scales, legends, styling**

- `.chartXAxis { AxisMarks(values: .stride(by: .month)) { AxisGridLine(); AxisTick(); AxisValueLabel(format: .dateTime.month(.narrow)) } }`; Apple's example emphasizes quarter-start gridlines and labels only those. `AxisMarks(position: .leading)` moves Y from the default trailing edge; `preset: .extended` aids "visual alignment with the rest of the user interface"; `.hidden` hides an axis; `.chartLegend(.hidden)` hides the legend. [WWDC22 Raise the bar](https://developer.apple.com/videos/play/wwdc2022/10137/)
- Fixed scales: `.chartYScale(domain: 0 ... 200)`; "We'd like to fix the Y scale so that no matter what the current sales looks like, we always have a consistent Y scale." Explicit series colors: `.chartForegroundStyleScale(["San Francisco": .orange, "Cupertino": .pink])`. `chartPlotStyle` can size the plot area (for example height from number of categories). [WWDC22 Raise the bar](https://developer.apple.com/videos/play/wwdc2022/10137/)
- Small chart simplification: "The purpose of the top sales chart here is to give people a brief overview, so the axes aren't really necessary." Legend: "we already use opacity to highlight the best city, so we can hide the automatically generated legend." Crowded labels: "The default labels feel too crowded... Some labels get truncated." [WWDC22 Raise the bar](https://developer.apple.com/videos/play/wwdc2022/10137/)

**Defaults**

- Defaults: "nicely rounded values"; Y axis on the trailing edge; gridlines with axes; "The default colors are chosen to be system colors that are easy to differentiate"; legend added automatically with `foregroundStyle(by:)`; symbols only on request via `.symbol(by:)`; automatic VoiceOver elements; Dynamic Type, Dark Mode, device sizes, animation. [WWDC22 Raise the bar](https://developer.apple.com/videos/play/wwdc2022/10137/)
- "Swift Charts creates a legend below the chart"; supports Dark Mode, Dynamic Type, locales, High-Contrast mode, VoiceOver and Audio Graphs "for free." [WWDC22 Hello Swift Charts](https://developer.apple.com/videos/play/wwdc2022/10136/)

**Interpolation**

- `InterpolationMethod` (iOS 16+): `linear`, `monotone` ("cubic spline that preserves the monotonicity of the data"), `catmullRom(alpha:)`, `cardinal(tension:)`, `stepStart`, `stepCenter`, `stepEnd`. [InterpolationMethod docs](https://developer.apple.com/documentation/charts/interpolationmethod)
- Apple's demo uses `.catmullRom` only "to make the lines look smoother." [WWDC22 Raise the bar](https://developer.apple.com/videos/play/wwdc2022/10137/)

**Function and vectorized plots (June 2024 / iOS 18 cycle)**

- `LinePlot` plots a function `Double -> Double`; `AreaPlot` fills under a curve or between two functions via `(yStart:, yEnd:)`; parametric `LinePlot(x:y:t:domain:)`; return `.nan` for undefined values. [WWDC24 Vectorized and function plots](https://developer.apple.com/videos/play/wwdc2024/10155/)
- "Use Vectorized Plots for larger datasets where the entire plot is customized with the same modifiers and properties." "Use the Mark API when you have fewer data points, but need to customize each element ... or if you need complex layering with zIndex." Audio Graphs works on function plots. [WWDC24 Vectorized and function plots](https://developer.apple.com/videos/play/wwdc2024/10155/)

**3D (June 2025, iOS/macOS/visionOS 26)**

- `Chart3D` with z-axis modifiers (`chartZAxisLabel`, `chartZScale`, `chartZAxis`), `SurfacePlot`, `chart3DPose` (azimuth, inclination), `chart3DCameraProjection` (orthographic default, perspective optional). [WWDC25 Bring Swift Charts to the third dimension](https://developer.apple.com/videos/play/wwdc2025/313/)
- "3D charts work great when the shape of the data is more important than the exact values," especially when data "represents a physical position in 3D space"; "only consider 3D charts if requiring interaction enhances the experience"; "the choice between 2D and 3D isn't black and white." [WWDC25 session 313](https://developer.apple.com/videos/play/wwdc2025/313/)

### Inferences (web mapping, not Apple statements)

- BarMark ranged (`yStart`/`yEnd`): Recharts `<Bar dataKey="range">` where each datum's `range` is `[min, max]`; D3 `rect` with `y = y(max)`, `height = y(min) - y(max)`.
- Ranged AreaMark: Recharts `<Area dataKey="range">` with `[min, max]` arrays; D3 `d3.area().y0(d => y(d.min)).y1(d => y(d.max))`.
- RuleMark threshold/average: Recharts `<ReferenceLine y={avg} label=...>`; RectangleMark band: `<ReferenceArea x1 x2>`; selection rule: Recharts `Tooltip cursor` or a D3 line positioned by `bisector`.
- SectorMark: D3 `d3.pie()` with `padAngle` (angularInset) and `d3.arc().innerRadius(r * 0.618).cornerRadius(4)`; Recharts `<Pie innerRadius="61.8%" paddingAngle cornerRadius>`.
- Interpolation: D3 `curveLinear`, `curveMonotoneX`, `curveCatmullRom.alpha()`, `curveCardinal.tension()`, `curveStepBefore` / `curveStep` / `curveStepAfter` (Swift `stepStart`/`stepCenter`/`stepEnd` correspondence by meaning); Recharts `type="monotone" | "step" | "stepBefore" | "stepAfter" | "linear"`. Catmull-Rom and cardinal splines can overshoot real data values; monotone does not, which is why `monotone` is the safer smooth default.
- Scrolling charts: Recharts `Brush` or a horizontally scrollable container with a fixed visible window; D3 `zoom` constrained to x translation.
- Trailing Y axis: Recharts `<YAxis orientation="right">`; D3 `axisRight` placed at plot width.

### Gaps

- Exact default color order of Swift Charts' series palette is not documented in the sources fetched (only "system colors that are easy to differentiate").
- No WWDC26 Swift Charts additions were found (Swift Charts updates page lists nothing for 2026). Treat as open.
- RectangleMark heat-map design guidance (color scale choice) is not given by Apple beyond mentioning heat maps as a composable form.
- Default gridline count and tick count heuristics in Swift Charts are not documented in the sources.

## 3. WWDC design sessions: approachable, focused, accessible; summary headers; highlighting; consistency; pie vs bar

### Takeaway

"Design an effective chart" (WWDC22 110340) is the core design method: start from the chart's goal, focus on a few insights, test with real data, choose marks by how real data behaves (bars over lines when gaps and zeros exist), keep bars at zero, about four horizontal gridlines with intuitive steps, a headline that states the takeaway, large touch targets, and color as an addition to shape. "Design app experiences with charts" (110342) adds the size tiers (static / interactive / detailed), progressive disclosure, continuity between versions of the same chart, and treating multiple charts as a design system.

### Cited Findings

**Design an effective chart (WWDC22 110340)**

- "Good chart design begins with identifying the chart's goal." "An effective chart focuses on a few key pieces of information. Design charts with intention." Charts should be focused, approachable, and accessible. [WWDC22 110340](https://developer.apple.com/videos/play/wwdc2022/110340/)
- Mark choice with real data: points are good for outliers and clusters but hide patterns in messy data; lines "are great at representing rates of change" but with gaps "the segments connecting far-apart values become more prominent than the values themselves"; bars chosen because "zeros are visible without creating a distraction." "It's important to test your designs with real data early." "Design for a variety of scenarios in your data." [WWDC22 110340](https://developer.apple.com/videos/play/wwdc2022/110340/)
- Baseline: fixing the lower bound to 0 "is generally a good idea when using bar marks as it keeps the heights of the bars meaningful." Label the time axis with start and end dates. [WWDC22 110340](https://developer.apple.com/videos/play/wwdc2022/110340/)
- Gridlines: two are too few, seven "might be overwhelming"; chosen "around four horizontal grid lines and adjust as the range of the axis changes," with intuitive multiples (20s); time read "in steps of seven days, which gives us five grid lines for a 30-day period" (vertical time gridlines are used). Health trend platters have no gridlines or labels because they are "sneak peeks of larger charts." [WWDC22 110340](https://developer.apple.com/videos/play/wwdc2022/110340/)
- Descriptions: use "Pancakes sold" as the heading instead of a small axis label "off to the side"; takeaway title "Total Sales: 1,234 Pancakes"; Weather: "Light Rain Forecasted: Light rain is expected to start in 9 minutes and last for 36 minutes." Takeaways help people for whom examining chart details is time-consuming. [WWDC22 110340](https://developer.apple.com/videos/play/wwdc2022/110340/)
- Interaction: interactive tooltip; "adding padding and stretching targets to the full height of the chart" so any part, including white space above bars, works; design the same experience for keyboard, Voice Control, Switch Control, VoiceOver; size focus indicators large like touch targets. [WWDC22 110340](https://developer.apple.com/videos/play/wwdc2022/110340/)
- Highlighting: "You can even remove color to draw attention to features of a chart" (Health min/max heart rate); use "a color with more visual weight" to draw attention (Fitness trend charts highlight recent activity). [WWDC22 110340](https://developer.apple.com/videos/play/wwdc2022/110340/)
- Color: "use color as an addition ... and not the only means to convey critical information"; circles vs squares for two cities, then color; important for Differentiate Without Color; cultural meaning (US stocks green up / red down, "In some countries like China, however, people expect the opposite"); "If one color overpowers the other, a hierarchy can be implied," fixed by "evening out the saturation and luminosity"; pick colors "easy to differentiate by name" that contrast with each other and the chart; check with color-blindness filters; adapt for Dark Mode, Light Mode, Increase Contrast. [WWDC22 110340](https://developer.apple.com/videos/play/wwdc2022/110340/)

**Design app experiences with charts (WWDC22 110342, Nicholas Felton)**

- Chart use cases: historical or predicted values, portions of a whole ("the state of something that is completing, progressing towards a goal, or emptying"), comparisons. "Only the most important information should become a chart." [WWDC22 110342](https://developer.apple.com/videos/play/wwdc2022/110342/)
- Descriptions: "Sales in the Past 30 Days" "labels the elements of the chart but doesn't communicate anything more"; better "Sales in the past 30 days totaled 1,234 pancakes"; for unfamiliar data, interpret: "Sales for the past 30 days are up 12%, totaling 1,234 pancakes." [WWDC22 110342](https://developer.apple.com/videos/play/wwdc2022/110342/)
- Levels: macro (total, average), medium (subsets such as weekdays vs weekends), micro (last transaction, largest sale); summary rows such as daily average or best sales day. [WWDC22 110342](https://developer.apple.com/videos/play/wwdc2022/110342/)
- Size tiers: static small charts (Watch complications, Stocks thumbnails, Health trend platters) "don't require grid lines, labels, or interactivity, since they create the expectation that additional detail is just a tap away"; interactive charts are "the width of your view, but not full-height" with axis lines and labels, precise-value interaction, and time range or scope change; detailed charts take the most vertical space. [WWDC22 110342](https://developer.apple.com/videos/play/wwdc2022/110342/)
- "You should progressively reveal chart complexity." Continuity: "A chart should retain its shape and any numbers apparent in an earlier view should be preserved. You can add information, but showing something different can be frustrating or disorienting." Tappable summary rows under a chart update the chart. [WWDC22 110342](https://developer.apple.com/videos/play/wwdc2022/110342/)
- Design system: "When your app includes more than one chart, you've created a chart design system." Start with common styles; scatter "may require extra guidance"; "If you want to do something unique, it should be introduced clearly"; "Ideally, a new form is central to your app, not supplementary"; time-scope changes alone are "easily missed," so give each chart a distinct color, and change bar styling when the metric changes. [WWDC22 110342](https://developer.apple.com/videos/play/wwdc2022/110342/)

**Pie vs bar**

- Pie: casual settings where precision isn't critical, part-to-whole, approachable shapes, "absolutely stunning on a big screen." [WWDC23 10037](https://developer.apple.com/videos/play/wwdc2023/10037/) Bar is recommended when there are many categories, labels matter, or comparisons need accuracy. [SectorMark docs](https://developer.apple.com/documentation/charts/sectormark)

### Inferences

- Apple's "headline" pattern is title-as-takeaway, matching the existing skill's approach; but Apple's Health/Stocks "summary header" (label, big value, date range) is described in sessions only via examples, not as a spec with type styles.
- The "around four gridlines" and "steps of seven days" rules are the most concrete numeric gridline guidance Apple gives.

### Gaps

- No Apple source gives a numeric opacity for dimming non-highlighted bars; WWDC23 shows opacity-dimming of unselected sectors without a mandated value (the 0.3 figure appears for the range area and selection rule color).
- No Apple session found that specifies type styles (Footnote / Large Title) for chart summary headers; that mapping in the skill is the skill's own inference from Health.
- WWDC25 had no separate 2D chart design session found beyond session 313.

## 4. Gauges: HIG page, SwiftUI Gauge styles, where Apple uses them

### Takeaway

Apple has a full HIG Gauges page: a gauge "displays a specific numerical value within a range of values" on a circular or linear path, in standard (indicator) or capacity (fill) styles, plus an "accessory" variant echoing watch complications for Lock Screen widgets. Label the current value and both endpoints; a gradient fill can communicate purpose.

### Cited Findings

- "A gauge displays a specific numerical value within a range of values." It can add context about the range (a temperature gauge can label highs and lows and use a color spectrum). [HIG Gauges](https://developer.apple.com/design/human-interface-guidelines/gauges)
- Anatomy: circular or linear path; standard style shows an indicator at the value; capacity style shows a fill stopping at the value. Accessory variant "works well in iOS Lock Screen widgets and anywhere you want to echo the appearance of complications." [HIG Gauges](https://developer.apple.com/design/human-interface-guidelines/gauges)
- "Write succinct labels that describe the current value and both endpoints of the range" (VoiceOver reads visible labels). "Consider filling the path with a gradient to help communicate the purpose of the gauge" (red to blue for hot to cold). Not supported in tvOS. [HIG Gauges](https://developer.apple.com/design/human-interface-guidelines/gauges)
- macOS level indicators: capacity (continuous or discrete segments; "Consider using the continuous style for large ranges"; default fill green; change fill color at significant levels or use tiered colors), rating, and rarely relevance. [HIG Gauges](https://developer.apple.com/design/human-interface-guidelines/gauges)
- SwiftUI `GaugeStyle` (protocol iOS 16, macOS 13, watchOS 7, visionOS 1): `automatic`; `circular` ("An open ring with a marker"); `linear` (bar with a marker); `linearCapacity` (bar fills leading to trailing); `accessoryCircular` (open ring with marker); `accessoryCircularCapacity` ("A closed ring that's partially filled"); `accessoryLinear`; `accessoryLinearCapacity`. [GaugeStyle docs](https://developer.apple.com/documentation/swiftui/gaugestyle)
- Widgets: in vibrant rendering the system "desaturates text, images, and gauges." [HIG Widgets](https://developer.apple.com/design/human-interface-guidelines/widgets)

### Inferences

- A single bounded percentage (battery, ring progress, storage) is exactly the case Apple's gauge/capacity styles exist for. Web mapping: a linear capacity gauge is a styled `<meter>` or `role="meter"` element with `aria-valuemin/max/now` and visible min/max labels; a circular gauge is an SVG arc (D3 `arc` with start/end angles) with the same ARIA.
- Weather's UV Index and Air Quality modules visually use a gradient bar with a value marker (a `linear` gauge with gradient fill), consistent with the HIG gradient advice; this is from observation, not a fetched Apple source.

### Gaps

- Per-style availability (for example whether `circular`/`linear` non-accessory styles are available on iOS or watchOS only) was not on the GaugeStyle page; open.
- No Apple source fetched explicitly documents which first-party apps (Weather UV/AQI, watch complications) use gauges; open.

## 5. Accessibility: Audio Graphs, VoiceOver labels, Differentiate Without Color, describing trends

### Takeaway

Apple's chart accessibility has three layers: (1) a visible title and takeaway summary; (2) per-mark or per-group accessibility labels written for the chart's purpose (context first, actual values, spelled-out dates and units, no subjective words, describe meaning not color); (3) Audio Graphs (AXChartDescriptor: title, summary, axes, series) that sonify the data and auto-summarize shape, trend, and outliers. Visible axis and tick labels are hidden from assistive tech. Color is always paired with shape or pattern.

### Cited Findings

- Swift Charts gives a default Audio Graphs implementation and a default accessibility element per mark or group. "Consider using Audio Graphs to give VoiceOver users more information about your chart" by supplying a title and descriptive summary. Without Audio Graphs, provide an overview: identify the chart type, what each axis represents, and upper and lower axis bounds. [HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts)
- "Unlike an image, which requires one descriptive accessibility label, a chart often needs to offer an accessibility label for each important or interactive element"; decide per mark vs groups; a single label suits a small chart inside a button that opens a detailed version. [HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts)
- "Write accessibility labels that support the purpose of your chart": Maps elevation labels summarize portions of a route; Health labels every Steps bar. [HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts)
- Label rules: "Prioritize clarity and comprehensiveness" (include context like date or location; don't repeat axis names Audio Graphs already gives; context first then details); "Avoid using subjective terms" (rapidly, gradually, almost; use actual values); avoid ambiguous formats ("June 6" not "6/6"; "60 minutes" not "60m"); "Describe what the chart's details represent, not what they look like" (don't name colors); "Be consistent throughout your app when referring to a specific axis." [HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts)
- "Hide visible text labels for axes and ticks from assistive technologies." [HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts)
- VoiceOver example read-out: "June 1, 36 pancakes"; context value (date) first "makes it easier to quickly look for a specific value"; elevation section label "From 3.6 miles to 4.4 miles: Climb 100 feet, descend 5 feet"; Audio Graphs axis description "The x-axis is time. The y-axis is sales. There is one data series." [WWDC22 110340](https://developer.apple.com/videos/play/wwdc2022/110340/)
- Swift Charts mark customization: `.accessibilityLabel($0.name)` and `.accessibilityValue("\($0.sales) sold")` read as "Cachapa, 916 sold." [WWDC22 Raise the bar](https://developer.apple.com/videos/play/wwdc2022/10137/)
- Audio graphs encode the x-axis as time and the y-axis as pitch; a line plays as a continuous tone, scatter points as discrete tones. API types: AXChart, AXChartDescriptor, AXCategoricalDataAxisDescriptor, AXNumericDataAxisDescriptor, AXDataPoint, AXDataSeriesDescriptor, AXLiveAudioGraph (live-updating continuous series). [Audio graphs docs](https://developer.apple.com/documentation/accessibility/audio-graphs)
- AXChartDescriptor(title, summary, xAxis, yAxis, additionalAxes, series); numeric axes have title, range, gridlinePositions (played as haptics), and `valueDescriptionProvider` ("5 cups" not "5"); series `isContinuous` true for lines, false for points/bars. The summary is "kind of like providing alt text for your chart" and should "communicate the most important insights from your data in a sentence or two." The Explorer view provides shape, trend, and outliers from automatic statistical analysis. Dense data: group points into intervals with one element each. [WWDC21 Bring accessibility to charts in your app](https://developer.apple.com/videos/play/wwdc2021/10122/)
- SwiftUI `accessibilityChartDescriptor(_:)` is iOS 15+, macOS 12+, watchOS 8+, visionOS 1; it applies to any view representing a chart, including an `Image`. [accessibilityChartDescriptor docs](<https://developer.apple.com/documentation/swiftui/view/accessibilitychartdescriptor(_:)>)
- Differentiate Without Color: shapes per series (`.symbol(by:)`) [WWDC22 Hello Swift Charts](https://developer.apple.com/videos/play/wwdc2022/10136/); Health's two point shapes for blood pressure [HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts); circles vs squares for cities [WWDC22 110340](https://developer.apple.com/videos/play/wwdc2022/110340/).

### Inferences (web mapping)

- Web has no native Audio Graphs. Closest equivalents: a visually hidden structured summary (chart type, axes and bounds, series count, takeaway), a "view as table" toggle, per-mark `role="img"` or `role="listitem"` with `aria-label` ("June 1, 36 pancakes"), `aria-hidden="true"` on SVG axis and tick text, an `aria-live="polite"` region announcing changes when filters update, and arrow-key navigation along x with Home/End. Optional sonification libraries exist (for example Highcharts Sonification), but none is an Apple standard.
- "Avoid subjective terms" applies to accessibility labels; Apple still endorses interpretive headlines with numbers ("up 12%"), so takeaway titles should carry the value, not adjectives alone.

### Gaps

- Apple gives no template wording for trend summaries beyond "a sentence or two" of key insights and the "up 12%, totaling ..." example.
- Audio Graphs' minimum iOS version is not stated on the overview page; the WWDC21 timing and `accessibilityChartDescriptor` (iOS 15) imply iOS 15.

## 6. Charts in widgets and small sizes

### Takeaway

Small or static charts drop gridlines, labels, axes, and interactivity because they preview a detailed chart one tap away; a tiny chart inside a button gets one summary accessibility label. Widgets add: one primary purpose, text at 11pt or larger, no reliance on specific colors (widgets may render monochrome, tinted, or inverted), and grayscale contrast.

### Cited Findings

- Static small charts "don't require grid lines, labels, or interactivity." [WWDC22 110342](https://developer.apple.com/videos/play/wwdc2022/110342/)
- Health trend platters omit gridlines and labels: "Grid lines and labels would add distraction." [WWDC22 110340](https://developer.apple.com/videos/play/wwdc2022/110340/)
- Hiding axes on an overview chart: "the axes aren't really necessary." [WWDC22 Raise the bar](https://developer.apple.com/videos/play/wwdc2022/10137/)
- Small chart in a button: one succinct high-level label. [HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts)
- watchOS: avoid complex chart interactions; glanceable first. [HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts)
- Widgets: "Balance information density"; "Display only the information that's directly related to the widget's main purpose" (larger sizes may show "more detailed visualizations of the data"); "Convey meaning without relying on specific colors to represent information" (monochrome, tinted, inverted on watch faces); "Avoid very small font sizes ... 11 points or larger"; standard 16pt margins (11pt tighter); in vibrant mode use white/light gray for prominent content and darker grays for secondary, opaque grays rather than white opacities. [HIG Widgets](https://developer.apple.com/design/human-interface-guidelines/widgets)

### Inferences

- For web cards and sparklines: drop axes, gridlines, legends, and tooltips; keep one value label (current or last), keep the line's end dot, make the whole card the link, and give it one aria-label summarizing the trend with numbers.
- The widget "don't rely on specific colors" rule supports drawing sparklines in `label`/`secondary-label` tones with shape-based emphasis rather than red/green alone.

### Gaps

- The HIG Widgets page has no chart-specific rules (no guidance on sparkline stroke width or point count). The last 44k characters of the widgets page were not read.

## Divergences from Apple (rules in skills/nam-design-principle/data.md)

### Takeaway

data.md is largely compatible with Apple on titles-as-takeaways, zero baselines for bars, trailing Y axis, whole-plot scrubbing, highlight-and-mute, and color-plus-another-cue. It diverges most on (a) blanket bans (pies, donuts, gauges, 3D) that Apple supports with specific rules; (b) "elevated form on every view," which contradicts Apple's "prefer common chart types"; and (c) missing Apple mechanics: ranged bars/areas, RuleMark thresholds with annotations, Audio-Graph-style structured descriptions, label-writing rules, small/static chart tiers, scrolling, stacked separators, and change announcements.

### Cited Findings (each item: data.md rule, then Apple's position)

**Contradictions**

1. data.md "Choosing a chart": "Never: pies, donuts, gauges, 3D, or radar charts" and the part-of-whole row "Avoid: Pie, donut." Apple ships SectorMark (iOS 17) for part-to-whole in casual, low-precision settings, with rules: at most 5 to 7 sectors, "Other" last, descending order, positive values, small angular inset and corner radius, and a note to consider horizontal bars for accuracy. [SectorMark docs](https://developer.apple.com/documentation/charts/sectormark); [WWDC23 10037](https://developer.apple.com/videos/play/wwdc2023/10037/). Apple has a dedicated Gauges HIG page and eight SwiftUI gauge styles. [HIG Gauges](https://developer.apple.com/design/human-interface-guidelines/gauges); [GaugeStyle](https://developer.apple.com/documentation/swiftui/gaugestyle). Apple ships Chart3D (iOS/macOS/visionOS 26) for spatial data where shape matters more than exact values and interaction adds value. [WWDC25 313](https://developer.apple.com/videos/play/wwdc2025/313/). Radar: Apple is silent (no source supports or bans it).
2. data.md "KPI tiles": "Don't: a gauge or donut for a single percentage." Apple's gauge is defined as "a specific numerical value within a range," and `accessoryCircularCapacity` is "a closed ring that's partially filled." Portions of a whole and "progressing towards a goal" are a named chart use case. [HIG Gauges](https://developer.apple.com/design/human-interface-guidelines/gauges); [GaugeStyle](https://developer.apple.com/documentation/swiftui/gaugestyle); [WWDC22 110342](https://developer.apple.com/videos/play/wwdc2022/110342/)
3. data.md "Make it visual": "A default chart is the failure mode" and "Every view gets one hero chart in an elevated form" (dumbbell, beeswarm, bump, sankey, treemap...). Apple: "In general, prefer using common chart types"; a novel form needs explicit teaching; "Ideally, a new form is central to your app, not supplementary"; scatter "may require extra guidance." [HIG Charting data](https://developer.apple.com/design/human-interface-guidelines/charting-data); [WWDC22 110342](https://developer.apple.com/videos/play/wwdc2022/110342/). The skill's five-second test and "how to read" tooltip partially align with Apple's "help people learn how to interpret the chart."
4. data.md "Chart marks": "Gridlines are faint separator and horizontal only." Apple uses vertical time gridlines (five for a 30-day period in seven-day steps; month or quarter gridlines via `AxisMarks(values: .stride(by: .month))`). [WWDC22 110340](https://developer.apple.com/videos/play/wwdc2022/110340/); [WWDC22 Raise the bar](https://developer.apple.com/videos/play/wwdc2022/10137/). Swift Charts draws gridlines with both axes by default. [WWDC22 Raise the bar](https://developer.apple.com/videos/play/wwdc2022/10137/)
5. data.md "Telling the story": "Label series at the end of the line instead of a legend. Use a legend only when direct labels collide." Apple's default is an automatic legend below the chart whenever series are color-encoded; Apple hides it only when another encoding (such as opacity highlight) already explains it. Apple never says to prefer direct labels. [WWDC22 Hello Swift Charts](https://developer.apple.com/videos/play/wwdc2022/10136/); [WWDC22 Raise the bar](https://developer.apple.com/videos/play/wwdc2022/10137/). This is a stylistic divergence, not a correctness problem.
6. data.md "Apple-style chart anatomy": "Average and target: a 1px dashed rule in secondary-label." Apple's only RuleMark average example is a solid 3pt rule with a headline-font annotation in the series color. No Apple source mandates dashed or 1px. [WWDC22 Raise the bar](https://developer.apple.com/videos/play/wwdc2022/10137/). The skill's value may match Health visually, but it is not Apple-sourced.
7. data.md "Series colors": sequential data uses "one hue from a light tint to chart-1." Apple's gauge guidance endorses a multi-hue gradient (red to blue for hot to cold) to "communicate the purpose." [HIG Gauges](https://developer.apple.com/design/human-interface-guidelines/gauges)

**Under-specified or missing relative to Apple** 8. Ranged marks: data.md has no ranged bar (BarMark `yStart`/`yEnd`, as in min/max heart rate) or ranged area (AreaMark min/max at 0.3 opacity under an average LineMark). Its uncertainty section covers only thin error bars. [WWDC22 Raise the bar](https://developer.apple.com/videos/play/wwdc2022/10137/) 9. Thresholds and selection: data.md mentions a target rule but not RuleMark as the selection indicator (gray at 0.3 opacity, behind marks), or popover overflow handling (fit horizontally to the chart, sit above it). [WWDC23 10037](https://developer.apple.com/videos/play/wwdc2023/10037/) 10. Audio Graphs: data.md asks for "a text alternative that states the takeaway and key values" but omits Apple's structured overview (chart type, what each axis represents, axis bounds, number of series), the "sentence or two" summary, and the fallback when Audio Graphs isn't available. [HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts); [WWDC21 10122](https://developer.apple.com/videos/play/wwdc2021/10122/) 11. Accessibility label rules missing from data.md: context value first ("June 1, 36 pancakes"); no subjective terms; spelled-out dates and units; describe meaning, not color; consistent axis order; label per mark vs per group depending on purpose; one label for a tiny chart in a button; hide visible axis and tick labels from assistive tech. [HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts); [WWDC22 110340](https://developer.apple.com/videos/play/wwdc2022/110340/) 12. Keyboard and Switch Control: data.md says points are "reachable by keyboard" but not Apple's guidance to navigate along the X axis and to move focus among subsets for large datasets, or to size focus indicators large. [HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts); [WWDC22 110340](https://developer.apple.com/videos/play/wwdc2022/110340/) 13. Change notification: data.md animates between states but lacks Apple's rule to also signal changes in non-animated ways (screen reader announcement, reduced motion). [HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts) 14. Axis range: data.md lacks Apple's fixed vs dynamic range rule (battery 0 to 100 fixed; steps dynamic), the familiar-tick-sequence rule (0, 5, 10), "around four horizontal grid lines," and seven-day time steps. [HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts); [WWDC22 110340](https://developer.apple.com/videos/play/wwdc2022/110340/) 15. Size tiers and continuity: data.md has no static / interactive / detailed tiers (static charts drop gridlines, labels, interactivity), and no continuity rule ("A chart should retain its shape and any numbers apparent in an earlier view should be preserved"). [WWDC22 110342](https://developer.apple.com/videos/play/wwdc2022/110342/); [HIG Charting data](https://developer.apple.com/design/human-interface-guidelines/charting-data) 16. Consistent scales: data.md says a category keeps its color, but not Apple's fixed Y scale across states ("we always have a consistent Y scale") or "deviate only when you need to highlight differences," including a distinct color when the time scope or metric changes so the change is noticed. [WWDC22 Raise the bar](https://developer.apple.com/videos/play/wwdc2022/10137/); [WWDC22 110342](https://developer.apple.com/videos/play/wwdc2022/110342/) 17. Stacked separators: data.md lacks "Aid comprehension by adding visual separation between contiguous areas of color" (gaps between stacked segments; angularInset for sectors). [HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts) 18. Equal-weight series: data.md stresses hero vs muted, but not Apple's rule for series of equal status: even out saturation and luminosity so no false hierarchy, and pick colors easy to tell apart by name. [WWDC22 110340](https://developer.apple.com/videos/play/wwdc2022/110340/) 19. Cultural color meaning: data.md colors deltas success/destructive when up/down is good/bad, without Apple's note that red/green meanings flip by locale (China stocks). [WWDC22 110340](https://developer.apple.com/videos/play/wwdc2022/110340/) 20. Symbols for series: data.md says "pair it with direct labels, position, or pattern" but not Apple's primary technique of distinct point symbols per series (`symbol(by:)`), as in Health's blood pressure shapes. [HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts); [WWDC22 Hello Swift Charts](https://developer.apple.com/videos/play/wwdc2022/10136/) 21. Interpolation: data.md says nothing about curve type. Apple offers linear, monotone, Catmull-Rom, cardinal, and three step variants. [InterpolationMethod docs](https://developer.apple.com/documentation/charts/interpolationmethod) 22. Scrolling charts: data.md has no pattern for scrollable time windows (visible domain, snapping to days and paging by month, header totals for the visible range). [WWDC23 10037](https://developer.apple.com/videos/play/wwdc2023/10037/) 23. Heat maps: data.md covers sequential color but not RectangleMark heat maps as a composed form. [WWDC22 Raise the bar](https://developer.apple.com/videos/play/wwdc2022/10137/) 24. Mark choice with real data: data.md lacks Apple's reasoning that lines mislead when data has gaps or zeros (bars then work better), and its "test with real data early" rule. [WWDC22 110340](https://developer.apple.com/videos/play/wwdc2022/110340/) 25. Chart vs table: data.md's "Exact values: Table" row matches, but Apple's broader threshold ("if you don't need to convey information about it or help people analyze it," use a list or table) is not stated. [HIG Charting data](https://developer.apple.com/design/human-interface-guidelines/charting-data) 26. Compact layouts: data.md lacks "maximize the width of the plot area" with short Y labels, units moved to the title, and long category labels placed inside the plot. [HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts) 27. Widgets: data.md has no widget/small-card rules (text at least 11pt, don't rely on specific colors, grayscale contrast). [HIG Widgets](https://developer.apple.com/design/human-interface-guidelines/widgets)

**Aligned (no change needed)**

- Title as takeaway and summary headline [HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts); bars start at zero, lines may not [HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts); trailing Y axis [WWDC22 Raise the bar](https://developer.apple.com/videos/play/wwdc2022/10137/); whole plot area as the hit target and scrub rule [HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts); chart works without tooltips [HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts); highlight with visual weight, dim others with opacity [WWDC22 110340](https://developer.apple.com/videos/play/wwdc2022/110340/), [WWDC23 10037](https://developer.apple.com/videos/play/wwdc2023/10037/); time range control (D/W/M/Y) [WWDC22 110342](https://developer.apple.com/videos/play/wwdc2022/110342/); never color alone [HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts); data more prominent than axes [HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts).

### Inferences

- A faithful-to-Apple rewrite would replace "Never: pies, donuts, gauges, 3D" with conditional rules: pie/donut only for part-to-whole with 2 to 5 (max 7) parts, casual precision, descending order, "Other" last, small gaps; gauge for one value in a bounded range, with min, max, and current labels; 3D only for spatial data with interaction. Keep "prefer bars when precision matters" as Apple's own SectorMark doc does.
- The "elevated form on every view" rule is the largest philosophical gap. Apple's stance is that novelty must earn its place and be taught; a faithful rule would make the common form the default and allow an elevated form when it is central to the view and passes the five-second test.
- The skill's dashed 1px average rule, the 30% dim value, the Footnote/Large Title header spec, and direct labels over legends are reasonable house choices but should be labeled as house choices, not Apple rules.

### Gaps

- Whether Apple's first-party apps draw average lines dashed (Health appears to) could not be verified from a primary written source; open.
- Apple sources found are silent on radar charts, source lines, sample-size disclosure, and annotation counts (data.md's "one to three"); these are neither confirmed nor contradicted.
