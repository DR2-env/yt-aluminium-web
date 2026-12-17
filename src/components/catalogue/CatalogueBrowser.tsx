"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState, useSyncExternalStore, type ReactNode } from "react";
import { CaretDown, Faders, List, MagnifyingGlass, SquaresFour, X } from "@phosphor-icons/react";
import { swatchBackground } from "@/lib/finishes";

export interface BrowserEntry {
  id: string;
  /** Lower-cased code, variant codes, English and translated names, for matching. */
  text: string;
  tag?: string;
  /** Every finish code the product comes in, across its sizes. */
  fin: string[];
}

export interface BrowserStrings {
  searchLabel: string;
  searchPlaceholder: string;
  clearSearch: string;
  all: string;
  new: string;
  results: string;
  result: string;
  noResults: string;
  noResultsText: string;
  askUs: string;
  rangePage: string;
  contactHref: string;
  filters: string;
  category: string;
  finish: string;
  reset: string;
  allProducts: string;
  showMore: string;
  showLess: string;
  gridView: string;
  listView: string;
  colCode: string;
  colProduct: string;
  colSize: string;
  colSupplied: string;
  colFinishes: string;
  showResults: string;
  closeFilters: string;
}

/** Category > range > price-list group > product ids, already translated. */
export interface BrowserCategory {
  id: string;
  name: string;
  text: string;
  ranges: { id: string; name: string; href: string; groups: { name: string; items: string[] }[] }[];
}

interface Props {
  categories: BrowserCategory[];
  entries: BrowserEntry[];
  cards: Record<string, ReactNode>;
  rows: Record<string, ReactNode>;
  finishes: { code: string; name: string }[];
  s: BrowserStrings;
}

// Cards shown per range before "Show more", when nothing narrows the list.
// Phones and tablets show 6; wide screens show 12, which fills 3 rows of four or 2 rows of six.
const RANGE_PREVIEW = 6;
const RANGE_PREVIEW_WIDE = 12;

const fill = (t: string, vars: Record<string, string | number>) => t.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? ""));

// Filters live in the URL (?q=, ?tag=, ?cat=, ?range=, ?fin=, ?view=) but are read in the browser
// only, so the server sends the full product list. useSearchParams would make the list client-only
// and invisible to search engines. Native history.replaceState stays in sync with Next.
const URL_EVENT = "yt-catalogue-url";
const subscribeUrl = (cb: () => void) => {
  window.addEventListener("popstate", cb);
  window.addEventListener(URL_EVENT, cb);
  return () => {
    window.removeEventListener("popstate", cb);
    window.removeEventListener(URL_EVENT, cb);
  };
};
const replaceUrl = (url: string) => {
  window.history.replaceState(window.history.state, "", url);
  window.dispatchEvent(new Event(URL_EVENT));
};

const itemsOf = (r: BrowserCategory["ranges"][number]) => r.groups.flatMap((g) => g.items);

export function CatalogueBrowser({ categories, entries, cards, rows, finishes, s }: Props) {
  const search = useSyncExternalStore(subscribeUrl, () => window.location.search, () => "");
  const params = useMemo(() => new URLSearchParams(search), [search]);
  const pathname = usePathname();
  const q = params.get("q") ?? "";
  const tag = params.get("tag") ?? "";
  const rangeParam = params.get("range") ?? "";
  const finParam = params.get("fin") ?? "";
  const fins = useMemo(() => finParam.split(",").filter(Boolean), [finParam]);
  const view = params.get("view") === "list" ? "list" : "grid";
  const catFilter = params.get("cat") ?? categories.find((c) => c.ranges.some((r) => r.id === rangeParam))?.id ?? "";

  const [drawer, setDrawer] = useState(false);
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set());

  // Keep the page from scrolling behind the mobile filter drawer.
  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawer]);

  const setParams = (next: Record<string, string>) => {
    const p = new URLSearchParams(params.toString());
    Object.entries(next).forEach(([k, v]) => (v ? p.set(k, v) : p.delete(k)));
    const str = p.toString();
    replaceUrl(str ? `${pathname}?${str}` : pathname);
  };

  // Search, New and colour narrow the products; category and range pick where to look.
  const matches = useMemo(() => {
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    return new Set(
      entries
        .filter((e) => (tag ? e.tag?.toLowerCase() === tag.toLowerCase() : true))
        .filter((e) => !fins.length || fins.some((f) => e.fin.includes(f)))
        .filter((e) => terms.every((t) => e.text.includes(t)))
        .map((e) => e.id),
    );
  }, [entries, q, tag, fins]);

  // Colour counts ignore the colour filter itself, so each option shows what picking it adds.
  const finishCounts = useMemo(() => {
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    const inScope = new Set(
      categories
        .filter((c) => !catFilter || c.id === catFilter)
        .flatMap((c) => c.ranges.filter((r) => !rangeParam || r.id === rangeParam).flatMap(itemsOf)),
    );
    const counts: Record<string, number> = {};
    entries
      .filter((e) => inScope.has(e.id))
      .filter((e) => (tag ? e.tag?.toLowerCase() === tag.toLowerCase() : true))
      .filter((e) => terms.every((t) => e.text.includes(t)))
      .forEach((e) => e.fin.forEach((f) => (counts[f] = (counts[f] ?? 0) + 1)));
    return counts;
  }, [categories, entries, catFilter, rangeParam, q, tag]);

  const countIds = (ids: string[]) => new Set(ids.filter((id) => matches.has(id))).size;
  const allCount = countIds(categories.flatMap((c) => c.ranges.flatMap(itemsOf)));

  const visible = categories
    .filter((c) => !catFilter || c.id === catFilter)
    .map((c) => ({
      ...c,
      ranges: c.ranges
        .filter((r) => !rangeParam || r.id === rangeParam)
        .map((r) => ({ ...r, groups: r.groups.map((g) => ({ ...g, items: g.items.filter((id) => matches.has(id)) })).filter((g) => g.items.length) }))
        .filter((r) => r.groups.length),
    }))
    .filter((c) => c.ranges.length);
  const total = new Set(visible.flatMap((c) => c.ranges.flatMap(itemsOf))).size;
  const activeFilters = (catFilter ? 1 : 0) + (tag ? 1 : 0) + fins.length;
  // Preview a few cards per range only when browsing everything; any filter shows the lot.
  const previewing = !q && !rangeParam && !tag && !fins.length && view === "grid";

  const toggleFin = (code: string) => {
    const next = fins.includes(code) ? fins.filter((f) => f !== code) : [...fins, code];
    setParams({ fin: next.join(",") });
  };
  const resetAll = () => setParams({ q: "", cat: "", range: "", tag: "", fin: "" });

  const treeButton = (active: boolean) =>
    `flex w-full items-start justify-between gap-3 rounded-md px-3 py-2 text-start text-base transition-colors ${active ? "bg-accent-soft font-medium text-ink" : "text-ink hover:bg-surface"}`;

  const panel = (
    <div className="space-y-8">
      <div>
        <h2 className="mb-2 px-3 text-lg font-medium">{s.category}</h2>
        <ul className="space-y-0.5">
          <li>
            <button type="button" className={treeButton(!catFilter)} aria-pressed={!catFilter} onClick={() => setParams({ cat: "", range: "" })}>
              <span>{s.allProducts}</span>
              <span className="text-sm tabular-nums text-muted">{allCount}</span>
            </button>
          </li>
          {categories.map((c) => {
            const open = catFilter === c.id;
            return (
              <li key={c.id}>
                <button
                  type="button"
                  className={treeButton(open && !rangeParam)}
                  aria-pressed={open && !rangeParam}
                  aria-expanded={open}
                  onClick={() => setParams({ cat: open && !rangeParam ? "" : c.id, range: "" })}
                >
                  <span className="flex items-start gap-1.5">
                    <CaretDown size={12} className={`mt-1 shrink-0 text-muted transition-transform ${open ? "" : "-rotate-90 rtl:rotate-90"}`} aria-hidden />
                    {c.name}
                  </span>
                  <span className="text-sm tabular-nums text-muted">{countIds(c.ranges.flatMap(itemsOf))}</span>
                </button>
                {open && (
                  <ul className="mb-1 ms-5 mt-0.5 space-y-0.5 border-s border-line ps-2">
                    {c.ranges.map((r) => {
                      const n = countIds(itemsOf(r));
                      return (
                        <li key={r.id}>
                          <button
                            type="button"
                            disabled={!n}
                            className={`${treeButton(rangeParam === r.id)} py-1.5 disabled:opacity-40`}
                            aria-pressed={rangeParam === r.id}
                            onClick={() => setParams({ cat: c.id, range: rangeParam === r.id ? "" : r.id })}
                          >
                            <span>{r.name}</span>
                            <span className="text-sm tabular-nums text-muted">{n}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
        <label className="mt-3 flex cursor-pointer items-center gap-2.5 px-3 text-base">
          <input type="checkbox" className="size-4 accent-[var(--ink)]" checked={tag === "new"} onChange={() => setParams({ tag: tag === "new" ? "" : "new" })} />
          {s.new}
        </label>
      </div>

      <div>
        <h2 className="mb-2 px-3 text-lg font-medium">{s.finish}</h2>
        <ul className="grid grid-cols-3 gap-1">
          {finishes.map((f) => {
            const n = finishCounts[f.code] ?? 0;
            const on = fins.includes(f.code);
            return (
              <li key={f.code}>
                <label className={`flex h-full cursor-pointer flex-col items-center gap-1 rounded-md border px-1 py-2 text-center text-sm leading-tight has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-accent ${on ? "border-ink bg-accent-soft font-medium" : "border-transparent hover:border-line-strong"} ${!n && !on ? "opacity-40" : ""}`}>
                  <input type="checkbox" className="sr-only" checked={on} disabled={!n && !on} onChange={() => toggleFin(f.code)} />
                  <span className="size-11 shrink-0 rounded-full ring-1 ring-inset ring-line-strong" style={{ background: swatchBackground(f.code) }} aria-hidden />
                  <span>{f.name}</span>
                  <span className="tabular-nums text-muted">{n}</span>
                </label>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );

  const viewButton = (v: "grid" | "list", label: string, icon: ReactNode) => (
    <button
      type="button"
      aria-pressed={view === v}
      aria-label={label}
      title={label}
      onClick={() => setParams({ view: v === "list" ? "list" : "" })}
      className={`grid size-9 place-items-center transition-colors ${view === v ? "bg-ink text-white" : "text-muted hover:text-ink"}`}
    >
      {icon}
    </button>
  );

  return (
    <div className="lg:grid lg:grid-cols-[304px_1fr] lg:gap-10">
      <aside className="hidden lg:block">
        <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pb-6 pe-1 [scrollbar-width:thin]">{panel}</div>
      </aside>

      <div className="min-w-0">
        <div className="z-20 -mx-4 border-b border-line bg-white/70 px-4 py-3 backdrop-blur-md md:-mx-8 md:px-8 lg:sticky lg:top-16 lg:mx-0 lg:px-0">
          <div className="flex flex-wrap items-center gap-2">
            <label className="relative block w-full min-w-0 sm:w-auto sm:flex-1">
              <span className="sr-only">{s.searchLabel}</span>
              <MagnifyingGlass size={16} className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-muted" aria-hidden />
              <input
                type="search"
                value={q}
                onChange={(e) => setParams({ q: e.target.value })}
                placeholder={s.searchPlaceholder}
                className="h-12 w-full rounded-full border border-line-strong bg-surface pe-9 ps-9 text-base placeholder:text-muted focus:border-accent focus:outline-none"
                autoComplete="off"
              />
              {q && (
                <button type="button" onClick={() => setParams({ q: "" })} className="absolute end-2 top-1/2 grid size-6 -translate-y-1/2 place-items-center rounded text-muted hover:text-ink" aria-label={s.clearSearch}>
                  <X size={14} />
                </button>
              )}
            </label>
            <button
              type="button"
              onClick={() => setDrawer(true)}
              className="flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full border border-line-strong bg-surface px-3.5 text-sm sm:flex-none lg:hidden"
            >
              <Faders size={16} aria-hidden />
              {s.filters}
              {activeFilters > 0 && <span className="grid size-5 place-items-center rounded-full bg-ink text-xs text-white">{activeFilters}</span>}
            </button>
            <div className="flex shrink-0 overflow-hidden rounded-full border border-line-strong bg-surface">
              {viewButton("grid", s.gridView, <SquaresFour size={16} />)}
              {viewButton("list", s.listView, <List size={16} />)}
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between gap-4">
          <p className="text-base text-muted" aria-live="polite">
            {total === 1 ? s.result : fill(s.results, { n: total })}
          </p>
          {(activeFilters > 0 || q) && (
            <button type="button" onClick={resetAll} className="text-sm font-medium text-accent hover:underline">
              {s.reset}
            </button>
          )}
        </div>

        {visible.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-line bg-surface-2 p-10 text-center">
            <p className="font-medium">{fill(s.noResults, { q })}</p>
            <p className="mx-auto mt-2 max-w-md text-sm text-muted">{s.noResultsText}</p>
            <Link href={s.contactHref} className="mt-4 inline-block text-sm font-medium text-accent hover:underline">
              {s.askUs}
            </Link>
          </div>
        ) : (
          visible.map((c) => (
            <section key={c.id} id={c.id} aria-labelledby={`cat-${c.id}`} className="mt-12 scroll-mt-40 first-of-type:mt-4">
              <div className="border-b border-ink pb-3">
                <h2 id={`cat-${c.id}`} className="text-2xl font-medium tracking-tight md:text-3xl">
                  {c.name} <span className="text-lg font-normal text-muted">({countIds(c.ranges.flatMap(itemsOf))})</span>
                </h2>
                <p className="mt-1 max-w-[70ch] text-base text-muted md:text-lg">{c.text}</p>
              </div>
              {c.ranges.map((r) => {
                const ids = itemsOf(r);
                const open = expanded.has(r.id);
                const hidden = previewing && !open ? Math.max(0, ids.length - RANGE_PREVIEW) : 0;
                // Cards past the preview stay in the page (for search engines) but are hidden.
                const shown = new Set(hidden ? ids.slice(0, RANGE_PREVIEW) : ids);
                return (
                  <div key={r.id} className="mt-8">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="text-xl font-medium md:text-2xl">{r.name}</h3>
                      <Link href={r.href} className="shrink-0 text-base text-muted hover:text-ink">
                        {s.rangePage}
                      </Link>
                    </div>
                    {view === "list" ? (
                      <div className="mt-2 border-t border-line">
                        <div className="hidden grid-cols-[64px_110px_minmax(0,1fr)_150px_110px_130px] gap-x-4 border-b border-line px-2 py-2 text-sm font-medium text-muted xl:grid">
                          <span />
                          <span>{s.colCode}</span>
                          <span>{s.colProduct}</span>
                          <span>{s.colSize}</span>
                          <span>{s.colSupplied}</span>
                          <span>{s.colFinishes}</span>
                        </div>
                        {ids.map((id) => (
                          <div key={id} className="contents">
                            {rows[id]}
                          </div>
                        ))}
                      </div>
                    ) : hidden ? (
                      // Preview: one flat grid of the first cards, so no group is left with a lone card.
                      <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4 min-[1800px]:grid-cols-6">
                        {ids.map((id, i) => (
                          <div key={id} className={i < RANGE_PREVIEW ? "contents" : i < RANGE_PREVIEW_WIDE ? "hidden xl:contents" : "hidden"}>
                            {cards[id]}
                          </div>
                        ))}
                      </div>
                    ) : (
                      r.groups.map((g) => {
                        const groupShown = g.items.filter((id) => shown.has(id));
                        return (
                          <div key={g.name || "all"} className={`mt-3 ${groupShown.length ? "" : "hidden"}`}>
                            {g.name && r.groups.length > 1 && <h4 className="mb-2 text-sm font-medium text-muted">{g.name}</h4>}
                            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4 min-[1800px]:grid-cols-6">
                              {g.items.map((id) => (
                                <div key={id} className={shown.has(id) ? "contents" : "hidden"}>
                                  {cards[id]}
                                </div>
                              ))}
                            </div>
                          </div>
                        );
                      })
                    )}
                    {previewing && (hidden > 0 || open) && (
                      <div className={`mt-4 flex justify-center ${!open && ids.length <= RANGE_PREVIEW_WIDE ? "xl:hidden" : ""}`}>
                        <button
                          type="button"
                          onClick={() =>
                            setExpanded((prev) => {
                              const next = new Set(prev);
                              if (open) next.delete(r.id);
                              else next.add(r.id);
                              return next;
                            })
                          }
                          className="rounded-full border border-ink px-5 py-2 text-sm font-medium transition-colors hover:bg-ink hover:text-white"
                        >
                          {open ? (
                            s.showLess
                          ) : (
                            <>
                              <span className="xl:hidden">{fill(s.showMore, { n: hidden })}</span>
                              <span className="hidden xl:inline">{fill(s.showMore, { n: ids.length - RANGE_PREVIEW_WIDE })}</span>
                            </>
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </section>
          ))
        )}
      </div>

      {drawer && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label={s.filters}>
          <button type="button" className="absolute inset-0 bg-black/40" aria-label={s.closeFilters} onClick={() => setDrawer(false)} />
          <div className="absolute inset-y-0 start-0 flex w-[min(88vw,360px)] flex-col bg-bg shadow-xl">
            <div className="flex items-center justify-between border-b border-line px-4 py-3">
              <p className="font-semibold">{s.filters}</p>
              <button type="button" onClick={() => setDrawer(false)} className="grid size-9 place-items-center rounded-full text-muted hover:text-ink" aria-label={s.closeFilters}>
                <X size={18} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-2 py-4">{panel}</div>
            <div className="flex gap-2 border-t border-line p-3">
              <button type="button" onClick={resetAll} className="h-11 rounded-full border border-line-strong px-4 text-sm">
                {s.reset}
              </button>
              <button type="button" onClick={() => setDrawer(false)} className="h-11 flex-1 rounded-full bg-ink text-sm font-medium text-white">
                {fill(s.showResults, { n: total })}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
