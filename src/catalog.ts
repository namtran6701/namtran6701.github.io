import { useEffect, useMemo, useState } from "react";
import {
  ChartNoAxesColumnIncreasing,
  CircleCheck,
  Compass,
  Layers,
  ListChecks,
  Sparkles,
  Clapperboard,
} from "lucide-react";
import manifest from "../registry.json";
import sourceCatalogUrl from "./source-catalog.json?url";
import type { WorkbenchGroup } from "./components/WorkbenchPreview";

export interface CatalogItem {
  name: string;
  type: string;
  title: string;
  description: string;
  categories?: string[];
  meta?: {
    previewGroup?: WorkbenchGroup;
    keywords?: string[];
  };
  files: { path: string; type: string }[];
  collection?: CollectionDesign;
}

interface CollectionDesign {
  slug: string;
  title: string;
  topic: string;
  group: string;
  kind: string;
  pack: string;
  motion?: boolean;
}

const registryItems = manifest.items.filter(
  (item) => item.type !== "registry:theme",
) as CatalogItem[];
const emptyCatalog: CollectionDesign[] = [];

export function useCatalogItems() {
  const [entries, setEntries] = useState(emptyCatalog);
  const [status, setStatus] = useState<"loading" | "ready" | "failed">(
    "loading",
  );
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const request = new AbortController();
    fetch(sourceCatalogUrl, { signal: request.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Collection catalog unavailable");
        return response.json() as Promise<CollectionDesign[]>;
      })
      .then((entries) => {
        if (request.signal.aborted) return;
        setEntries(entries);
        setStatus("ready");
      })
      .catch(() => {
        if (!request.signal.aborted) setStatus("failed");
      });
    return () => request.abort();
  }, [attempt]);

  const items = useMemo(() => {
    const collectionItems = entries.map<CatalogItem>((collection) => ({
      name: collection.slug,
      title: collection.title,
      description: "",
      type: collection.kind === "blocks" ? "registry:block" : "registry:ui",
      categories: [collection.group, ...(collection.motion ? ["motion"] : [])],
      files: [],
      collection,
    }));
    return [...registryItems, ...collectionItems].sort(
      (a, b) =>
        Number(!!a.collection) - Number(!!b.collection) ||
        a.title.localeCompare(b.title),
    );
  }, [entries]);

  return {
    items,
    status,
    retry() {
      setStatus("loading");
      setAttempt((attempt) => attempt + 1);
    },
  };
}

export const catalogGroups = [
  { id: "forms", label: "Forms & inputs", icon: ListChecks },
  { id: "data", label: "Data & reporting", icon: ChartNoAxesColumnIncreasing },
  { id: "navigation", label: "Navigation & actions", icon: Compass },
  { id: "feedback", label: "Feedback & status", icon: CircleCheck },
  { id: "layout", label: "Layout & content", icon: Layers },
  { id: "ai", label: "AI & voice", icon: Sparkles },
  { id: "motion", label: "Motion & effects", icon: Clapperboard },
] as const;

export function groupFor(item: CatalogItem) {
  return (
    catalogGroups.find((entry) => item.categories?.includes(entry.id))?.id ??
    "layout"
  );
}

export function itemType(item: CatalogItem) {
  const kind = itemKind(item);
  const labels: Record<string, string> = {
    blocks: "Block",
    charts: "Chart",
  };
  return labels[kind] ?? "Component";
}

function itemKind(item: CatalogItem): string {
  if (item.collection) return item.collection.kind;
  if (/chart|sparkline/.test(item.name)) return "charts";
  return item.type === "registry:block" ? "blocks" : "components";
}

const defaults = {
  q: "",
  group: "all",
  page: "1",
  view: "grid",
  design: "",
};

export type CatalogLocation = typeof defaults;
export const defaultFilters = {
  q: "",
  group: "all",
};

function readLocation(): CatalogLocation {
  const params = new URLSearchParams(window.location.search);
  const group = params.get("group");
  const page = params.get("page") ?? defaults.page;
  return {
    q: params.get("q") ?? defaults.q,
    group:
      catalogGroups.find((entry) => entry.id === group)?.id ?? defaults.group,
    page: /^\d{1,5}$/.test(page) ? page : defaults.page,
    view: params.get("view") === "list" ? "list" : defaults.view,
    design: currentDesignId(params.get("design") ?? defaults.design),
  };
}

// Collection ids used to carry a "<pack>:" prefix. A prefixed slug that a
// registry component now owns was renamed with a "-2" suffix.
function currentDesignId(id: string) {
  const slug = id.slice(id.indexOf(":") + 1);
  if (slug === id) return id;
  return registryItems.some((item) => item.name === slug) ? `${slug}-2` : slug;
}

function toUrl(state: CatalogLocation) {
  const url = new URL(window.location.href);
  for (const key of Object.keys(defaults) as (keyof CatalogLocation)[]) {
    if (state[key] === defaults[key]) url.searchParams.delete(key);
    else url.searchParams.set(key, state[key]);
  }
  return url;
}

export function useCatalogLocation() {
  const [location, setLocation] = useState(readLocation);

  useEffect(() => {
    const url = toUrl(readLocation());
    if (url.href !== window.location.href)
      window.history.replaceState(window.history.state, "", url);
  }, []);

  useEffect(() => {
    const sync = () => setLocation(readLocation());
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  function change(patch: Partial<CatalogLocation>, replace = false) {
    const filtersChanged = Object.keys(defaultFilters).some(
      (key) => key in patch,
    );
    const next = {
      ...readLocation(),
      ...(filtersChanged && { page: defaults.page }),
      ...patch,
    };
    const url = toUrl(next);
    if (url.href === window.location.href) return;
    const historyState = {
      ...window.history.state,
      openedCatalogDesign:
        patch.design === undefined
          ? window.history.state?.openedCatalogDesign
          : patch.design || null,
    };
    if (replace) window.history.replaceState(historyState, "", url);
    else window.history.pushState(historyState, "", url);
    setLocation(next);
  }

  function closeDesign() {
    if (window.history.state?.openedCatalogDesign === location.design)
      window.history.back();
    else change({ design: "" }, true);
  }

  return {
    location,
    change,
    closeDesign,
    designHref: (id: string) => toUrl({ ...location, design: id }).href,
  };
}

const alternateTerms: Record<string, string> = {
  "searchable-combobox": "dropdown autocomplete assignee picker search select",
  "multi-select": "tags chips dropdown filter",
  "sortable-data-table": "grid spreadsheet records sort row selection",
  "activity-timeline": "audit log events change feed",
  "file-upload": "import csv attachments dropzone",
  "date-range-field": "period dates reporting filter calendar",
  "record-drawer": "side panel detail inspection edit flyout",
  "notification-inbox": "alerts unread notifications",
  "help-tooltip": "tip hint help",
  "empty-state": "no data no results zero empty",
};

function words(value: string) {
  return (
    value
      .toLowerCase()
      .normalize("NFKD")
      .replace(/\p{Mark}/gu, "")
      .match(/[\p{L}\p{N}]+/gu) ?? []
  );
}

export const indexCatalog = (items: CatalogItem[]) =>
  items.map((item) => ({
    item,
    text: words(
      [
        item.title,
        item.name,
        item.description,
        catalogGroups.find((entry) => entry.id === groupFor(item))?.label,
        item.collection?.topic,
        item.collection?.slug,
        alternateTerms[item.name],
        ...(item.meta?.keywords ?? []),
      ].join(" "),
    ).join(" "),
  }));

export function filterCatalog(
  searchIndex: ReturnType<typeof indexCatalog>,
  location: CatalogLocation,
) {
  const terms = words(location.q);
  return searchIndex
    .filter(({ text }) => terms.every((term) => text.includes(term)))
    .map(({ item }) => item);
}
