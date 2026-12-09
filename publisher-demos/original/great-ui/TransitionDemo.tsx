import { useState, type CSSProperties } from "react";
import "./transition.css";

export const pageTransitions = {
  "cascade-page-transition": ["cascade", 5],
  "color-wipe-page-transition": ["color-wipe", 2],
  "cross-blur-page-transition": ["cross-blur", 0],
  "curtain-page-transition": ["curtain", 2],
  "interlocking-page-transition": ["interlocking", 6],
  "pixel-page-transition": ["pixel", 48],
  "pixel-swipe-page-transition": ["pixel-swipe", 48],
  "sine-wave-page-transition": ["sine-wave", 1],
  "staggered-page-transition": ["staggered", 6],
  "sweep-page-transition": ["sweep", 1],
  "venetian-blinds-page-transition": ["blinds", 7],
} as const;

export function PageTransitionDemo({
  slug,
}: {
  slug: keyof typeof pageTransitions;
}) {
  const [route, setRoute] = useState("Overview");
  const [revision, setRevision] = useState(0);
  const [effect, count] = pageTransitions[slug];

  function open(next: string) {
    if (route === next) return;
    setRoute(next);
    setRevision((number) => number + 1);
  }

  return (
    <section
      className="route-demo"
      data-effect={effect}
      aria-label="Workspace route demo"
    >
      <header>
        <span className="route-demo-mark" aria-hidden="true" />
        <span>Northstar</span>
        <nav aria-label="Demo routes">
          {["Overview", "Activity"].map((page) => (
            <button
              key={page}
              aria-pressed={page === route}
              onClick={() => open(page)}
              type="button"
            >
              {page}
            </button>
          ))}
        </nav>
      </header>
      <div className="route-demo-content">
        <div key={revision} data-play={revision > 0}>
          <p>{route === "Overview" ? "Monthly summary" : "Latest event"}</p>
          <strong>
            {route === "Overview" ? "48 completed" : "Report published"}
          </strong>
          <p>
            {route === "Overview" ? "Up 12 this month" : "Today at 9:42 AM"}
          </p>
        </div>
        {revision > 0 && count > 0 && (
          <div
            className="route-demo-overlay"
            key={`effect-${revision}`}
            aria-hidden="true"
          >
            {Array.from({ length: count }, (_, index) => (
              <i key={index} style={{ "--tile": index } as CSSProperties} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

const themes = {
  "blur-fade-theme-transition": "blur",
  "circular-theme-provider": "circle",
  "split-theme-provider": "split",
  "swipe-theme-change": "swipe",
} as const;

export function ThemeTransitionDemo({ slug }: { slug: keyof typeof themes }) {
  const [dark, setDark] = useState(false);
  const [used, setUsed] = useState(false);

  return (
    <section
      className="theme-demo"
      data-effect={themes[slug]}
      data-dark={dark}
      aria-label="Workspace appearance demo"
    >
      <div className="theme-demo-panel" key={String(dark)} data-play={used}>
        <div>
          <strong>Appearance</strong>
          <p>{dark ? "Dark theme" : "Light theme"}</p>
        </div>
        <button
          type="button"
          aria-pressed={dark}
          onClick={() => {
            setUsed(true);
            setDark(!dark);
          }}
        >
          Toggle theme
        </button>
      </div>
    </section>
  );
}
