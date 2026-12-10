import {
  isValidElement,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Download, FileText, Folder, LoaderCircle } from "lucide-react";
import {
  defaultRehypePlugins,
  Streamdown,
  type Components,
  type StreamdownProps,
} from "streamdown";
import { CopyButton } from "./CopyButton";

const skill = "nam-design-principle";
const order = [
  "SKILL.md",
  "foundations.md",
  "patterns.md",
  "components.md",
  "data.md",
];
const raw = import.meta.glob<string>("../../skills/nam-design-principle/*", {
  query: "?raw",
  import: "default",
  eager: true,
});
const files = Object.entries(raw)
  .map(([path, text]) => ({ name: path.split("/").pop()!, text }))
  .sort((a, b) => {
    const rank = (name: string) =>
      order.includes(name) ? order.indexOf(name) : order.length;
    return rank(a.name) - rank(b.name) || a.name.localeCompare(b.name);
  });

// Streamdown blocks relative links unless it knows the page origin.
type Pluggable = NonNullable<StreamdownProps["rehypePlugins"]>[number];
const [harden, hardenOptions] = defaultRehypePlugins.harden as [
  unknown,
  object,
];
const rehypePlugins: Pluggable[] = Object.values({
  ...defaultRehypePlugins,
  harden: [
    harden,
    { ...hardenOptions, defaultOrigin: window.location.origin },
  ] as Pluggable,
});

const installCommand = `mkdir -p ~/.claude/skills && curl -fsSL https://codeload.github.com/namtran6701/namtran6701.github.io/tar.gz/main | tar -xz -C ~/.claude/skills --strip-components=2 namtran6701.github.io-main/skills/${skill}`;

function split(text: string) {
  const match = text.match(/^---\n([\s\S]*?)\n---\n/);
  return match
    ? { frontmatter: match[1], body: text.slice(match[0].length) }
    : { frontmatter: "", body: text };
}

function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return `${node}`;
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement<{ children?: ReactNode }>(node))
    return textOf(node.props.children);
  return "";
}

// GitHub-style heading anchors, so links like foundations.md#typography work.
function slug(node: ReactNode) {
  return textOf(node)
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

async function downloadZip() {
  const { zipSync, strToU8 } = await import("fflate");
  const zip = zipSync(
    Object.fromEntries(
      files.map((file) => [`${skill}/${file.name}`, strToU8(file.text)]),
    ),
  );
  const url = URL.createObjectURL(
    new Blob([zip as BlobPart], { type: "application/zip" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = `${skill}.zip`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function SkillBrowser() {
  const [current, setCurrent] = useState(files[0].name);
  const [anchor, setAnchor] = useState("");
  const [zip, setZip] = useState<"idle" | "busy" | "error">("idle");
  const viewer = useRef<HTMLElement>(null);
  const fromLink = useRef(false);
  const file = files.find((item) => item.name === current) ?? files[0];
  const { frontmatter, body } = split(file.text);

  useEffect(() => {
    const box = viewer.current;
    if (!box) return;
    const target = anchor && box.querySelector(`#${CSS.escape(anchor)}`);
    box.scrollTop = target instanceof HTMLElement ? target.offsetTop - 24 : 0;
    // Move keyboard focus with a followed link so people keep their place.
    if (fromLink.current) {
      fromLink.current = false;
      const focusTarget = target instanceof HTMLElement ? target : box;
      if (focusTarget !== box) focusTarget.tabIndex = -1;
      focusTarget.focus({ preventScroll: true });
    }
  }, [current, anchor]);

  const components = useMemo<Components>(() => {
    const heading =
      (Tag: "h1" | "h2" | "h3") =>
      ({ children }: { children?: ReactNode }) => (
        <Tag id={slug(children)}>{children}</Tag>
      );
    return {
      h1: heading("h1"),
      h2: heading("h2"),
      h3: heading("h3"),
      a: ({ href = "", children }) => {
        const url = new URL(href, window.location.href);
        const name = url.pathname.match(/[\w-]+\.md$/)?.[0];
        if (url.origin !== window.location.origin || (!name && !url.hash))
          return (
            <a href={href} target="_blank" rel="noreferrer">
              {children}
            </a>
          );
        return (
          <a
            href="#design-principles"
            onClick={(event) => {
              event.preventDefault();
              fromLink.current = true;
              if (name) setCurrent(name);
              setAnchor(url.hash.slice(1));
            }}
          >
            {children}
          </a>
        );
      },
    };
  }, []);

  return (
    <>
      <div className="principles-heading">
        <h2 id="principles-title">Design principles</h2>
        <p>
          The <code>{skill}</code> skill behind every component here. Install it
          to give Claude Code the same rules in your own projects.
        </p>
        <div className="skill-actions">
          <button
            type="button"
            className="primary-action"
            aria-busy={zip === "busy"}
            disabled={zip === "busy"}
            onClick={async () => {
              setZip("busy");
              try {
                await downloadZip();
                setZip("idle");
              } catch {
                setZip("error");
              }
            }}
          >
            {zip === "busy" ? (
              <LoaderCircle
                size={16}
                aria-hidden="true"
                className="motion-safe:animate-spin"
              />
            ) : (
              <Download size={16} aria-hidden="true" />
            )}{" "}
            Download {skill}.zip
          </button>
          {zip === "error" && (
            <p className="skill-error" role="alert">
              The download didn't start. Check your connection and try again.
            </p>
          )}
          <div className="command">
            <code>{installCommand}</code>
            <CopyButton label="Copy install command" text={installCommand} />
          </div>
        </div>
        <ul className="skill-tree" aria-label="Skill files">
          <li>
            <span className="skill-tree-folder">
              <Folder size={16} aria-hidden="true" />
              {skill}/
            </span>
            <ul>
              {files.map((item) => (
                <li key={item.name}>
                  <button
                    type="button"
                    aria-pressed={item.name === current}
                    onClick={() => {
                      setCurrent(item.name);
                      setAnchor("");
                    }}
                  >
                    <FileText size={16} aria-hidden="true" />
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </li>
        </ul>
      </div>
      <article
        ref={viewer}
        className="principles-text skill-doc"
        aria-label={`${skill}/${file.name}`}
        tabIndex={0}
      >
        <p className="skill-doc-path">
          {skill}/{file.name}
        </p>
        {frontmatter && (
          <pre className="skill-frontmatter">
            ---{"\n"}
            {frontmatter}
            {"\n"}---
          </pre>
        )}
        <Streamdown
          mode="static"
          controls={false}
          tableMaxHeight="none"
          rehypePlugins={rehypePlugins}
          components={components}
        >
          {body}
        </Streamdown>
      </article>
    </>
  );
}
