import {
  Component,
  lazy,
  Suspense,
  useState,
  type ComponentType,
  type ReactNode,
} from "react";
import { DemoPortalContext } from "../../publisher-demos/framework-shims";
import type { CatalogItem } from "../catalog";

const modules = import.meta.glob<{ default: ComponentType }>(
  "../../publisher-demos/{vendor,original}/*/entries/*.tsx",
);

const demos = new Map<string, ComponentType>(
  Object.entries(modules).map(([path, load]) => {
    const [, source, slug] = path.match(/\/([^/]+)\/entries\/([^/]+)\.tsx$/)!;
    return [`${source}:${slug}`, lazy(load)] as const;
  }),
);

export function hasDirectDemo(item: CatalogItem) {
  return demos.has(item.name);
}

class DemoBoundary extends Component<{
  children: ReactNode;
  fallback: ReactNode;
}> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export function DirectPublisherDemo({ item }: { item: CatalogItem }) {
  const [host, setHost] = useState<HTMLDivElement | null>(null);
  const Demo = demos.get(item.name);
  const publisher = item.publisher;
  if (!Demo || !publisher) return null;

  return (
    <div
      ref={setHost}
      className={`publisher-demo${publisher.source === "shadcn-ui" ? " style-rhea" : ""}`}
      data-demo-source={publisher.source}
      data-demo-kind={publisher.kind}
      aria-label={`${item.title} live demo`}
      onClickCapture={(event) => {
        // Example links should not navigate the collection.
        if (
          event.target instanceof Element &&
          event.target.closest("a[href]")
        ) {
          event.preventDefault();
        }
      }}
    >
      <DemoPortalContext.Provider value={host}>
        <DemoBoundary
          fallback={
            <p role="status">
              Preview unavailable here. You can open the publisher demo.
            </p>
          }
        >
          <Suspense fallback={<p role="status">Loading preview…</p>}>
            {host && <Demo />}
          </Suspense>
        </DemoBoundary>
      </DemoPortalContext.Provider>
    </div>
  );
}
