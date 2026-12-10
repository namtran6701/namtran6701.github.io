import { useEffect, useRef, useState } from "react";
import { Terminal } from "lucide-react";
import type { CatalogItem } from "../catalog";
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

  const { install } = publisher;
  const command = install?.[variant];

  return (
    <>
      <div className="publisher-preview-bar">
        <span>{publisher.topic}</span>
      </div>

      <DirectPublisherDemo item={item} />

      {command && (
        <div className="install publisher-install">
          <h3>
            <Terminal size={17} aria-hidden="true" /> Take it to your app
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
                    {value.split("/").at(-1)?.split("-").slice(1).join(" / ") ||
                      value}
                  </option>
                ))}
              </select>
            </label>
          )}
          <div className="command">
            <code>{command}</code>
            <CopyButton label="Copy install command" text={command} />
          </div>
        </div>
      )}
    </>
  );
}
