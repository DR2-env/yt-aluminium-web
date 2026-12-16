import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LegalPage } from "@/components/layout/LegalPage";
import { getDictionary, isLocale, localePath } from "@/i18n";
import { LEGAL } from "@/i18n/legal";
import { alternatesFor } from "@/i18n/metadata";
import { QUOTE_ENABLED } from "@/lib/features";

export async function generateMetadata({ params }: PageProps<"/[lang]/privacy">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return {
    title: getDictionary(lang).privacyPage.title,
    description: LEGAL[lang].privacy.description,
    alternates: alternatesFor(lang, "/privacy"),
  };
}

// The text in every language lives in src/i18n/legal.tsx. Update it whenever the site starts collecting data another way.
const UPDATED = "2026-12-16";

export default async function PrivacyPage({ params }: PageProps<"/[lang]/privacy">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = getDictionary(lang);
  const sections = LEGAL[lang].privacy.sections({
    quote: QUOTE_ENABLED,
    L: (path, text) => <Link href={localePath(lang, path)}>{text}</Link>,
  });
  return <LegalPage lang={lang} title={d.privacyPage.title} englishNote={d.privacyPage.englishNote} updated={UPDATED} updatedLabel={LEGAL[lang].updated} sections={sections} />;
}
