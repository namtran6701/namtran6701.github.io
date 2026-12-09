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
import { hasDirectDemo } from "./components/DirectPublisherDemo";

export interface CatalogItem {
  name: string;
  type: string;
  title: string;
  description: string;
  categories?: string[];
  meta?: {
    referenceUrl?: string;
    referenceName?: string;
    previewGroup?: WorkbenchGroup;
    keywords?: string[];
  };
  files: { path: string; type: string }[];
  publisher?: PublisherDesign;
}

interface PublisherDesign {
  source: SourceId;
  slug: string;
  title: string;
  url: string;
  topic: string;
  group: string;
  kind: string;
  preview?: string;
  image?: string;
  motion?: boolean;
  install?: string[];
  docs?: Record<string, string>;
}

const registryItems = manifest.items.filter(
  (item) => item.type !== "registry:theme",
) as CatalogItem[];
const emptyCatalog: PublisherDesign[] = [];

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
        if (!response.ok) throw new Error("Publisher catalog unavailable");
        return response.json() as Promise<PublisherDesign[]>;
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
    const publisherItems = entries.map<CatalogItem>((publisher) => ({
      name: `${publisher.source}:${publisher.slug}`,
      title: publisher.title,
      description: "",
      type: publisher.kind === "blocks" ? "registry:block" : "registry:ui",
      categories: [publisher.group, ...(publisher.motion ? ["motion"] : [])],
      files: [],
      publisher,
    }));
    return [...registryItems, ...publisherItems].sort(
      (a, b) =>
        Number(!!a.publisher) - Number(!!b.publisher) ||
        Number(a.publisher?.kind === "sounds") -
          Number(b.publisher?.kind === "sounds") ||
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

export const itemTypes = [
  { id: "all", label: "All types" },
  { id: "components", label: "Components" },
  { id: "blocks", label: "Blocks" },
  { id: "charts", label: "Charts" },
  { id: "motion", label: "Motion" },
  { id: "sounds", label: "Sounds" },
  { id: "models", label: "Models" },
] as const;

export const scopeOptions = [
  { id: "all", label: "All designs" },
  { id: "nam", label: "Nam registry" },
  { id: "publishers", label: "Publisher designs" },
] as const;

const sourceLabels = {
  nam: "Nam",
  beui: "beUI",
  "great-ui": "Great UI",
  "react-bits": "React Bits",
  "opensource-ui": "Opensource UI",
  "shadcn-ui": "shadcn/ui",
  "libraries-dev": "Libraries.dev",
} as const;

type SourceId = keyof typeof sourceLabels;
export const sourceOptions = Object.entries(sourceLabels);

export function sourceFor(item: CatalogItem): SourceId {
  if (item.publisher) return item.publisher.source;
  const origin =
    item.meta?.referenceName ?? (item.meta?.referenceUrl ? "beUI" : "Nam");
  return (
    (Object.keys(sourceLabels) as SourceId[]).find(
      (key) => sourceLabels[key] === origin,
    ) ?? "nam"
  );
}

export function sourceLabel(item: CatalogItem) {
  return sourceLabels[sourceFor(item)];
}

export function itemType(item: CatalogItem) {
  const kind = itemKind(item);
  const labels: Record<string, string> = {
    blocks: "Block",
    charts: "Chart",
    sounds: "Sound",
    models: "Model",
  };
  return labels[kind] ?? "Component";
}

function itemKind(item: CatalogItem): string {
  if (item.publisher) return item.publisher.kind;
  if (/chart|sparkline/.test(item.name)) return "charts";
  return item.type === "registry:block" ? "blocks" : "components";
}

const defaults = {
  q: "",
  group: "all",
  source: "all",
  type: "all",
  scope: "all",
  preview: "all",
  page: "1",
  view: "grid",
  design: "",
};

export type CatalogLocation = typeof defaults;
export const defaultFilters = {
  q: "",
  group: "all",
  source: "all",
  type: "all",
  scope: "all",
  preview: "all",
};

function readLocation(): CatalogLocation {
  const params = new URLSearchParams(window.location.search);
  const group = params.get("group");
  const source = params.get("source");
  const type = params.get("type");
  const page = params.get("page") ?? defaults.page;
  return {
    q: params.get("q") ?? defaults.q,
    group:
      catalogGroups.find((entry) => entry.id === group)?.id ?? defaults.group,
    source: sourceOptions.find(([id]) => id === source)?.[0] ?? defaults.source,
    type: itemTypes.find((entry) => entry.id === type)?.id ?? defaults.type,
    scope:
      scopeOptions.find((entry) => entry.id === params.get("scope"))?.id ??
      defaults.scope,
    preview: params.get("preview") === "live" ? "live" : defaults.preview,
    page: /^\d{1,5}$/.test(page) ? page : defaults.page,
    view: params.get("view") === "list" ? "list" : defaults.view,
    design: params.get("design") ?? defaults.design,
  };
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
    source: sourceFor(item),
    kind: itemKind(item),
    text: words(
      [
        item.title,
        item.name,
        item.description,
        sourceLabel(item),
        catalogGroups.find((entry) => entry.id === groupFor(item))?.label,
        item.publisher?.topic,
        item.publisher?.slug,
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
    .filter(({ item, source, kind, text }) => {
      if (location.scope === "nam" && item.publisher) return false;
      if (location.scope === "publishers" && !item.publisher) return false;
      if (location.preview === "live" && item.publisher && !hasDirectDemo(item))
        return false;
      if (location.source !== "all" && source !== location.source) return false;
      if (location.type === "motion") {
        if (kind === "sounds" || !item.categories?.includes("motion"))
          return false;
      } else if (location.type !== "all" && location.type !== kind)
        return false;
      return terms.every((term) => text.includes(term));
    })
    .map(({ item }) => item);
}
