import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  ArrowRight,
  Download,
  Trash2,
  ArrowUpRight,
  Check,
  CircleCheck,
  CircleX,
  Code2,
  BookOpen,
  Grid2X2,
  Layers,
  Moon,
  Sun,
  Plus,
  Search,
  Terminal,
  X,
} from "lucide-react";
import { ScrollProgressPreview } from "./components/ScrollProgressPreview";
import { HookSidebarPreview } from "./components/HookSidebarPreview";
import { ExpandableTabsPreview } from "./components/ExpandableTabsPreview";
import { collectionPreviews } from "./components/CollectionPreviews";
import { WorkbenchPreview } from "./components/WorkbenchPreview";
import {
  NumberTickerPreview,
  PreviewRailPreview,
  SpringAccordionPreview,
} from "./components/MotionPreviews";
import { CopyButton } from "./components/CopyButton";
import { CatalogBrowser } from "./components/CatalogBrowser";
import { PublisherPreview } from "./components/PublisherPreview";
import {
  sourceLabel,
  useCatalogItems,
  useCatalogLocation,
  type CatalogItem,
} from "./catalog";
import designPrinciples from "./design-principles.txt?raw";
import { guidelines } from "./guidelines";
import { Button as MotionButton } from "../registry/motion-button";
import { NamButton } from "../registry/nam-button";
import { FeedbackWidget } from "../registry/feedback-widget";
import { EmptyState } from "../registry/empty-state";

const sources = import.meta.glob<string>("../registry/*.tsx", {
  query: "?raw",
  import: "default",
});

const repo = "https://github.com/namtran6701/namtran6701.github.io";
const profile = "https://github.com/namtran6701";

function command(item: CatalogItem) {
  return `npx shadcn@latest add ${new URL(`r/${item.name}.json`, new URL(".", window.location.href)).href}`;
}

function sourcesFor(item: CatalogItem) {
  return item.files
    .map((file) => ({ path: file.path, load: sources[`../${file.path}`] }))
    .filter((file) => typeof file.load === "function");
}

function SourcePanel({
  path,
  load,
}: {
  path: string;
  load: () => Promise<string>;
}) {
  const [code, setCode] = useState<string | null>();

  useEffect(() => {
    let current = true;
    load().then(
      (source) => {
        if (current) setCode(source);
      },
      () => {
        if (current) setCode(null);
      },
    );
    return () => {
      current = false;
    };
  }, [load]);

  if (code == null) {
    return (
      <p role="status" className="dialog-description">
        {code === null
          ? `Could not load ${path}. Reopen Code to try again.`
          : "Loading source…"}
      </p>
    );
  }

  return (
    <div className="source-panel">
      <CopyButton label="Copy source code" text={code} />
      <pre tabIndex={0} aria-label={path}>
        <code>{code}</code>
      </pre>
    </div>
  );
}

function Modal({
  labelledBy,
  className,
  onClose,
  children,
}: {
  labelledBy: string;
  className: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      dialog?.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className={className}
      aria-labelledby={labelledBy}
      tabIndex={0}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const box = event.currentTarget.getBoundingClientRect();
        const outside =
          event.clientX < box.left ||
          event.clientX > box.right ||
          event.clientY < box.top ||
          event.clientY > box.bottom;
        if (event.detail > 0 && outside) onClose();
      }}
    >
      {children}
    </dialog>
  );
}

export default function App() {
  const { location, change, closeDesign, designHref } = useCatalogLocation();
  const catalog = useCatalogItems();
  const selected = catalog.items.find((item) => item.name === location.design);
  const [tab, setTab] = useState("Preview");
  useEffect(() => setTab("Preview"), [location.design]);
  const [guide, setGuide] = useState(false);
  const [notice, setNotice] = useState("");
  const [dark, setDark] = useState(
    () =>
      document.documentElement.dataset.theme === "dark" ||
      (!document.documentElement.dataset.theme &&
        window.matchMedia("(prefers-color-scheme: dark)").matches),
  );
  function toggleTheme() {
    const theme = dark ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {}
    setDark(!dark);
  }
  const previews: Record<string, ReactNode> = useMemo(
    () => ({
      ...collectionPreviews,
      "hook-sidebar": <HookSidebarPreview />,
      "scroll-progress": <ScrollProgressPreview />,
      "expandable-tabs": <ExpandableTabsPreview />,
      "preview-rail": <PreviewRailPreview />,
      "spring-accordion": <SpringAccordionPreview />,
      "number-ticker": <NumberTickerPreview />,
      "nam-button": (
        <div className="button-examples">
          <NamButton onClick={() => setNotice("Primary button clicked")}>
            Make it happen <ArrowUpRight size={16} aria-hidden="true" />
          </NamButton>
          <div>
            <NamButton
              variant="secondary"
              onClick={() => setNotice("Secondary button clicked")}
            >
              Secondary
            </NamButton>
            <NamButton
              variant="outline"
              onClick={() => setNotice("Outline button clicked")}
            >
              Outline
            </NamButton>
          </div>
        </div>
      ),
      "motion-button": (
        <div className="motion-button-examples">
          <div>
            <MotionButton>
              Continue <ArrowRight size={16} aria-hidden="true" />
            </MotionButton>
            <MotionButton variant="secondary">
              <Download size={16} aria-hidden="true" /> Download
            </MotionButton>
            <MotionButton variant="outline">Outline</MotionButton>
            <MotionButton variant="ghost">Ghost</MotionButton>
          </div>
          <div>
            <MotionButton size="sm">Small</MotionButton>
            <MotionButton>Medium</MotionButton>
            <MotionButton size="lg">Large</MotionButton>
            <MotionButton
              variant="secondary"
              size="icon"
              aria-label="Delete example"
            >
              <Trash2 size={16} aria-hidden="true" />
            </MotionButton>
          </div>
          <div>
            <MotionButton ripple>Ripple</MotionButton>
            <MotionButton variant="outline" pressScale={0.85}>
              Tap me
            </MotionButton>
          </div>
        </div>
      ),
      "feedback-widget": (
        <div className="feedback-example">
          <p>Have an idea? Try the feedback button.</p>
          <span>Interactive demo · nothing is sent</span>
          <FeedbackWidget
            onSubmit={() =>
              new Promise<void>((resolve) => window.setTimeout(resolve, 900))
            }
          />
        </div>
      ),
      "empty-state": (
        <EmptyState
          onAction={() =>
            setNotice("Create clicked — connect this to your own project flow.")
          }
        />
      ),
    }),
    [],
  );
  function previewFor(item: CatalogItem, eager = false) {
    if (item.meta?.previewGroup) {
      return (
        <WorkbenchPreview
          group={item.meta.previewGroup}
          name={item.name}
          eager={eager}
        />
      );
    }
    return previews[item.name] ?? <p>Add a preview in src/App.tsx.</p>;
  }
  const selectedGuide = selected ? guidelines[selected.name] : undefined;
  function open(item: CatalogItem) {
    setTab("Preview");
    change({ design: item.name });
  }
  return (
    <div className="app-shell">
      <a className="skip-link" href="#collection">
        Skip to collection
      </a>
      <aside className="sidebar">
        <a
          className="brand"
          href="./"
          aria-label="Favorite Design Components home"
        >
          <img
            className="brand-mark"
            src={`${import.meta.env.BASE_URL}new_logo.svg`}
            width="42"
            height="42"
            alt=""
          />
          <span>
            Favorite<span className="brand-subtitle">Design Components</span>
          </span>
        </a>
        <nav className="site-nav" aria-label="Site">
          <a href="#collection">Collection</a>
          <a href="#design-principles">Design principles</a>
          <button
            type="button"
            className="catalog-add"
            onClick={() => setGuide(true)}
          >
            <Plus size={16} aria-hidden="true" /> Add design
          </button>
        </nav>
        <div className="sidebar-actions">
          <button
            className="theme-toggle"
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            title={dark ? "Light mode" : "Dark mode"}
            onClick={toggleTheme}
          >
            {dark ? (
              <Sun size={18} aria-hidden="true" />
            ) : (
              <Moon size={18} aria-hidden="true" />
            )}
          </button>
          <a
            className="repo-link"
            href={profile}
            target="_blank"
            rel="noreferrer"
          >
            <Code2 size={17} aria-hidden="true" /> GitHub{" "}
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </aside>
      <main>
        <div className="main-content">
          <section
            id="collection"
            className="collection"
            aria-labelledby="collection-title"
          >
            <header className="catalog-heading">
              <div>
                <h1 id="collection-title">Component library</h1>
                <p>
                  Browse and preview components, dashboard layouts, and motion
                  from the Nam registry and six public catalogs.
                </p>
              </div>
            </header>
            <CatalogBrowser
              catalog={catalog}
              location={location}
              change={change}
              designHref={designHref}
              onOpen={open}
              previewFor={previewFor}
            />
          </section>
          <section
            id="design-principles"
            className="principles-section"
            aria-labelledby="principles-title"
          >
            <div className="principles-heading">
              <h2 id="principles-title">Design principles</h2>
            </div>
            <article
              className="principles-text"
              aria-label="Agent design instructions"
              tabIndex={0}
            >
              <CopyButton
                className="principles-copy"
                label="Copy design principles"
                text={designPrinciples}
              />
              {designPrinciples
                .trim()
                .split("\n\n")
                .map((section) => {
                  const [title, ...body] = section.split("\n");
                  if (title.startsWith("# ")) {
                    return (
                      <div className="principle-group" key={title}>
                        <h3>{title.slice(2)}</h3>
                        <p>{body.join("\n")}</p>
                      </div>
                    );
                  }
                  const text = body.filter((line) => !/^Do(n't)?: /.test(line));
                  const examples = body.filter((line) =>
                    /^Do(n't)?: /.test(line),
                  );
                  return (
                    <div className="principle" key={title}>
                      <h4>{title}</h4>
                      <p>{text.join("\n")}</p>
                      {examples.length > 0 && (
                        <ul className="principle-examples">
                          {examples.map((line) => {
                            const avoid = line.startsWith("Don't");
                            const Icon = avoid ? CircleX : CircleCheck;
                            return (
                              <li key={line} className={avoid ? "avoid" : "do"}>
                                <Icon size={17} aria-hidden="true" />
                                <span>
                                  <strong>{avoid ? "Don't" : "Do"}</strong>
                                  {line.replace(/^Do(n't)?:/, "")}
                                </span>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </div>
                  );
                })}
            </article>
          </section>
        </div>
      </main>
      {notice && (
        <div className="toast" role="status">
          {notice}
          <button
            aria-label="Dismiss notification"
            onClick={() => setNotice("")}
          >
            <X size={17} />
          </button>
        </div>
      )}
      {selected && (
        <Modal
          key={selected.name}
          labelledBy="design-title"
          className={`detail-dialog${selected.publisher ? " publisher-dialog" : ""}`}
          onClose={closeDesign}
        >
          <div className="dialog-heading">
            <div>
              <span className="eyebrow">
                {selected.publisher ? sourceLabel(selected) : "Nam registry"}
              </span>
              <h2 id="design-title">{selected.title}</h2>
            </div>
            <button
              className="icon-button"
              aria-label="Close design"
              onClick={closeDesign}
            >
              <X size={20} />
            </button>
          </div>
          {selected.publisher ? (
            <PublisherPreview item={selected} />
          ) : (
            <>
              <p className="dialog-description">{selected.description}</p>
              <div className="view-tabs">
                {(
                  [
                    ["Preview", Grid2X2],
                    ["Guidelines", BookOpen],
                    ["Code", Code2],
                  ] as const
                )
                  .filter(([label]) => label !== "Guidelines" || selectedGuide)
                  .map(([label, Icon]) => (
                    <button
                      aria-pressed={tab === label}
                      key={label}
                      onClick={() => setTab(label)}
                    >
                      <Icon size={16} aria-hidden="true" />
                      {label}
                    </button>
                  ))}
              </div>
              {tab === "Guidelines" && selectedGuide ? (
                <div className="guidelines">
                  {(
                    [
                      ["When to use", "use", CircleCheck, "do"],
                      ["When not to use", "avoid", CircleX, "avoid"],
                      ["States", "states", Layers, ""],
                      ["Accessibility", "a11y", Check, ""],
                    ] as const
                  )
                    .filter(([, key]) => selectedGuide[key]?.length)
                    .map(([heading, key, Icon, tone]) => (
                      <section key={key} className={`guideline-block ${tone}`}>
                        <h3>
                          <Icon size={17} aria-hidden="true" />
                          {heading}
                        </h3>
                        {key === "states" ? (
                          <div className="state-chips">
                            {selectedGuide.states.map((state) => (
                              <span key={state}>{state}</span>
                            ))}
                          </div>
                        ) : (
                          <ul>
                            {selectedGuide[key]?.map((line) => (
                              <li key={line}>{line}</li>
                            ))}
                          </ul>
                        )}
                      </section>
                    ))}
                </div>
              ) : tab === "Preview" ? (
                <div
                  className={`detail-preview ${selected.name}`}
                  data-motion={
                    selected.categories?.includes("motion") || undefined
                  }
                >
                  {previewFor(selected, true)}
                </div>
              ) : (
                sourcesFor(selected).map((file) => (
                  <SourcePanel key={file.path} {...file} />
                ))
              )}
              {tab === "Code" && !sourcesFor(selected).length && (
                <p className="dialog-description">
                  No source found for this design. Registry files must live
                  directly in <code>registry/</code> to appear here.
                </p>
              )}
              {selected.meta?.referenceUrl && (
                <a
                  href={selected.meta.referenceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-lg text-sm/5 text-secondary-label underline underline-offset-4 hover:text-label"
                >
                  View on {selected.meta.referenceName ?? "beUI"}{" "}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
              <div className="install">
                <h3>
                  <Terminal size={17} aria-hidden="true" /> Take it to your app
                </h3>
                <p>
                  Run in a React + Tailwind project with shadcn initialized.
                </p>
                <div className="command">
                  <code>{command(selected)}</code>
                  <CopyButton
                    key={selected.name}
                    label="Copy install command"
                    text={command(selected)}
                  />
                </div>
                <small>
                  {["localhost", "127.0.0.1"].includes(window.location.hostname)
                    ? "Local preview commands work on this computer. Deploy the gallery for a shareable URL."
                    : "Copies the source into your app. Customize it freely; updates are not automatic."}
                </small>
              </div>
            </>
          )}
        </Modal>
      )}
      {guide && (
        <Modal
          labelledBy="guide-title"
          className="guide-dialog"
          onClose={() => setGuide(false)}
        >
          <div className="dialog-heading">
            <h2 id="guide-title">Add to your collection</h2>
            <button
              className="icon-button"
              aria-label="Close guide"
              onClick={() => setGuide(false)}
            >
              <X size={20} />
            </button>
          </div>
          <p>Start with a React component you want to use again.</p>
          <ol>
            <li>
              <strong>Save the component</strong>
              <p>
                Add your <code>.tsx</code> file inside <code>registry/</code>.
              </p>
            </li>
            <li>
              <strong>Register the design</strong>
              <p>
                Add its name, description, and files to{" "}
                <code>registry.json</code>. Declare any package dependencies
                there too.
              </p>
            </li>
            <li>
              <strong>Add a live preview</strong>
              <p>
                Import the component in <code>src/App.tsx</code> and add an
                example to the <code>previews</code> map.
              </p>
            </li>
            <li>
              <strong>Build and push</strong>
              <p>
                Run <code>npm run build</code>, then commit and push. With
                GitHub Pages enabled, your gallery deploys automatically.
              </p>
            </li>
          </ol>
          <a
            className="primary-action"
            href={`${repo}/blob/main/README.md`}
            target="_blank"
            rel="noreferrer"
          >
            Open the full guide <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </Modal>
      )}
    </div>
  );
}
