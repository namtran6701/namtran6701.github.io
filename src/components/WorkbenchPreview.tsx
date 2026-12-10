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
  transitions: lazy(async () => {
    const { transitionPreviews } = await import("./TransitionPreviews");
    return {
      default: ({ name }: { name: string }) => transitionPreviews[name],
    };
  }),
  core: lazy(async () => {
    const { corePreviews } = await import("./CorePreviews");
    return { default: ({ name }: { name: string }) => corePreviews[name] };
  }),
  effects: lazy(async () => {
    const { effectPreviews } = await import("./EffectPreviews");
    return {
      default: ({ name }: { name: string }) => effectPreviews[name],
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
