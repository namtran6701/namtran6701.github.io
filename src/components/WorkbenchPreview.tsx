import { lazy, Suspense, useEffect, useRef, useState } from "react";

const previews = {
  forms: lazy(async () => {
    const { appFormPreviews } = await import("./AppFormPreviews");
    return { default: ({ name }: { name: string }) => appFormPreviews[name] };
  }),
  dashboard: lazy(async () => {
    const { dashboardPreviews } = await import("./DashboardPreviews");
    return { default: ({ name }: { name: string }) => dashboardPreviews[name] };
  }),
  actions: lazy(async () => {
    const { appActionPreviews } = await import("./AppActionPreviews");
    return { default: ({ name }: { name: string }) => appActionPreviews[name] };
  }),
  "great-ui": lazy(async () => {
    const { greatUiPreviews } = await import("./GreatUiPreviews");
    return { default: ({ name }: { name: string }) => greatUiPreviews[name] };
  }),
  shadcn: lazy(async () => {
    const { shadcnPreviews } = await import("./ShadcnPreviews");
    return { default: ({ name }: { name: string }) => shadcnPreviews[name] };
  }),
  "libraries-dev": lazy(async () => {
    const { librariesDevPreviews } = await import("./LibrariesDevPreviews");
    return {
      default: ({ name }: { name: string }) => librariesDevPreviews[name],
    };
  }),
};

export type WorkbenchGroup = keyof typeof previews;

export function WorkbenchPreview({
  group,
  name,
  eager = false,
}: {
  group: WorkbenchGroup;
  name: string;
  eager?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(eager);
  const Preview = previews[group];

  useEffect(() => {
    const node = ref.current;
    if (!node || visible) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "280px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <div ref={ref} className="flex min-h-11 w-full min-w-0 justify-center">
      {visible && (
        <Suspense
          fallback={
            <p
              role="status"
              className="self-center text-sm/5 text-secondary-label"
            >
              Loading preview…
            </p>
          }
        >
          <Preview name={name} />
        </Suspense>
      )}
    </div>
  );
}
