# How Apple's own apps visualize data (iOS 26 / watchOS 26), and where the skill diverges

Scope note: covers Health, Fitness/Activity, Vitals, Sleep, Stocks, Weather, Screen Time, Battery, Storage and widgets. Primary sources are Apple's HIG (Charts, Charting data, Gauges, Activity rings, Widgets), the two WWDC22 chart sessions, and Apple support pages. Many support pages could not be read in full by the fetch tool (navigation menus swamped the text), and Apple publishes no spec for its own apps' chart styling. So a lot of the concrete anatomy below comes from secondary sources (MacRumors, Apple Community) or is marked **[observed, unverified]**: drawn from familiarity with the shipping UI, not confirmed by a source fetched in this session. Check those items on a device before treating them as rules. Today is Dec 2026, so iOS 27 has probably shipped (one search result mentioned iOS 27 HealthKit). This research did not cover iOS 27 changes.

Source key used below:

- HIG Charts: https://developer.apple.com/design/human-interface-guidelines/charts.md
- HIG Charting data: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/charting-data.json
- HIG Gauges: https://developer.apple.com/design/human-interface-guidelines/gauges.md
- HIG Activity rings: https://developer.apple.com/design/human-interface-guidelines/activity-rings.md
- HIG Widgets: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/widgets.json
- WWDC22 "Design app experiences with charts" (110342): https://developer.apple.com/videos/play/wwdc2022/110342/
- WWDC22 "Design an effective chart" (110340): https://developer.apple.com/videos/play/wwdc2022/110340/

Note: the fetched pages show Apple's URL numbers swapped relative to the titles. Page 110342 returned the "Design app experiences with charts" transcript and 110340 returned "Design an effective chart". Citations below follow what each page actually contained.

## Health: summary cards, trends, range control, header, scrubbing, range bars, points, category color

### Takeaway

Health uses two tiers of chart. Small static previews (Trends and Highlights cards) have no gridlines, labels or interaction. Full interactive charts carry a summary header, a time-range control, axes and scrubbing. Mark choice follows the data: bars for daily sums (Steps), min-max range bars for heart rate, two-shape point marks for blood pressure. Axis ranges are dynamic for unbounded metrics and not zero-based where zero hides the story (heart rate).

### Cited Findings

- Bar marks suit time-series data "when each value can represent a sum, like the total number of steps taken in a day." ([HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts.md))
- The Steps chart uses a dynamic Y range so "the largest number of steps in a particular time period is close to the top of the chart." ([HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts.md)) Low step counts still "make full use of the vertical space available." ([WWDC22 110340](https://developer.apple.com/videos/play/wwdc2022/110340/))
- A heart rate chart that always starts at zero "could obscure important differences between resting and active readings." Bar charts, by contrast, should use zero as the lower bound. ([HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts.md))
- The HIG's point-mark example is "per-day readings of heartbeats per minute over a 5 1/2-month period," used to show individual values, outliers and clusters. ([HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts.md))
- Blood pressure uses "a red circle to represent systolic values and a black or white diamond to represent diastolic values." Shape is added on top of color. ([HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts.md))
- The Health daily heart rate chart removes color to highlight the day's minimum and maximum. ([WWDC22 110340](https://developer.apple.com/videos/play/wwdc2022/110340/))
- Heart rate bars: "The top of the bar shows the maximum during that hour, the bottom the minimum." The bars are gray in the day view. (Apple Community, secondary: [thread 250207952](https://discussions.apple.com/thread/250207952))
- Trend platters are static previews with no gridlines or labels. They are a "sneak peek" of a larger chart, and gridlines "would add distraction." ([WWDC22 110340](https://developer.apple.com/videos/play/wwdc2022/110340/)) Static charts "create the expectation that additional detail is just a tap away." ([WWDC22 110342](https://developer.apple.com/videos/play/wwdc2022/110342/))
- Health Trends uses "the same style, colors, marks, and annotations" in the small and expanded charts. ([HIG Charting data](https://developer.apple.com/tutorials/data/design/human-interface-guidelines/charting-data.json)) An expanded chart should "retain its shape and any numbers apparent in an earlier view should be preserved." ([WWDC22 110342](https://developer.apple.com/videos/play/wwdc2022/110342/))
- The Activity screen in Health uses three bar charts, one per Activity ring. ([HIG Charting data](https://developer.apple.com/tutorials/data/design/human-interface-guidelines/charting-data.json))
- Each Steps bar gets its own accessibility label, "because the purpose of the chart is to give people their actual step count for each tracking period." ([HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts.md))
- Highlights compare the current period with past ones in sentences, for example "walking more than I usually do by this time of day" or "steps are up this year compared to last." One user reported the numbers had disappeared from some highlights. ([AppleVis, user report](https://applevis.com/comment/197407))
- Health picks dashboard card colors by metric type. ([Macworld opinion](https://www.macworld.com/article/225137/opinion-apples-health-app-really-needs-a-redesign.html))
- Heart rate views cover the last hour, day, week, month or year. ([Apple Support, Watch heart rate](https://support.apple.com/bn-in/guide/watch/apda88aefe4c/7.0))

### Inferences

- **[observed, unverified]** Interactive chart anatomy, top to bottom:
  1. Segmented control D / W / M / 6M / Y, full width.
  2. Header: a small uppercase label in secondary gray ("AVERAGE", "TOTAL", "RANGE"); a large bold value with its unit smaller and gray ("7,432 steps", "58–142 BPM"); a date range in secondary ("Nov 1–7, 2026").
  3. Plot: faint horizontal gridlines with value labels on the trailing edge, faint dotted vertical lines at period boundaries, sparse time labels along the bottom.
- **[observed, unverified]** Scrubbing (touch and hold, then drag) draws a thin vertical rule at the nearest mark and swaps the header to that mark's value and date. Lifting the finger restores the summary.
- **[observed, unverified]** Highlights cards: category icon and name in the category color, a timestamp on the trailing side, then one or two sentences. Below the text sits a mini chart, often two horizontal capsule bars comparing periods (current period in the category color, previous in gray, each with its value) or a mini line or bars with an average rule.
- **[observed, unverified]** Category colors: Activity orange, Heart red/pink, Body Measurements purple, Nutrition green, Respiratory blue, Sleep teal/indigo, Mindfulness teal. The category color is used for the marks across every chart in that category.
- **[observed, unverified]** Trends rows show a metric name, a circular up or down arrow badge, and the average now vs before.

### Gaps

- Open: an official description of Highlights card anatomy and the iOS 26 Health visual design. No Apple source found.
- Open: the exact Health category color list. Only secondary or observed.
- Open: whether Health's large numerals use SF Pro Rounded. Not confirmed.

## Fitness/Activity: rings, trends, workout charts, Vitals outliers

### Takeaway

Activity rings are a protected, single-purpose radial progress form. Three concentric rings (Move red, Exercise green, Stand cyan) fill clockwise toward each goal and overlap themselves past 100%. They always sit on black. Fitness trend charts use a stronger color for recent data.

### Cited Findings

- Rings show "an individual's daily progress toward Move, Exercise, and Stand goals." In watchOS they always contain three rings. In iOS they show only Move when no Watch is paired. ([HIG Activity rings](https://developer.apple.com/design/human-interface-guidelines/activity-rings.md))
- Ring colors: Move R250 G17 B79, Exercise R166 G255 B0, Stand R0 G255 B246. Labels and values tied to a ring use the matching color. ([HIG Activity rings](https://developer.apple.com/design/human-interface-guidelines/activity-rings.md))
- Ring rules: never change the colors or opacity; "Always display Activity rings on a black background"; keep a margin at least the gap between rings; never use rings for other data, for more than one person, for decoration, or for branding. ([HIG Activity rings](https://developer.apple.com/design/human-interface-guidelines/activity-rings.md))
- Past the goal, "the ring will overlap itself and continue filling." ([Android Authority, secondary](https://www.androidauthority.com/apple-rings-finally-cares-about-my-real-world-schedule-3485084))
- Activity onboarding animates the rings individually to teach what each one maps to. This is Apple's example of introducing an unfamiliar chart form. ([HIG Charting data](https://developer.apple.com/tutorials/data/design/human-interface-guidelines/charting-data.json); [WWDC22 110342](https://developer.apple.com/videos/play/wwdc2022/110342/))
- Fitness trend charts use a stronger color to highlight recent activity. The three rings use color to distinguish categories. ([WWDC22 110340](https://developer.apple.com/videos/play/wwdc2022/110340/))
- Vitals (watchOS 11+) classifies overnight metrics (heart rate, respiratory rate, blood oxygen, wrist temperature, sleep duration) as typical or outlier against a personal typical range built from 7 nights. It notifies when at least two metrics are out of range. ([Apple Support 120142](https://support.apple.com/en-my/120142); [App Store](https://apps.apple.com/app/vitals/id6502615819))
- Elevation charts in Maps (the same family as workout elevation) use many thin vertical bars, and accessibility labels summarize sections: "From 3.6 miles to 4.4 miles: Climb 100 feet, descend 5 feet." ([HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts.md); [WWDC22 110340](https://developer.apple.com/videos/play/wwdc2022/110340/))

### Inferences

- **[observed, unverified]** Ring geometry: thick strokes with round caps and a darker track of the same hue under each ring. Past 100%, the cap end carries a small shadow so the overlap reads.
- **[observed, unverified]** Vitals: each metric is a dot plotted against a gray band for the typical range. Out-of-range values are highlighted (orange or a colored dot outside the band), with a text summary such as "1 outlier."
- **[observed, unverified]** Workout detail: the heart rate line is colored by zone (five zones, cool to hot colors), with zone time shown as horizontal bars. Pace and elevation are area or line charts under a summary header.

### Gaps

- Open: official specs for workout charts (heart rate zone colors, pace, elevation) and for the Vitals display. Not found.
- Open: Fitness trend arrows. No source describes their styling.

## Sleep: stages chart and Sleep Score

### Takeaway

Sleep shows a per-night stages chart (Awake, REM, Core, Deep) plus nightly bars across D/W/M/6M. watchOS 26 adds a 0-100 Sleep Score built from Duration (50 points), Bedtime (30) and Interruptions (20). The score does not use stages.

### Cited Findings

- The score runs from 0 to 100: duration 50 points, bedtime consistency 30 (last 13 nights), interruptions 20. Labels run from Very Low to Very High. Tap the score, then the info icon, for the breakdown. ([Apple Support 108906](https://support.apple.com/en-us/108906))
- The history bar graph shows "total time asleep for each night and time in each stage." Ranges are D, W, M, 6M. "Show More Sleep Data" offers Stages, Amounts and Comparisons (heart rate and respiratory rate against time asleep). ([Apple Support 108906](https://support.apple.com/en-us/108906))
- On the Watch, turning the Digital Crown shows Sleep Stages, Time Asleep and the last 14 days. ([Apple Support 108906](https://support.apple.com/en-us/108906); [Tom's Guide](https://www.tomsguide.com/wellness/smartwatches/watchos-26-heres-how-to-enable-your-apple-watchs-sleep-score))
- watchOS/iOS 26.2 relabeled the score ranges to better match how people feel. ([MacRumors](https://www.macrumors.com/2025/11/04/watchos-26-2-updates-sleep-score-ranges/))
- The score doesn't factor in sleep stages. ([MacRumors](https://www.macrumors.com/2025/09/10/watchos-26-sleep-score/))

### Inferences

- **[observed, unverified]** The stages chart is a state timeline (hypnogram). There are four horizontal lanes, top to bottom: Awake (coral/orange), REM (light blue/cyan), Core (blue), Deep (indigo/purple). Each stage interval is a rounded capsule in its lane. Thin vertical connectors join consecutive segments, so the night reads as a stepped line. Lane labels sit on the leading side, the time axis runs along the bottom, and the header gives total time asleep and the date. Selecting a stage dims the others.
- **[observed, unverified]** Week view: one stacked vertical bar per night, segmented by stage in the same colors.

### Gaps

- Open: official stage colors and the visual form of the Sleep Score (ring, number, or component bars). The support page explicitly omits colors.
- Open: the exact 26.2 range labels.

## Stocks: direction color, previous close, area fill, ranges, sparklines, scrubbing

### Takeaway

Stocks is Apple's canonical line chart. One line covers the chosen range, colored green or red by direction (US convention). A dashed previous-close rule appears in the day view. A vertical indicator scrubs single values, and a two-finger hold measures change between two points. Watchlist rows carry small color-coded sparklines.

### Cited Findings

- Stocks shows a line over the chosen period ("one day, three months, or five years"). People can "drag a vertical indicator through the line graph, revealing the value at the selected time." ([HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts.md))
- Touch and hold shows the value at a date. Touch and hold with two fingers shows "the difference in value over a period." The support guide lists range buttons from 6 months to 10 years (it may describe the Mac app; shorter ranges were not listed in the fetched text). ([Apple Support, Check stocks](https://support.apple.com/guide/iphone/check-stocks-iph1ac0b1bc/ios))
- Watchlist row, left to right: symbol and name, "a performance chart," price, price change. ([Apple Support, Check stocks](https://support.apple.com/guide/iphone/check-stocks-iph1ac0b1bc/ios)) Apple describes these as "color-coded sparklines." ([search summary of Apple Support](https://support.apple.com/guide/stocks/stc4cfc704df/mac))
- Green means gains and red means losses in the US, but culture changes this (reversed in China). ([WWDC22 110340](https://developer.apple.com/videos/play/wwdc2022/110340/))
- The dashed horizontal line "shows you where things were yesterday," labeled with the closing price. ([leancrew, secondary](https://leancrew.com/all-this/2025/04/plotting-a-plunge/)) When the previous close is far outside the plotted range, the line can be absent from view. ([MacRumors forum, secondary](https://forums.macrumors.com/threads/ios-stocks-app-definitions.2177025/))
- watchOS Stocks widget: red background for falling values, green for rising. ([HIG Widgets](https://developer.apple.com/tutorials/data/design/human-interface-guidelines/widgets.json))
- Stocks thumbnails are static, "repeating thumbnail charts," and the detail chart is interactive. ([WWDC22 110342](https://developer.apple.com/videos/play/wwdc2022/110342/))

### Inferences

- **[observed, unverified]** The detail line is about 2pt, colored green if the last price is above the reference (previous close for 1D, range start otherwise) and red if below. Under it is a same-hue gradient area fading to transparent. Price labels sit on the trailing axis with faint gridlines, and time labels run along the bottom.
- **[observed, unverified]** Scrubbing shows a vertical rule with a dot on the line, and the header swaps to that price and timestamp. Two-finger selection shades the region between the fingers and shows the change and percent for that span, colored by its own direction.
- **[observed, unverified]** Watchlist sparklines are single-color lines with a faint dotted previous-close baseline. The change pill on the trailing side is filled green or red and toggles between percent, points and market cap on tap.
- **[observed, unverified]** Ranges on iPhone run 1D, 1W, 1M, 3M, 6M, YTD, 1Y, 2Y, 5Y, 10Y.

### Gaps

- Open: no official statement of the line color rule (one user saw a red line above the previous close) or of the gradient fill.

## Weather: hourly, 10-day range bars, UV/AQI scales, precipitation, wind, pressure, modules

### Takeaway

Weather leads every chart with a plain-language sentence, then uses domain-specific forms. The 10-day list uses temperature-gradient range capsules scaled to the 10-day span, with a white current-temperature dot. Each condition module is a card with a symbol, a small header, a big value and a sentence, and opens into a detail chart.

### Cited Findings

- Weather shows a title and subtitle summarizing next-hour precipitation, "giving people the most important information without requiring them to examine the details of the chart." ([HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts.md)) An example is "Light rain is expected to start in 9 minutes and last for 36 minutes." ([WWDC22 110340](https://developer.apple.com/videos/play/wwdc2022/110340/)) "Chance of light rain in the next hour" sits above the 24-hour hourly list. ([HIG Charting data](https://developer.apple.com/tutorials/data/design/human-interface-guidelines/charting-data.json))
- 10-day bar: the day's likely low-high range. "The white dot on the bar is where the current temperature fits in the forecasted range." ([MacRumors](https://www.macrumors.com/how-to/iphone-weather-app-bar/)) Bars are positioned "relative to the 10 day low and high temps." ([Apple Community, secondary](https://discussions.apple.com/thread/253179820)) The bars and dot date from iOS 15. ([MacRumors iOS 16 guide](https://www.macrumors.com/guide/ios-16-weather/))
- Temperature color scale: dark blue below 0°C, light blue 0-15, green 15-20, yellow 20-25, orange 25-30, red 30 and above. ([MacRumors](https://www.macrumors.com/how-to/iphone-weather-app-bar/))
- Color can communicate intensity, such as heat in a forecast. ([WWDC22 110340](https://developer.apple.com/videos/play/wwdc2022/110340/))
- Modules have been tappable since iOS 16 and open charts:
  - Temperature: a day graph marking peak high and low.
  - Feels Like: a second temperature chart.
  - Precipitation: a 24-hour total plus a 12-hour map forecast.
  - UV: current, peak, and protection text.
  - Wind: speeds and direction through the day.
  - Humidity, Visibility and Pressure: through the day, with pressure rising or falling.
  - Sunrise: first and last light plus monthly averages.
  - Air Quality: a graph plus the primary pollutant.

  ([MacRumors iOS 16 guide](https://www.macrumors.com/guide/ios-16-weather/))

- Gauges can show both endpoints and use "a spectrum of colors," for example a temperature gauge from red to blue. ([HIG Gauges](https://developer.apple.com/design/human-interface-guidelines/gauges.md))
- Weather widgets focus on current temperature, high and low, and conditions. ([HIG Widgets](https://developer.apple.com/tutorials/data/design/human-interface-guidelines/widgets.json))

### Inferences

- **[observed, unverified]** 10-day row: day name | condition symbol (precipitation percent under it in cyan) | low (secondary) | a capsule track in dim gray with the day's colored segment as a horizontal gradient of the temperature scale | high (primary). Today's segment carries a white dot with a thin dark ring.
- **[observed, unverified]** Module card: a rounded rect in translucent material over the animated sky; a small uppercase header in secondary with an SF Symbol ("☀ UV INDEX"); a big value; a level word ("Moderate"); then a sentence ("Use sun protection until 4 PM").
  - UV and AQI add a thin linear gradient bar (green → yellow → orange → red → purple) with a white dot at the current value.
  - Wind uses a compass dial with an arrow and the speed in the center.
  - Pressure uses a tick-marked arc gauge with a needle and a rising/falling arrow.
  - Sunrise uses a sine curve with a sun dot at the current time.
  - Moon (added around iOS 18) shows a phase image, illumination percent and the next full moon.
- **[observed, unverified]** Detail view: a day strip at the top, a condition menu (Temperature, UV, Wind, Precipitation, Feels Like, Humidity, Visibility, Pressure), and a line or bar chart with a gradient fill. The temperature line is colored by the temperature scale, with "H" and "L" labels on the extremes. Scrubbing updates the header. Precipitation shows bars per hour with a chance-of-precipitation line.

### Gaps

- Open: an official UV/AQI gradient spec, and whether iOS 26 changed module headers (uppercase vs sentence case) under Liquid Glass.

## Screen Time: stacked bars, average, week-over-week

### Takeaway

Screen Time pairs a Daily Average header with a stacked bar chart where only the top three categories get color and everything else is gray. It supports Week and Day views and swiping through history.

### Cited Findings

- The Daily Average chart shows total device time. Week and Day summaries are available, you swipe to see past data, and pickups and notifications appear below. ([Apple Support, Screen Time](https://support.apple.com/guide/iphone/get-started-with-screen-time-iphbfa595995/ios))
- The top three categories are shown in color (examples: dark blue, light blue, orange) and the rest in gray. ([Apple Community, secondary](https://discussions.apple.com/docs/DOC-250009382))

### Inferences

- **[observed, unverified]** Header: "Daily Average" label, then a big "3h 12m," then a trend line with an arrow icon ("12% from last week"). The week chart has seven stacked vertical bars with rounded tops, a dashed horizontal "avg" line in green with its label on the trailing side, a time axis on the trailing edge, and a legend of colored category names with totals below. The day view uses 24 hourly stacked bars.

### Gaps

- Open: no source confirmed the dashed average line or the week-over-week percent styling.

## Battery and Storage

### Takeaway

Battery uses a fixed 0-100% axis because the bounds are meaningful. iOS 26 replaced the 24-hour/10-day views with a weekly average-usage view that flags above-normal days in orange. Storage is a single horizontal stacked bar with thin gaps between colored segments and a legend.

### Cited Findings

- The battery chart's axis is fixed at 0-100% so people can see full or empty at a glance. Changing it "would be confusing." ([WWDC22 110340](https://developer.apple.com/videos/play/wwdc2022/110340/); [HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts.md))
- iOS 26 Battery shows weekly average use compared with your typical average. When usage runs high, "the Daily Usage graphic will appear highlighted in orange," and high-drain apps get an orange label. ([MacRumors](https://www.macrumors.com/2025/06/09/ios-26-battery-settings-overhaul/))
- In an informal forum poll, about 69% preferred the iOS 18 battery view (self-selected, not representative). ([MacRumors forums](https://forums.macrumors.com/threads/ios-26s-redesign-of-the-battery-section-of-settings-utterly-useless.2459556))
- iPhone Storage uses "a single bar mark containing several segments of different colors... The bar includes a narrow strip of empty space between each pair of segments." ([HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts.md))

### Inferences

- **[observed, unverified]** iOS 18 and earlier: Battery Level bars in green (yellow in Low Power Mode), with charging periods marked by a green band and lightning glyphs. A paired Activity chart stacked Screen On (dark) and Screen Off (light) bars.
- **[observed, unverified]** iOS 26: seven daily bars against an average rule, with today highlighted.
- **[observed, unverified]** Storage: a capsule bar with segments for Apps, Photos, Messages, iOS and System Data. Below it, a legend of colored dots with names. A big "X GB of Y GB used" header sits above.

### Gaps

- Open: official iOS 26 Battery chart anatomy (the average line, bar style).

## Widgets: small/medium/large, Smart Stack, Lock Screen gauges

### Takeaway

Widget charts are static previews: no axes or gridlines, one core number plus a sparkline, rings or a gauge. Lock Screen accessory widgets use circular or linear gauges and must read in monochrome (vibrant/tinted/clear modes), so color can't carry meaning alone.

### Cited Findings

- Static charts (Watch complications, Stocks thumbnails, Health trend platters) have no gridlines, labels or interactivity. ([WWDC22 110342](https://developer.apple.com/videos/play/wwdc2022/110342/))
- Widget rules:
  - Prioritize the core info (Weather: current temperature, high and low, conditions).
  - Avoid both sparse and overly dense layouts.
  - Scale detail with size, and don't stretch small content into a larger widget.
  - Margins are 16pt (11pt for tight groupings), and text is at least 11pt.
  - Show "last updated" text if people check more often than the data refreshes.
  - Animated transitions last up to 2 seconds.

  ([HIG Widgets](https://developer.apple.com/tutorials/data/design/human-interface-guidelines/widgets.json))

- Rendering modes: full color, accented (tinted white on iPhone), and vibrant (Lock Screen and StandBy: "white or light gray for the most prominent content and darker grayscale values for secondary"). Clear and tinted Home Screen appearances desaturate content and add Liquid Glass. "Convey meaning without relying on specific colors." ([HIG Widgets](https://developer.apple.com/tutorials/data/design/human-interface-guidelines/widgets.json))
- Gauges come in a standard style (an indicator at the value) and a capacity style (a fill to the value), each circular or linear. An accessory variant echoes watchOS complications for Lock Screen widgets. Labels should cover the current value and both endpoints. ([HIG Gauges](https://developer.apple.com/design/human-interface-guidelines/gauges.md))
- The watch Smart Stack surfaces widgets by relevance (location, workouts). ([HIG Widgets](https://developer.apple.com/tutorials/data/design/human-interface-guidelines/widgets.json))
- In watchOS, avoid complex chart interactions. Heart Rate on the Watch shows today only, and iPhone Health shows multiple periods. ([HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts.md))

### Inferences

- **[observed, unverified]**
  - Small Stocks widget: symbol, price, a change pill, and a sparkline with a dotted baseline.
  - Medium Stocks widget: a list of rows with sparklines.
  - Weather medium widget: an hourly row (time, symbol, temperature).
  - Fitness widget: rings plus colored Move/Exercise/Stand values.
  - Lock Screen circular gauges: battery, UV, AQI, and temperature (low-high arc with a current dot and the value in the center).

### Gaps

- Open: WWDC25 widget sessions were not reviewed.

## Across apps: common anatomy, color, typography, what Apple avoids

### Takeaway

Apple prefers common forms (bar, line, point), keeps one style across preview and detail, puts a summary or plain-language sentence above the plot, keeps axes light and on the trailing edge, makes the whole plot the hit target, and never relies on color alone.

### Cited Findings

- "In general, prefer using common chart types," bar and line. Novel forms need teaching. ([HIG Charting data](https://developer.apple.com/tutorials/data/design/human-interface-guidelines/charting-data.json))
- Data is the most prominent element; descriptions and axes "provide additional context without competing." ([HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts.md))
- Shift the Y axis to the trailing side so labels don't protrude past the leading edge, and put vertical gridline labels on their trailing side. ([HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts.md))
- Interactive charts use "fewer grid lines and light label colors." Tick sequences should be familiar (0, 5, 10). ([HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts.md))
- Maximize plot width in compact layouts, move units to the title, and keep axis labels short. ([HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts.md))
- Expand the hit target to the whole plot. Don't require interaction for critical information. Support keyboard and Switch Control paths along the X axis. ([HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts.md)) Touch targets stretch "to the full height of the chart." ([WWDC22 110340](https://developer.apple.com/videos/play/wwdc2022/110340/))
- Combining a line with points works when individual values matter. ([HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts.md))
- Titles should carry the takeaway, not just name the data ("up 12%, totaling 1,234"). ([WWDC22 110342](https://developer.apple.com/videos/play/wwdc2022/110342/))
- Prefer consistency and deviate "only when you need to highlight differences." ([HIG Charting data](https://developer.apple.com/tutorials/data/design/human-interface-guidelines/charting-data.json))
- Accessibility labels use actual values and no subjective words ("rapidly"), write "June 6" not "6/6," and describe meaning, not color. Axis and tick labels are hidden from VoiceOver, and Audio Graphs are offered. ([HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts.md))
- Animate changes but also signal them for VoiceOver and reduced-motion users. ([HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts.md))

### Inferences

- **[observed, unverified]** Rounded data ends on bars, the selected bar at full color with others dimmed, and capsule-shaped range marks are consistent across Health, Screen Time and Battery.
- **[observed, unverified]** Number typography: SF Pro Rounded or SF Compact Rounded for Activity and Fitness numbers. Health and Weather headline numbers appear to use SF Pro (Weather's large current temperature is thin SF Pro). Not confirmed.
- What Apple avoids, across these apps: pie charts are absent from all of them. No 3D (aside from the developer-facing Swift Charts 3D, WWDC25 313), no dual axes, no chart borders or backgrounds, no legends on single-series charts, and no value labels on every bar in interactive charts (values come from scrubbing). It does ship radial forms: rings (progress) and gauges (position in a bounded range).

### Gaps

- Open: confirmation of Apple's numeral font per app.

## How Apple picks the chart (question type → form)

### Takeaway

Apple chooses by the question and the domain, and reuses a small set of forms. The list below combines the cited findings with the observed forms (marked).

### Cited Findings

- Bars for per-period sums, lines for change and trend, points for individual readings and outliers, fixed axes for meaningful bounds, gradient gauges for position in a range, rings only for Move/Exercise/Stand, segmented bars with gaps for composition. ([HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts.md); [HIG Gauges](https://developer.apple.com/design/human-interface-guidelines/gauges.md); [HIG Activity rings](https://developer.apple.com/design/human-interface-guidelines/activity-rings.md))

### Inferences

Mapping (question → form → Apple example):

- **How much per day/week, and is today typical?** → Vertical bars with rounded tops, a dynamic axis from zero, an average rule, and the current or selected bar highlighted. (Health Steps, Screen Time, iOS 26 Battery)
- **How has a continuous value moved?** → A line with a gradient area, colored by direction when up or down has meaning, plus a reference rule (previous close). (Stocks, Weather temperature)
- **What's the spread within each period?** → Min-max range capsules (vertical) on a non-zero axis. (Health heart rate)
- **Where does today fall in a range?** → A horizontal gradient capsule with a dot. (Weather 10-day, UV, AQI)
- **What state was I in over time?** → A state timeline with lanes per state and capsules, plus stacked bars across nights. (Sleep stages, observed)
- **How close am I to a goal?** → A ring or capacity gauge (only Activity rings for Move/Exercise/Stand). Lock Screen gauges.
- **What makes up the total?** → One segmented horizontal bar with gaps and a legend (Storage), or stacked bars with the top 3 colored and the rest gray (Screen Time).
- **Two related readings per sample?** → Point marks with two shapes and colors. (Blood pressure)
- **Is this unusual for me?** → Points against a personal typical-range band, with outliers called out. (Vitals, observed)
- **Is it better or worse than before?** → A sentence plus two comparison bars (Health Highlights, observed), or a trend arrow (Trends, Screen Time).
- **Glance only?** → The same form with no axes, gridlines or labels, tapping through to the detail chart. (Widgets, trend platters, sparklines)
- **Direction or angle?** → A dial with an arrow. (Weather wind, pressure; observed)

### Gaps

- Open: the Highlights, Vitals, Sleep and wind/pressure forms rest on observation, not fetched sources.

## Divergences from Apple (rules in data.md that contradict or miss what Apple ships)

### Takeaway

data.md is a general dataviz rulebook with an Apple-flavored anatomy section bolted on. Its chart-choice and "elevated form" tables push forms Apple never ships (dumbbell, beeswarm, sankey, waffle, bump, treemap). It bans forms Apple does ship (rings, gauges), and it lacks Apple's real workhorses (range capsules, gradient range bars with a current dot, state timelines, a segmented capacity bar, direction-colored lines, two-shape points).

### Cited Findings

- **"Never: pies, donuts, gauges, 3D, or radar charts" and "Don't: a gauge or donut for a single percentage"** contradict Apple's gauge component, which recommends gradient fills ([HIG Gauges](https://developer.apple.com/design/human-interface-guidelines/gauges.md)), the accessory gauges in Lock Screen widgets (same source), and Activity rings ([HIG Activity rings](https://developer.apple.com/design/human-interface-guidelines/activity-rings.md)). Apple uses radial forms for goal progress and position in a bounded range. The pie ban does match the apps reviewed.
- **The chart-choice table is organized by abstract relationship, not by Apple's forms.** It has no range/min-max bar (Health heart rate), no gradient range capsule with a current-value dot (Weather 10-day, UV), no state timeline (Sleep stages, observed), and no capacity gauge. ([HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts.md); [MacRumors](https://www.macrumors.com/how-to/iphone-weather-app-bar/))
- **"Make it visual" (every view gets an elevated hero form; dumbbell, beeswarm, sankey and so on)** contradicts "prefer using common chart types" and "prefer consistency across multiple charts." Apple introduces a novel form only with teaching (Activity onboarding). ([HIG Charting data](https://developer.apple.com/tutorials/data/design/human-interface-guidelines/charting-data.json)) None of the forms in the "Try" column appear in the apps reviewed.
- **The part-of-whole guidance ("single bar split in 2–4 parts")** misses Storage, which has more segments, separator gaps between them, and a legend. ([HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts.md)) data.md has no rule for gaps between stacked segments.
- **Series colors: "Status colors mean status only" and an ordinal palette (`chart-1`… in order; "One series: `chart-1` only").** Apple colors Stocks lines and widgets green or red by direction ([HIG Widgets](https://developer.apple.com/tutorials/data/design/human-interface-guidelines/widgets.json); [WWDC22 110340](https://developer.apple.com/videos/play/wwdc2022/110340/)). It uses fixed semantic domain colors (Activity ring RGBs, Health category colors, the temperature scale) rather than a palette order ([HIG Activity rings](https://developer.apple.com/design/human-interface-guidelines/activity-rings.md); [MacRumors](https://www.macrumors.com/how-to/iphone-weather-app-bar/)), and gradient-encoded intensity (the temperature scale; [HIG Gauges](https://developer.apple.com/design/human-interface-guidelines/gauges.md)). data.md doesn't mention cultural reversal of red and green.
- **"Bars get value labels instead of an axis when there are 12 or fewer."** Apple's interactive charts keep a light trailing axis and gridlines and reveal values by scrubbing. Its static previews have no labels and no axis at all. ([HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts.md); [WWDC22 110340](https://developer.apple.com/videos/play/wwdc2022/110340/))
- **Axis bounds:** data.md says "bar charts start at zero; line charts may start elsewhere." It misses Apple's fixed-vs-dynamic rule (fixed 0-100% for battery, dynamic for steps), and that range or point charts like heart rate deliberately avoid zero. ([HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts.md))
- **No preview/interactive/expanded tier model.** data.md lacks the rule that previews drop gridlines, labels and interaction, and that the expanded chart keeps the same shape, colors and numbers. ([WWDC22 110342](https://developer.apple.com/videos/play/wwdc2022/110342/); [HIG Charting data](https://developer.apple.com/tutorials/data/design/human-interface-guidelines/charting-data.json))
- **The scrubbing spec misses two-finger range selection** (Stocks), which shows the change between two points. ([Apple Support, Check stocks](https://support.apple.com/guide/iphone/check-stocks-iph1ac0b1bc/ios))
- **Legends: "Label series at the end of the line instead of a legend."** Apple uses legends where direct labels can't work: Storage segments ([HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts.md)), Screen Time categories, and Sleep lane labels (observed).
- **Shape encoding is missing.** data.md offers labels, position or pattern. Apple pairs two series by point shape (circle vs diamond for blood pressure). ([HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts.md))
- **Muting by "top N colored, rest gray"** (Screen Time) isn't in data.md, which says to group the tail into "Other." ([Apple Community](https://discussions.apple.com/docs/DOC-250009382))
- **"Every chart has a source line."** Apple's personal-data charts (Health, Screen Time, Battery) carry none. This rule suits reports, not Apple-style product UI.
- **Title rules ("larger than feels safe," key phrase emphasis).** Apple uses a summary header (label, big value, date) for interactive charts and a plain sentence for takeaways (Weather precipitation, Highlights), not oversized emphasized titles. ([HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts.md); [WWDC22 110340](https://developer.apple.com/videos/play/wwdc2022/110340/))
- **Widgets and monochrome rendering are absent.** data.md has no glanceable-widget rules: no axes, a single core value, 11pt minimum text, and charts that survive vibrant or tinted grayscale. ([HIG Widgets](https://developer.apple.com/tutorials/data/design/human-interface-guidelines/widgets.json))
- **Accessibility label specifics are missing:** labeling groups of marks vs each mark by chart purpose, no subjective words, unambiguous dates and units, and hiding axis text from screen readers. ([HIG Charts](https://developer.apple.com/design/human-interface-guidelines/charts.md))

### Inferences

- Areas where data.md already matches Apple, so keep them:
  - Summary header with the unit smaller in secondary.
  - D/W/M/6M/Y control.
  - Whole-plot scrubbing with a vertical rule.
  - Dashed average rule.
  - Selected bar at full color, others dimmed.
  - Trailing value axis.
  - Rounded bar data ends.
  - Never color alone.
  - Takeaway text.
- Suggested rework (for the caller to decide, no skill files edited): replace the "Choosing a chart" and "Make it visual" tables with an Apple-form catalog keyed by question (see the mapping section). Lift the gauge and ring ban, scoped to goal progress and bounded-range position. Add direction and semantic-domain color as allowed exceptions to "status colors mean status only." Add the tier model, fixed vs dynamic axes, segment gaps, two-shape points, and widget/monochrome rules.

### Gaps

- Open: several Apple forms cited here (state timeline colors, Highlights comparison bars, Vitals band, the Screen Time average line) are observed, not sourced. Verify on an iOS 26 device before writing them into the skill as exact specs.
- Open: iOS 27 (likely shipped Sept 2026) changes were not researched.
