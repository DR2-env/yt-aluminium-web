import Link from "next/link";
import { isLightRender, productHref, resolveItem, type Product } from "@/lib/catalogue";
import { fmt, getDictionary, localePath, packLabel, tc, type Locale } from "@/i18n";
import { SIZES } from "@/data/sizes";
import { ProductVisual } from "./ProductVisual";
import { SwatchStrip } from "./SwatchStrip";

export function ProductCard({ product, lang }: { product: Product; lang: Locale }) {
  const d = getDictionary(lang);
  const item = resolveItem(product);
  const sizes = product.variants?.length ?? 0;
  // Only confirmed sizes: labelled on the price list sketch, or a size note. Unknown sizes stay blank.
  const size = item.dims ? `${item.dims[0]} × ${item.dims[1]} mm` : SIZES[product.id];
  const tag = product.tag === "New" ? d.catalogue.new : product.tag === "Special" ? d.catalogue.special : null;
  return (
    <Link
      href={localePath(lang, productHref(product))}
      data-reveal
      className="lift group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-card hover:border-line-strong"
    >
      <div className={`relative aspect-[4/3] overflow-hidden p-4 ${isLightRender(product) ? "bg-tile-dark" : "bg-tile"}`}>
        <ProductVisual item={{ ...item, name: tc(lang, item.name) }} />
        {tag && <span className="absolute start-3 top-3 rounded-full bg-accent px-2.5 py-0.5 text-xs font-medium text-accent-ink">{tag}</span>}
      </div>
      <div className="flex flex-1 flex-col gap-2 border-t border-line p-4">
        <div>
          <p className="font-mono text-sm text-ink/75 md:text-base" dir="ltr">{sizes ? fmt(d.catalogue.sizes, { n: sizes }) : product.code}</p>
          <h3 className="mt-0.5 text-base font-semibold leading-snug group-hover:text-accent md:text-xl">{tc(lang, product.name)}</h3>
          {size && (
            <p className="mt-0.5 text-sm text-muted md:text-base" dir="ltr">
              {size}
            </p>
          )}
        </div>
        {/* Wraps on narrow phone cards so the length drops under the swatches instead of clipping. */}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
          <SwatchStrip fin={item.fin} lang={lang} standardLabel={d.catalogue.standardFinish} max={5} />
          {/* "Accessory" says nothing useful, so show the pack size instead. */}
          <span className="shrink-0 whitespace-nowrap text-sm text-muted md:text-base">{product.len === "Accessory" ? packLabel(lang, d, item) : tc(lang, product.len)}</span>
        </div>
      </div>
    </Link>
  );
}
