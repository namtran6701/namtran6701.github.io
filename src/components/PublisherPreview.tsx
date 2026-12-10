import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ExternalLink, Terminal } from "lucide-react";
import { sourceLabel, type CatalogItem } from "../catalog";
import { CopyButton } from "./CopyButton";
import { DirectPublisherDemo } from "./DirectPublisherDemo";

export function LivePreviewCard({ item }: { item: CatalogItem }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const target = ref.current;
    if (!target) return;
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
    });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="card-preview publisher-live-card"
      data-demo-kind={item.publisher?.kind}
    >
      {visible && <DirectPublisherDemo item={item} />}
    </div>
  );
}

export function PublisherPreview({ item }: { item: CatalogItem }) {
  const [variant, setVariant] = useState(0);
  const publisher = item.publisher;
  if (!publisher) return null;

  const { url, install, docs } = publisher;
  const command = install?.[variant];
  const source = sourceLabel(item);

  return (
    <>
      <div className="publisher-preview-bar">
        <span>{publisher.topic}</span>
        <a href={url} target="_blank" rel="noreferrer">
          Publisher docs
          <ExternalLink size={15} aria-hidden="true" />
        </a>
      </div>

      <DirectPublisherDemo item={item} />

      {(command || docs) && (
        <div className="install publisher-install">
          {command && (
            <>
              <h3>
                <Terminal size={17} aria-hidden="true" /> Install from {source}
              </h3>
              {install && install.length > 1 && (
                <label className="publisher-variant">
                  Variant
                  <select
                    value={variant}
                    onChange={(event) =>
                      setVariant(Number(event.currentTarget.value))
                    }
                  >
                    {install.map((value, index) => (
                      <option key={value} value={index}>
                        {value
                          .split("/")
                          .at(-1)
                          ?.split("-")
                          .slice(1)
                          .join(" / ") || value}
                      </option>
                    ))}
                  </select>
                </label>
              )}
              <div className="command">
                <code>{command}</code>
                <CopyButton label="Copy install command" text={command} />
              </div>
            </>
          )}
          {docs && (
            <div className="publisher-links">
              {Object.entries(docs).map(([label, href]) => (
                <a key={label} href={href} target="_blank" rel="noreferrer">
                  {label} <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              ))}
            </div>
          )}
        </div>
      )}
    </>
  );
}
