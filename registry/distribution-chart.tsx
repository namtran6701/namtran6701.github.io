export interface DistributionPart {
  id: string;
  label: string;
  value: number;
}

const colors = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
  "var(--chart-6)",
];

export function DistributionChart({
  label,
  parts,
  format = String,
}: {
  label: string;
  parts: readonly DistributionPart[];
  format?: (value: number) => string;
}) {
  const data = parts.filter(
    (part) => Number.isFinite(part.value) && part.value >= 0,
  );
  const total = data.reduce((sum, part) => sum + part.value, 0);
  let cursor = 0;
  const stops = data.map((part, index) => {
    const start = cursor;
    cursor += total ? (part.value / total) * 100 : 0;
    return colors[index % colors.length] + " " + start + "% " + cursor + "%";
  });

  return (
    <figure className="grid w-full min-w-0 gap-3 text-label">
      <figcaption className="text-sm/5 font-semibold">{label}</figcaption>
      <div className="flex flex-wrap items-center gap-4">
        <div
          aria-hidden="true"
          className="grid size-24 shrink-0 place-items-center rounded-full bg-fill"
          style={{
            backgroundImage:
              total > 0 && stops.length > 1
                ? "conic-gradient(" + stops.join(", ") + ")"
                : undefined,
            backgroundColor:
              total > 0 && stops.length === 1 ? colors[0] : undefined,
          }}
        >
          <div className="grid size-16 place-items-center rounded-full bg-surface p-1 text-sm/5 font-semibold wrap-anywhere tabular-nums">
            {format(total)}
          </div>
        </div>
        <ul className="grid min-w-0 flex-1 gap-2">
          {data.map((part, index) => (
            <li
              key={part.id}
              className="flex min-w-0 items-center gap-2 text-sm/5"
            >
              <span
                aria-hidden="true"
                className="size-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: colors[index % colors.length] }}
              />
              <span className="min-w-0 flex-1 wrap-anywhere">{part.label}</span>
              <span className="text-secondary-label tabular-nums">
                {format(part.value)}
              </span>
            </li>
          ))}
        </ul>
      </div>
      {data.length > 0 && <p className="sr-only">Total: {format(total)}</p>}
      {!data.length && (
        <p className="text-sm/5 text-secondary-label">No chart data.</p>
      )}
    </figure>
  );
}
