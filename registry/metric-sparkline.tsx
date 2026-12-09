export interface SparklinePoint {
  label: string;
  value: number;
}

export function MetricSparkline({
  label,
  points,
  format = String,
}: {
  label: string;
  points: readonly SparklinePoint[];
  format?: (value: number) => string;
}) {
  const data = points.filter((point) => Number.isFinite(point.value));
  if (!data.length)
    return <p className="text-sm/5 text-secondary-label">No trend data.</p>;
  let min = data[0].value;
  let max = min;
  for (const point of data) {
    min = Math.min(min, point.value);
    max = Math.max(max, point.value);
  }
  const coordinates = data.map((point, index) => ({
    x: data.length === 1 ? 0.5 : 0.025 + (index / (data.length - 1)) * 0.95,
    y: max === min ? 0.5 : 0.12 + ((max - point.value) / (max - min)) * 0.76,
  }));
  const latest = data[data.length - 1];
  const last = coordinates[coordinates.length - 1];
  return (
    <figure className="grid w-full min-w-0 gap-2 text-label">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-2 text-sm/5">
        <span>{label}</span>
        <strong className="tabular-nums">{format(latest.value)}</strong>
      </figcaption>
      <div
        aria-hidden="true"
        className="relative aspect-[4/1] w-full rounded-xl bg-canvas"
      >
        {coordinates.slice(1).map((end, index) => {
          const start = coordinates[index];
          const x = end.x - start.x;
          const y = (end.y - start.y) / 4;
          return (
            <span
              key={index}
              className="absolute h-0.5 origin-left rounded bg-chart-1"
              style={{
                left: start.x * 100 + "%",
                top: start.y * 100 + "%",
                width: Math.hypot(x, y) * 100 + "%",
                transform: "rotate(" + Math.atan2(y, x) + "rad)",
              }}
            />
          );
        })}
        <span
          className="absolute size-2 -translate-1/2 rounded-full bg-chart-1"
          style={{ left: last.x * 100 + "%", top: last.y * 100 + "%" }}
        />
      </div>
      <p className="sr-only">
        {data
          .map((point) => point.label + ": " + format(point.value))
          .join("; ")}
      </p>
    </figure>
  );
}
