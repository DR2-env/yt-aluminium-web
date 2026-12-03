import Link from "next/link";
import { isLightRender, productHref, resolveItem, type Product } from "@/lib/catalogue";
import { fmt, getDictionary, localePath, packLabel, tc, type Locale } from "@/i18n";
import { SIZES } from "@/data/sizes";
import { ProductVisual } from "./ProductVisual";
import { SwatchStrip } from "./SwatchStrip";

/** One line of the catalogue's list view: a compact row for customers who order by code. */
export function ProductRow({ product, lang }: { product: Product; lang: Locale }) {
  const d = getDictionary(lang);
  const item = resolveItem(product);
  const sizes = product.variants?.length ?? 0;
  // Only confirmed sizes: labelled on the price list sketch, or a size note. Unknown sizes stay blank.
  const size = item.dims ? `${item.dims[0]} × ${item.dims[1]} mm` : SIZES[product.id];
  const supplied = product.len === "Accessory" ? packLabel(lang, d, item) : tc(lang, product.len);
  return (
    <Link
      href={localePath(lang, productHref(product))}
      className="group grid grid-cols-[56px_1fr_auto] items-center gap-x-4 border-b border-line px-2 py-2 transition-colors hover:bg-surface xl:grid-cols-[64px_110px_minmax(0,1fr)_150px_110px_130px]"
    >
      <div className={`aspect-[4/3] rounded-sm p-1 ${isLightRender(product) ? "bg-tile-dark" : "bg-tile"}`}>
        <ProductVisual item={{ ...item, name: tc(lang, item.name) }} sizes="64px" alt="" />
      </div>
      <p className="hidden font-mono text-sm text-ink/75 xl:block" dir="ltr">
        {product.code}
        {sizes > 1 && <span className="block text-xs text-muted">{fmt(d.catalogue.sizes, { n: sizes })}</span>}
      </p>
      <div className="min-w-0">
        <p className="font-mono text-sm text-ink/75 xl:hidden" dir="ltr">{product.code}</p>
        <p className="truncate text-[15px] font-medium group-hover:text-accent">
          {tc(lang, product.name)}
          {product.tag === "New" && <span className="ms-2 rounded-sm bg-accent px-1.5 py-0.5 align-middle text-xs font-medium text-accent-ink">{d.catalogue.new}</span>}
        </p>
        {size && <p className="truncate text-sm text-muted xl:hidden" dir="ltr">{size}</p>}
      </div>
      <p className="hidden truncate text-sm text-muted xl:block" dir="ltr">{size}</p>
      <p className="hidden text-sm text-muted xl:block">{supplied}</p>
      <div className="justify-self-end xl:justify-self-start">
        <SwatchStrip fin={item.fin} lang={lang} standardLabel={d.catalogue.standardFinish} max={5} />
      </div>
    </Link>
  );
}
