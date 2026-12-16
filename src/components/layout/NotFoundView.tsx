"use client";

import { usePathname } from "next/navigation";
import { LinkButton } from "@/components/ui/Button";
import { LOCALES, localePath, type Locale } from "@/i18n/config";

export interface NotFoundStrings {
  title: string;
  text: string;
  search: string;
  contact: string;
}

// Reads the language from the address, since a not-found page gets no route params.
export function NotFoundView({ strings }: { strings: Record<Locale, NotFoundStrings> }) {
  const first = usePathname().split("/")[1];
  const lang = (LOCALES as readonly string[]).includes(first) ? (first as Locale) : "en";
  const s = strings[lang];
  return (
    <div className="mx-auto max-w-[1280px] px-4 py-24 md:px-8">
      <p className="font-mono text-sm text-muted">404</p>
      <h1 className="mt-2 text-3xl font-semibold md:text-4xl">{s.title}</h1>
      <p className="mt-3 max-w-[50ch] text-muted">{s.text}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <LinkButton href={localePath(lang, "/products")}>{s.search}</LinkButton>
        <LinkButton href={localePath(lang, "/contact")} variant="secondary">
          {s.contact}
        </LinkButton>
      </div>
    </div>
  );
}
