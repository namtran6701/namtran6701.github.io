export interface ShortcutRow {
  id: string;
  label: string;
  keys: readonly string[];
}

export function KeyboardShortcuts({
  label,
  shortcuts,
}: {
  label: string;
  shortcuts: readonly ShortcutRow[];
}) {
  return (
    <section
      aria-label={label}
      className="grid w-full min-w-0 gap-2 text-label"
    >
      <p className="text-sm/5 font-semibold">{label}</p>
      <dl className="divide-y divide-separator">
        {shortcuts.map((shortcut) => (
          <div
            key={shortcut.id}
            className="flex min-w-0 flex-wrap items-center justify-between gap-2 py-2"
          >
            <dt className="min-w-0 flex-1 text-sm/5 wrap-anywhere">
              {shortcut.label}
            </dt>
            <dd className="flex flex-wrap gap-1">
              {shortcut.keys.map((key, index) => (
                <kbd
                  key={index}
                  className="min-w-6 rounded-md border border-separator bg-canvas px-1.5 py-1 text-center font-sans text-xs/4 text-label"
                >
                  {key}
                </kbd>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
