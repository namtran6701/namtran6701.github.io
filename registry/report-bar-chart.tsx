export interface ReportBar {
  id: string;
  label: string;
  value: number;
}

export function ReportBarChart({
  label,
  rows,
  format = String,
}: {
  label: string;
  rows: readonly ReportBar[];
  format?: (value: number) => string;
}) {
  const data = rows.filter(
    (row) => Number.isFinite(row.value) && row.value >= 0,
  );
  const max = data.reduce((largest, row) => Math.max(largest, row.value), 0);
  return (
    <figure className="grid w-full min-w-0 gap-3 text-label">
      <figcaption className="text-sm/5 font-semibold">{label}</figcaption>
      {data.length ? (
        <ul className="grid gap-3">
          {data.map((row) => (
            <li key={row.id} className="grid gap-1">
              <div className="flex min-w-0 flex-wrap justify-between gap-x-2 text-sm/5">
                <span className="min-w-0 wrap-anywhere">{row.label}</span>
                <span className="text-secondary-label tabular-nums">
                  {format(row.value)}
                </span>
              </div>
              <div
                aria-hidden="true"
                className="h-2 overflow-hidden rounded-full bg-fill"
              >
                <div
                  className="h-full rounded-full bg-chart-1 transition-transform duration-200 ease-out motion-reduce:transition-none ltr:origin-left rtl:origin-right"
                  style={{
                    transform: "scaleX(" + (max ? row.value / max : 0) + ")",
                  }}
                />
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm/5 text-secondary-label">No chart data.</p>
      )}
    </figure>
  );
}
