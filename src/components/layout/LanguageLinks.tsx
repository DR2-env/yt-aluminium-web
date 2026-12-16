"use client";

import Link, { useLinkStatus } from "next/link";
import { usePathname } from "next/navigation";
import { LOCALES, LOCALE_META, localePath, stripLocale, type Locale } from "@/i18n/config";

/** Dims and pulses the tapped language until the new page arrives, so the tap feels answered. */
function Label({ text }: { text: string }) {
  const { pending } = useLinkStatus();
  return <span className={pending ? "animate-pulse opacity-60" : undefined}>{text}</span>;
}

/** The four languages as short, plain links (no dropdown), each in its own script. */
export function LanguageLinks({ lang, label, className = "", compact = false }: { lang: Locale; label: string; className?: string; compact?: boolean }) {
  const base = stripLocale(usePathname());
  const remember = () => {
    // A deliberate choice: stop suggesting another language.
    try {
      window.localStorage.setItem("yt-lang-suggest-dismissed", "1");
    } catch {
      // storage blocked
    }
  };
  return (
    <nav aria-label={label} className={`flex items-center ${className}`}>
      {LOCALES.map((l, i) => (
        <Link
          key={l}
          href={localePath(l, base)}
          hrefLang={LOCALE_META[l].htmlLang}
          lang={LOCALE_META[l].htmlLang}
          title={LOCALE_META[l].label}
          onClick={remember}
          aria-current={l === lang ? "true" : undefined}
          className={`inline-flex items-center ${compact ? "min-h-11 min-w-8 justify-center px-1 text-xs sm:px-2" : "min-h-11 px-2 text-sm"} transition-colors ${i > 0 && !compact ? "border-s border-line-strong" : ""} ${l === lang ? "font-semibold text-ink" : "text-muted hover:text-ink"}`}
        >
          <Label text={LOCALE_META[l].short} />
        </Link>
      ))}
    </nav>
  );
}
