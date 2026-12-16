import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LegalPage } from "@/components/layout/LegalPage";
import { getDictionary, isLocale, localePath } from "@/i18n";
import { LEGAL } from "@/i18n/legal";
import { alternatesFor } from "@/i18n/metadata";
import { QUOTE_ENABLED } from "@/lib/features";

export async function generateMetadata({ params }: PageProps<"/[lang]/terms">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return {
    title: getDictionary(lang).termsPage.title,
    description: LEGAL[lang].terms.description,
    alternates: alternatesFor(lang, "/terms"),
  };
}

// The text in every language lives in src/i18n/legal.tsx. Terms for using the website only, not terms of sale. Have a lawyer review changes.
const UPDATED = "2026-12-16";

export default async function TermsPage({ params }: PageProps<"/[lang]/terms">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = getDictionary(lang);
  const sections = LEGAL[lang].terms.sections({
    quote: QUOTE_ENABLED,
    L: (path, text) => <Link href={localePath(lang, path)}>{text}</Link>,
  });
  return <LegalPage lang={lang} title={d.termsPage.title} englishNote={d.termsPage.englishNote} updated={UPDATED} updatedLabel={LEGAL[lang].updated} sections={sections} />;
}
