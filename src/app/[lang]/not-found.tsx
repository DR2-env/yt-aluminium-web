import { NotFoundView, type NotFoundStrings } from "@/components/layout/NotFoundView";
import { LOCALES, getDictionary, type Locale } from "@/i18n";

// Rendered for unknown product codes and paths, in the language of the address.
export default function NotFound() {
  const strings = Object.fromEntries(
    LOCALES.map((l) => {
      const d = getDictionary(l);
      return [l, { ...d.notFound, contact: d.nav.contact }];
    }),
  ) as Record<Locale, NotFoundStrings>;
  return <NotFoundView strings={strings} />;
}
