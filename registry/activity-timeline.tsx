export interface TimelineEvent {
  id: string;
  title: string;
  time: string;
  dateTime?: string;
  detail?: string;
}

export function ActivityTimeline({
  label,
  events,
}: {
  label: string;
  events: readonly TimelineEvent[];
}) {
  return events.length ? (
    <ol aria-label={label} className="grid w-full min-w-0 gap-0 text-label">
      {events.map((event) => (
        <li
          key={event.id}
          className="relative ms-1 border-s border-separator pb-4 ps-4 last:border-transparent last:pb-0"
        >
          <span
            aria-hidden="true"
            className="absolute start-0 top-1.5 size-2.5 -translate-x-1/2 rounded-full border border-surface bg-info rtl:translate-x-1/2"
          />
          <div className="flex flex-wrap items-baseline justify-between gap-x-2">
            <p className="text-sm/5 font-medium wrap-anywhere">{event.title}</p>
            <time
              dateTime={event.dateTime}
              className="text-xs/4 text-secondary-label"
            >
              {event.time}
            </time>
          </div>
          {event.detail && (
            <p className="mt-1 text-sm/5 wrap-anywhere text-secondary-label">
              {event.detail}
            </p>
          )}
        </li>
      ))}
    </ol>
  ) : (
    <p className="text-sm/5 text-secondary-label">No activity yet.</p>
  );
}
