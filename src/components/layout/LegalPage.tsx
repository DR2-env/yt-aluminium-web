import type { ReactNode } from "react";
import { LOCALE_META, fmt, type Locale } from "@/i18n";

export type LegalSection = [title: string, paragraphs: ReactNode[]];

interface Props {
  lang: Locale;
  title: string;
  /** Shown on translated pages: the English wording prevails. */
  englishNote?: string;
  /** ISO date, shown in the page language. */
  updated: string;
  /** "Last updated {date}" in the page language. */
  updatedLabel: string;
  sections: LegalSection[];
}

// Shared layout for the privacy, cookie and terms pages.
export function LegalPage({ lang, title, englishNote, updated, updatedLabel, sections }: Props) {
  const date = new Intl.DateTimeFormat(LOCALE_META[lang].htmlLang, { day: "numeric", month: "long", year: "numeric", timeZone: "Australia/Sydney" }).format(new Date(`${updated}T12:00:00+11:00`));
  return (
    <div className="mx-auto max-w-[860px] px-4 pb-20 pt-12 md:px-8 md:pt-16">
      <h1 className="display text-5xl md:text-6xl">{title}</h1>
      {englishNote && <p className="mt-4 text-muted">{englishNote}</p>}
      <article className="mt-10 space-y-10">
        <p className="eyebrow text-muted">{fmt(updatedLabel, { date })}</p>
        {sections.map(([heading, paras]) => (
          <section key={heading}>
            <h2 className="text-2xl font-light">{heading}</h2>
            <div className="mt-3 space-y-3 leading-relaxed text-muted [&_a]:text-ink [&_a]:underline [&_a]:underline-offset-4">
              {paras.map((t, i) => (
                <p key={i}>{t}</p>
              ))}
            </div>
          </section>
        ))}
      </article>
    </div>
  );
}
