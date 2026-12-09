import { useEffect, useRef, useState, type MouseEventHandler } from "react";
import {
  ArrowUpRight,
  ExternalLink,
  Image,
  Play,
  Terminal,
  Volume2,
} from "lucide-react";
import { sourceLabel, type CatalogItem } from "../catalog";
import { CopyButton } from "./CopyButton";
import { DirectPublisherDemo, hasDirectDemo } from "./DirectPublisherDemo";

function LivePreviewCard({ item }: { item: CatalogItem }) {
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

export function PublisherPoster({
  item,
  href,
  onClick,
}: {
  item: CatalogItem;
  href: string;
  onClick: MouseEventHandler<HTMLAnchorElement>;
}) {
  const [imageUnavailable, setImageUnavailable] = useState(false);
  const publisher = item.publisher;
  if (!publisher) return null;
  if (hasDirectDemo(item)) return <LivePreviewCard item={item} />;

  const hasImage = publisher.image && !imageUnavailable;
  const sound = publisher.kind === "sounds";
  const opensOffsite =
    !hasImage &&
    !sound &&
    (!!publisher.preview || publisher.source === "opensource-ui");
  const title = opensOffsite
    ? "Open preview"
    : sound
      ? "Sound details"
      : publisher.preview
        ? "Preview"
        : "Details";
  const Icon = sound ? Volume2 : publisher.preview ? Play : Image;

  return (
    <a
      className="card-preview publisher-poster"
      href={opensOffsite ? (publisher.preview ?? publisher.url) : href}
      onClick={opensOffsite ? undefined : onClick}
      target={opensOffsite ? "_blank" : undefined}
      rel={opensOffsite ? "noreferrer" : undefined}
      aria-label={`${title} · ${item.title} · ${sourceLabel(item)}`}
      data-image={hasImage ? true : undefined}
    >
      {hasImage && (
        <img
          src={publisher.image}
          alt=""
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImageUnavailable(true)}
        />
      )}
      <span className="publisher-poster-action">
        <Icon size={16} aria-hidden="true" />
        {title}
      </span>
    </a>
  );
}

export function PublisherPreview({ item }: { item: CatalogItem }) {
  const [variant, setVariant] = useState(0);
  const [imageUnavailable, setImageUnavailable] = useState(false);
  const publisher = item.publisher;
  if (!publisher) return null;

  const { url, preview, install, docs } = publisher;
  const command = install?.[variant];
  const source = sourceLabel(item);
  const direct = hasDirectDemo(item);

  return (
    <>
      <div className="publisher-preview-bar">
        <span>{publisher.topic}</span>
        <a
          href={direct ? url : (preview ?? url)}
          target="_blank"
          rel="noreferrer"
        >
          {direct
            ? "Publisher docs"
            : publisher.source === "react-bits" && publisher.kind === "sounds"
              ? "Open Sound Lab"
              : preview || publisher.source === "opensource-ui"
                ? "Open publisher preview"
                : "Open publisher docs"}
          <ExternalLink size={15} aria-hidden="true" />
        </a>
      </div>

      {direct ? (
        <DirectPublisherDemo item={item} />
      ) : publisher.image && !imageUnavailable ? (
        <div className="publisher-still">
          <img
            src={publisher.image}
            alt={`${item.title} preview image`}
            referrerPolicy="no-referrer"
            onError={() => setImageUnavailable(true)}
          />
        </div>
      ) : (
        <div className="publisher-preview-note">
          {publisher.source === "react-bits" && publisher.kind === "sounds"
            ? `Search for “${item.title.replace(/ Sound$/, "")}” in Sound Lab.`
            : preview || publisher.source === "opensource-ui"
              ? "Open the publisher preview to try this design."
              : "See the publisher’s page for this item."}
        </div>
      )}

      {(command || docs || (preview && url !== preview)) && (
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
          <div className="publisher-links">
            {docs ? (
              Object.entries(docs).map(([label, href]) => (
                <a key={label} href={href} target="_blank" rel="noreferrer">
                  {label} <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              ))
            ) : preview && url !== preview ? (
              <a href={url} target="_blank" rel="noreferrer">
                Publisher docs <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>
      )}
    </>
  );
}
