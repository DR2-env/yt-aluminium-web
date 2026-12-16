import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LegalPage } from "@/components/layout/LegalPage";
import { getDictionary, isLocale, localePath } from "@/i18n";
import { LEGAL } from "@/i18n/legal";
import { alternatesFor } from "@/i18n/metadata";
import { QUOTE_ENABLED } from "@/lib/features";

export async function generateMetadata({ params }: PageProps<"/[lang]/cookies">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return {
    title: getDictionary(lang).cookiesPage.title,
    description: LEGAL[lang].cookies.description,
    alternates: alternatesFor(lang, "/cookies"),
  };
}

// The text in every language lives in src/i18n/legal.tsx. It mirrors the storage keys in quote-store.ts, quote-draft.ts, HolidayNotice.tsx and LanguageSuggest.tsx.
const UPDATED = "2026-12-16";

export default async function CookiesPage({ params }: PageProps<"/[lang]/cookies">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = getDictionary(lang);
  const sections = LEGAL[lang].cookies.sections({
    quote: QUOTE_ENABLED,
    L: (path, text) => <Link href={localePath(lang, path)}>{text}</Link>,
  });
  return <LegalPage lang={lang} title={d.cookiesPage.title} englishNote={d.cookiesPage.englishNote} updated={UPDATED} updatedLabel={LEGAL[lang].updated} sections={sections} />;
}
