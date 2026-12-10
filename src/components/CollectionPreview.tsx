import { useEffect, useRef, useState } from "react";
import type { CatalogItem } from "../catalog";
import { DirectDemo } from "./DirectDemo";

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
      className="card-preview collection-live-card"
      data-demo-kind={item.collection?.kind}
    >
      {visible && <DirectDemo item={item} />}
    </div>
  );
}

export function CollectionPreview({ item }: { item: CatalogItem }) {
  const entry = item.collection;
  if (!entry) return null;

  return (
    <>
      <div className="collection-preview-bar">
        <span>{entry.topic}</span>
      </div>

      <DirectDemo item={item} />
    </>
  );
}
