import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CatalogueBrowser, type BrowserCategory, type BrowserEntry } from "@/components/catalogue/CatalogueBrowser";
import { ProductCard } from "@/components/catalogue/ProductCard";
import { ProductRow } from "@/components/catalogue/ProductRow";
import { CATEGORIES, CODE_COUNT, PRODUCTS, getRange, productsInRange, rangeHref, type Product, type Range } from "@/lib/catalogue";
import { SITE } from "@/lib/site";
import { QUOTE_ENABLED } from "@/lib/features";
import { FINISHES } from "@/lib/finishes";
import { finishName, fmt, getDictionary, isLocale, localePath, tc } from "@/i18n";
import { alternatesFor } from "@/i18n/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/products">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDictionary(lang);
  return { title: d.meta.productsTitle, description: d.meta.productsDescription, alternates: alternatesFor(lang, "/products") };
}

// "NA" (no finish) and "RB" (rubber) are not colours a customer would filter by.
const productFinishes = (p: Product) =>
  [...new Set([...p.fin, ...(p.variants ?? []).flatMap((v) => v.fin ?? [])])].filter((f) => f !== "NA" && f !== "RB");

export default async function ProductsPage({ params }: PageProps<"/[lang]/products">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = getDictionary(lang);
  const products = Object.values(PRODUCTS);
  const entries: BrowserEntry[] = products.map((p) => ({
    id: p.id,
    tag: p.tag,
    fin: productFinishes(p),
    text: [p.code, p.id, p.name, tc(lang, p.name), p.grp ?? "", tc(lang, p.grp), ...(p.variants ?? []).flatMap((v) => [v.code, v.label])].join(" ").toLowerCase(),
  }));
  // Five categories > ranges > the price list's own groups (frames, beads, hinges...).
  const categories: BrowserCategory[] = CATEGORIES.map((c, i) => ({
    id: c.id,
    name: d.home.groups[i]?.title ?? c.id,
    text: d.home.groups[i]?.text ?? "",
    ranges: c.ranges
      .map((id) => getRange(id))
      .filter((r): r is Range => Boolean(r))
      .map((r) => {
        const groups: { name: string; items: string[] }[] = [];
        for (const p of productsInRange(r)) {
          const name = p.grp ? tc(lang, p.grp) : "";
          const g = groups.find((x) => x.name === name);
          if (g) g.items.push(p.id);
          else groups.push({ name, items: [p.id] });
        }
        return { id: r.id, name: tc(lang, r.name), href: localePath(lang, rangeHref(r)), groups };
      }),
  }));
  const cards = Object.fromEntries(products.map((p) => [p.id, <ProductCard key={p.id} product={p} lang={lang} />]));
  const rows = Object.fromEntries(products.map((p) => [p.id, <ProductRow key={p.id} product={p} lang={lang} />]));
  // Colour filter options: every finish at least one product comes in, in the house order.
  const used = new Set(entries.flatMap((e) => e.fin));
  const finishes = Object.keys(FINISHES)
    .filter((code) => used.has(code))
    .map((code) => ({ code, name: finishName(lang, code) }));

  return (
    <div data-wide className="mx-auto max-w-[1920px] px-4 pb-20 pt-10 md:px-8 md:pt-12">
      <h1 className="text-3xl font-semibold md:text-5xl">{d.meta.productsTitle}</h1>
      <p className="mt-3 max-w-[65ch] text-lg text-muted md:text-xl">{fmt(QUOTE_ENABLED ? d.catalogue.intro : d.catalogue.introNoQuote, { codes: CODE_COUNT, products: products.length })}</p>
      <div className="mt-6">
        <Suspense fallback={<div className="h-[60vh] rounded-md bg-surface-2" />}>
          <CatalogueBrowser
            categories={categories}
            entries={entries}
            cards={cards}
            rows={rows}
            finishes={finishes}
            s={{
              searchLabel: d.catalogue.searchLabel,
              searchPlaceholder: d.catalogue.searchPlaceholder,
              clearSearch: d.catalogue.clearSearch,
              all: d.catalogue.all,
              new: d.catalogue.new,
              results: d.catalogue.results,
              result: d.catalogue.result,
              noResults: d.catalogue.noResults,
              noResultsText: d.catalogue.noResultsText,
              askUs: d.catalogue.askUs,
              rangePage: d.catalogue.rangePage,
              contactHref: localePath(lang, "/contact"),
              filters: d.catalogue.filters,
              category: d.catalogue.category,
              finish: d.catalogue.finish,
              reset: d.catalogue.reset,
              allProducts: d.catalogue.allProducts,
              showMore: d.catalogue.showMore,
              showLess: d.catalogue.showLess,
              gridView: d.catalogue.gridView,
              listView: d.catalogue.listView,
              colCode: d.catalogue.colCode,
              colProduct: d.catalogue.colProduct,
              colSize: d.catalogue.colSize,
              colSupplied: d.catalogue.colSupplied,
              colFinishes: d.catalogue.colFinishes,
              showResults: d.catalogue.showResults,
              closeFilters: d.catalogue.closeFilters,
            }}
          />
        </Suspense>
      </div>
      <p className="sr-only">{SITE.name}</p>
    </div>
  );
}
