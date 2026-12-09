import {
  useEffect,
  useMemo,
  useRef,
  type MouseEvent,
  type ReactNode,
} from "react";
import {
  ArrowDown,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Grid2X2,
  List,
  Search,
  X,
} from "lucide-react";
import {
  catalogGroups,
  defaultFilters,
  filterCatalog,
  groupFor,
  indexCatalog,
  itemType,
  itemTypes,
  scopeOptions,
  sourceLabel,
  sourceOptions,
  type CatalogItem,
  type CatalogLocation,
} from "../catalog";
import { PublisherPoster } from "./PublisherPreview";

const previewLimit = 3;
const pageSize = 24;

interface CatalogBrowserProps {
  catalog: { items: CatalogItem[]; status: string; retry: () => void };
  location: CatalogLocation;
  change: (patch: Partial<CatalogLocation>, replace?: boolean) => void;
  designHref: (name: string) => string;
  onOpen: (item: CatalogItem) => void;
  previewFor: (item: CatalogItem) => ReactNode;
}

export function CatalogBrowser({
  catalog,
  location,
  change,
  designHref,
  onOpen,
  previewFor,
}: CatalogBrowserProps) {
  const search = useRef<HTMLInputElement>(null);
  const results = useRef<HTMLDivElement>(null);
  const index = useMemo(() => indexCatalog(catalog.items), [catalog.items]);
  const filtered = filterCatalog(index, location);
  const matching =
    location.group === "all"
      ? filtered
      : filtered.filter((item) => groupFor(item) === location.group);
  const count = matching.length;
  const overview =
    location.group === "all" &&
    location.source === "all" &&
    location.type === "all" &&
    location.preview === "all" &&
    !location.q.trim();
  const lastPage = Math.max(1, Math.ceil(count / pageSize));
  const page = Math.max(1, Math.min(lastPage, Number(location.page)));
  const start = (page - 1) * pageSize;
  const displayed = overview
    ? matching
    : matching.slice(start, start + pageSize);
  const groups = catalogGroups.map((group) => ({
    ...group,
    count: filtered.filter((item) => groupFor(item) === group.id).length,
    items: displayed.filter((item) => groupFor(item) === group.id),
  }));
  const hasFilters =
    !!location.q ||
    location.group !== "all" ||
    location.source !== "all" ||
    location.type !== "all" ||
    location.preview !== "all" ||
    location.scope !== "all";
  const grid = location.view === "grid";

  function showResults(patch: Partial<CatalogLocation>) {
    change(patch);
    results.current?.focus();
  }

  useEffect(() => {
    function focusSearch(event: KeyboardEvent) {
      if (
        event.key !== "/" ||
        event.defaultPrevented ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        document.querySelector('dialog[open], [role="dialog"]')
      )
        return;
      if (
        event.target instanceof Element &&
        event.target.closest(
          'input, textarea, select, [contenteditable="true"]',
        )
      )
        return;
      event.preventDefault();
      search.current?.focus();
    }
    window.addEventListener("keydown", focusSearch);
    return () => window.removeEventListener("keydown", focusSearch);
  }, []);

  function open(event: MouseEvent<HTMLAnchorElement>, item: CatalogItem) {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.altKey ||
      event.shiftKey
    )
      return;
    event.preventDefault();
    onOpen(item);
  }

  return (
    <>
      <div className="catalog-toolbar">
        <div className="search catalog-search">
          <Search size={18} aria-hidden="true" />
          <input
            ref={search}
            aria-label="Search designs"
            aria-keyshortcuts="/"
            placeholder="Search designs"
            value={location.q}
            onChange={(event) => change({ q: event.currentTarget.value }, true)}
          />
          {location.q ? (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => {
                change({ q: "" }, true);
                search.current?.focus();
              }}
            >
              <X size={16} aria-hidden="true" />
            </button>
          ) : (
            <kbd aria-hidden="true">/</kbd>
          )}
        </div>
        <div className="catalog-view" role="group" aria-label="View mode">
          <button
            type="button"
            aria-label="Previews"
            aria-pressed={grid}
            onClick={() => change({ view: "grid" })}
          >
            <Grid2X2 size={16} aria-hidden="true" />
            <span>Previews</span>
          </button>
          <button
            type="button"
            aria-label="List"
            aria-pressed={!grid}
            onClick={() => change({ view: "list" })}
          >
            <List size={16} aria-hidden="true" />
            <span>List</span>
          </button>
        </div>
      </div>
      <div className="catalog-layout">
        <aside className="catalog-filters" aria-label="Filter designs">
          <div role="group" aria-label="Use case" className="catalog-cases">
            <button
              type="button"
              aria-pressed={location.group === "all"}
              onClick={() => change({ group: "all" })}
            >
              <Grid2X2 size={16} aria-hidden="true" />{" "}
              <span>All use cases</span>
              <span className="catalog-count">{filtered.length}</span>
            </button>
            {groups.map(({ id, label, icon: Icon, count }) => (
              <button
                type="button"
                key={id}
                aria-pressed={location.group === id}
                onClick={() => change({ group: id })}
              >
                <Icon size={16} aria-hidden="true" />
                <span>{label}</span>
                <span className="catalog-count">{count}</span>
              </button>
            ))}
          </div>
          <div className="catalog-selects">
            <label className="catalog-mobile-case">
              Use case
              <select
                value={location.group}
                onChange={(event) =>
                  change({ group: event.currentTarget.value })
                }
              >
                <option value="all">All use cases ({filtered.length})</option>
                {groups.map((group) => (
                  <option key={group.id} value={group.id}>
                    {group.label} ({group.count})
                  </option>
                ))}
              </select>
            </label>
            <label>
              Type
              <select
                value={location.type}
                onChange={(event) =>
                  change({ type: event.currentTarget.value })
                }
              >
                {itemTypes.map((type) => (
                  <option key={type.id} value={type.id}>
                    {type.label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Source
              <select
                value={location.source}
                onChange={(event) =>
                  change({ source: event.currentTarget.value })
                }
              >
                <option value="all">All sources</option>
                {sourceOptions.map(([id, label]) => (
                  <option key={id} value={id}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Collection
              <select
                value={location.scope}
                onChange={(event) =>
                  change({ scope: event.currentTarget.value })
                }
              >
                {scopeOptions.map((scope) => (
                  <option key={scope.id} value={scope.id}>
                    {scope.label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Preview
              <select
                value={location.preview}
                onChange={(event) =>
                  change({ preview: event.currentTarget.value })
                }
              >
                <option value="all">All previews</option>
                <option value="live">Live in this gallery</option>
              </select>
            </label>
          </div>
        </aside>
        <div className="catalog-results" ref={results} tabIndex={-1}>
          <div className="catalog-result-bar">
            <p role="status" className="catalog-result-count">
              {count.toLocaleString()} {count === 1 ? "result" : "results"}
              {catalog.status === "loading" &&
                location.scope !== "nam" &&
                " · Loading publisher catalogs…"}
              {!overview &&
                lastPage > 1 &&
                ` · ${start + 1}–${Math.min(start + pageSize, count)}`}
            </p>
            {hasFilters && (
              <button
                type="button"
                className="catalog-reset"
                onClick={() => change(defaultFilters)}
              >
                Clear filters
              </button>
            )}
          </div>
          {catalog.status === "failed" && location.scope !== "nam" && (
            <div className="catalog-result-bar">
              <p role="status">Publisher catalogs are unavailable.</p>
              <button
                className="catalog-reset"
                type="button"
                onClick={catalog.retry}
              >
                Retry
              </button>
            </div>
          )}
          {groups
            .filter((group) => group.items.length)
            .map(
              ({ id, label, icon: Icon, count: total, items: groupItems }) => {
                const items = overview
                  ? groupItems.slice(0, previewLimit)
                  : groupItems;
                return (
                  <section
                    key={id}
                    aria-labelledby={"catalog-" + id}
                    className="catalog-group"
                  >
                    <h2 id={"catalog-" + id}>
                      <Icon size={18} aria-hidden="true" />
                      {label}
                      <span>{total}</span>
                    </h2>
                    {grid ? (
                      <div className="design-grid">
                        {items.map((item) => (
                          <article key={item.name} className="design-card">
                            {item.publisher ? (
                              <PublisherPoster
                                item={item}
                                href={designHref(item.name)}
                                onClick={(event) => open(event, item)}
                              />
                            ) : (
                              <div
                                className={"card-preview " + item.name}
                                data-motion={
                                  item.categories?.includes("motion") ||
                                  undefined
                                }
                              >
                                {previewFor(item)}
                              </div>
                            )}
                            <div className="card-info">
                              <span className="catalog-meta">
                                {itemType(item)} · {sourceLabel(item)}
                                {!item.publisher && " · Nam registry"}
                              </span>
                              <h3>
                                <a
                                  href={designHref(item.name)}
                                  onClick={(event) => open(event, item)}
                                >
                                  {item.title}
                                  <ArrowUpRight size={17} aria-hidden="true" />
                                </a>
                              </h3>
                              {(item.description || item.publisher?.topic) && (
                                <p>
                                  {item.description || item.publisher?.topic}
                                </p>
                              )}
                            </div>
                          </article>
                        ))}
                      </div>
                    ) : (
                      <ul className="catalog-list">
                        {items.map((item) => (
                          <li key={item.name}>
                            <a
                              className="catalog-row"
                              href={designHref(item.name)}
                              onClick={(event) => open(event, item)}
                              aria-label={item.title}
                              aria-describedby={item.name + "-summary"}
                            >
                              <div className="catalog-row-title">
                                <h3>{item.title}</h3>
                                <p id={item.name + "-summary"}>
                                  {item.description || item.publisher?.topic}
                                </p>
                              </div>
                              <span className="catalog-meta">
                                {itemType(item)} · {sourceLabel(item)}
                              </span>
                              <ArrowUpRight
                                size={16}
                                aria-hidden="true"
                                className="catalog-row-arrow"
                              />
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                    {overview && total > previewLimit && (
                      <button
                        className="catalog-group-more"
                        type="button"
                        onClick={() => showResults({ group: id })}
                      >
                        Browse all {total} <span>{label.toLowerCase()}</span>
                        <ArrowDown size={16} aria-hidden="true" />
                      </button>
                    )}
                  </section>
                );
              },
            )}
          {!overview && lastPage > 1 && (
            <nav aria-label="Collection pages" className="catalog-pagination">
              <button
                type="button"
                disabled={page === 1}
                onClick={() => showResults({ page: String(page - 1) })}
              >
                <ChevronLeft size={17} aria-hidden="true" /> Previous
              </button>
              <span>
                Page {page} of {lastPage}
              </span>
              <button
                type="button"
                disabled={page === lastPage}
                onClick={() => showResults({ page: String(page + 1) })}
              >
                Next <ChevronRight size={17} aria-hidden="true" />
              </button>
            </nav>
          )}
          {!count && catalog.status !== "loading" && (
            <div className="no-results">
              <Search size={24} aria-hidden="true" />
              <h2>No designs found</h2>
              <p>Try a different name or clear the active filters.</p>
              <button
                type="button"
                onClick={() => {
                  change(defaultFilters);
                  search.current?.focus();
                }}
              >
                Show all designs
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
