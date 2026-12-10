# Apple chart catalog

How Apple's own apps (iOS 26, watchOS 26) turn a question into a chart. Use it to pick a form before writing any chart code, then style it with [data.md](data.md). Rows marked *observed* come from shipping apps rather than Apple's documentation; check them against a device when exactness matters.

Apple reuses a small set of forms: bars, lines, points, ranges, rules, and segmented bars. It ships no pie charts in its own apps, no 3D, no dual axes, no chart borders or backgrounds, no legend on a single series, and no value label on every bar of an interactive chart (values come from scrubbing). Radial forms are rings (progress toward a goal) and gauges (position in a bounded range).

## Question to form

| Question | Form | Apple example |
|---|---|---|
| How much per day or week, and is today typical? | Vertical bars with rounded tops, a dynamic axis from zero, an average rule, the current or selected bar highlighted | Health Steps, Screen Time, Battery |
| How has a continuous value moved? | A line with a soft gradient area, colored by direction when up or down means something, plus a reference rule | Stocks, Weather temperature |
| What's the spread within each period? | Vertical min-max range capsules on a non-zero axis | Health heart rate |
| Where does today fall in a range? | A horizontal gradient capsule with a current-value dot | Weather 10-day, UV index, air quality |
| What state was I in over time? | A state timeline: one lane per state, capsules, thin connectors (*observed*) | Sleep stages |
| How close am I to a goal? | A ring or capacity gauge; rings only for Move, Exercise, Stand | Activity, Lock Screen gauges |
| What makes up the total? | One segmented horizontal bar with gaps and a legend, or stacked bars with the top 3 colored and the rest gray | Storage, Screen Time |
| Two related readings per sample? | Points with two shapes and two colors | Health blood pressure |
| Is this unusual for me? | Points against a personal typical-range band, outliers called out (*observed*) | Vitals |
| Better or worse than before? | A sentence plus two comparison bars, or a trend arrow (*observed*) | Health Highlights, Trends |
| A glance only? | The same form with no axes, gridlines, or labels, linking to the detail | Widgets, trend cards, sparklines |
| Direction or angle? | A dial with an arrow (*observed*) | Weather wind, pressure |

If none of these fits, the answer is usually a sortable table, not a new chart type ([data.md](data.md#choosing-a-chart)).

## App by app

### Health

- Two tiers: small static previews on Trends and Highlights cards (no gridlines, labels, or interaction), and full interactive charts with a summary header, a D/W/M/6M/Y range control, axes, and scrubbing.
- Marks follow the data: bars for daily sums (Steps), min-max range bars for heart rate, two-shape points for blood pressure.
- Axes are dynamic for unbounded metrics and not zero-based where zero would flatten the story (heart rate).
- Each health category keeps one color everywhere it appears.

### Fitness and Activity

- Activity rings are a protected, single-purpose form: three concentric rings (Move red, Exercise green, Stand cyan) that fill clockwise toward a goal and lap themselves past 100%, always on black. Never reuse their look for unrelated data.
- Trend charts color recent data more strongly than older data.
- Numbers use a rounded face (*observed*): `ui-rounded` on the web.

### Sleep

- A per-night stages chart (Awake, REM, Core, Deep) as a state timeline, plus nightly bars across D/W/M/6M.
- The watchOS 26 Sleep Score (0 to 100) is built from duration (50 points), bedtime (30), and interruptions (20), shown as a number with its breakdown, not a chart of stages.

### Stocks

- Apple's canonical line chart: one line for the chosen range, green when up and red when down (flipped where red means up).
- A dashed previous-close rule in the day view; a soft gradient area under the line.
- Scrubbing shows one value; a two-finger hold measures the change between two points, shaded and colored by its own direction.
- Watchlist rows carry small direction-colored sparklines with no axes.

### Weather

- Every chart opens with a plain-language sentence ("Rain expected around 4 PM").
- The 10-day list draws temperature-gradient range capsules, all scaled to the shared 10-day span so rows compare, with a white dot for the current temperature.
- Each condition (UV, wind, pressure, humidity) is a card with a symbol, a small header, a big value, and a sentence, and opens into a detail chart.

### Screen Time

- A Daily Average header over stacked bars where only the top three categories get color and everything else is gray.
- Week and Day views, with swiping back through history; a week-over-week change arrow.

### Battery and Storage

- Battery uses a fixed 0 to 100% axis because the bounds mean something. iOS 26 shows weekly average usage and flags above-normal days in orange.
- Storage is one horizontal bar of colored segments with thin gaps between them and a legend below.

### Widgets and Lock Screen

- Widget charts are previews: one core number with a sparkline, rings, or a gauge; no axes or gridlines; text at least 11px; 16px margins; a "last updated" line when data lags.
- Lock Screen gauges (circular or linear) render in monochrome, tinted, or clear modes, so their meaning has to survive without color.

## Gauges

- A gauge shows one value within a bounded range, on a circular or linear path.
- **Standard style:** an indicator marks the value on the track. **Capacity style:** the track fills up to the value.
- Always label the current value and both ends of the range. A gradient track is fine when the range has meaning (cold to hot, low to high UV).
- Use a gauge only when the bounds are real (0 to 100%, a quota). An unbounded number gets a KPI tile ([data.md](data.md#kpi-tiles)).

## Pies and donuts

Apple's own apps don't use them, but Swift Charts ships them (`SectorMark`) with these rules:

- Casual reading of part-to-whole where precision isn't critical; 5 to 7 slices at most, the rest combined into "Other"; positive values only.
- Slices separated by a small angular gap with slightly rounded corners. A donut's inner radius is about 62% of the outer.
- Switch to a horizontal bar when people need to compare slices precisely or there are many categories.
