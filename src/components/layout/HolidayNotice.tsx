"use client";

import { useRef } from "react";

export type HolidayStrings = {
  title: string;
  greeting: string;
  intro: string;
  lastLabel: string;
  lastDate: string;
  lastNote: string;
  closedLabel: string;
  closedDate: string;
  resumeLabel: string;
  resumeDate: string;
  thanks: string;
  summary: string;
  details: string;
  close: string;
};

/**
 * Seasonal: a one-line holiday strip on the hero. "See details" opens the full notice in a
 * popup that stays until the visitor presses Close (Esc also closes it, for keyboard users).
 * After 11 January 2027 remove this component from the home page and the `holiday` strings.
 */
export function HolidayNotice({ h }: { h: HolidayStrings }) {
  const ref = useRef<HTMLDialogElement>(null);
  const rows: [string, string, string?, string?][] = [
    [h.lastLabel, h.lastDate, h.lastNote, "bg-[#1f7a55]"],
    [h.closedLabel, h.closedDate, undefined, "bg-[#4f6bd8]"],
    [h.resumeLabel, h.resumeDate, undefined, "bg-[#8b5cf6]"],
  ];
  return (
    <>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-2xl bg-white/45 px-4 py-2.5 shadow-[0_4px_20px_rgb(40_40_90/0.06)] backdrop-blur-md sm:rounded-full sm:py-2 sm:pe-2 sm:ps-5">
        <p className="flex-1 text-[15px] leading-snug text-ink">
          <span aria-hidden className="me-1.5">🎅</span>
          {h.summary}
        </p>
        <button
          type="button"
          onClick={() => ref.current?.showModal()}
          aria-haspopup="dialog"
          className="inline-flex h-10 shrink-0 items-center rounded-full bg-ink px-4 text-sm font-medium text-white transition-opacity hover:opacity-90"
        >
          {h.details}
        </button>
      </div>

      <dialog
        ref={ref}
        aria-labelledby="holiday-title"
        className="m-auto w-[min(92vw,56rem)] rounded-2xl bg-transparent p-0 backdrop:bg-[#0b0d1a]/35 backdrop:backdrop-blur-sm"
      >
        <div className="relative overflow-hidden rounded-2xl bg-[#f6f6fd] bg-[radial-gradient(70%_120%_at_0%_0%,rgb(31_122_85/0.14),transparent_65%),radial-gradient(70%_120%_at_100%_100%,rgb(139_92_246/0.18),transparent_65%)] p-5 text-ink md:p-8">
          <h2 id="holiday-title" className="display text-3xl md:text-5xl">
            <span aria-hidden>🎄 </span>
            {h.title}
          </h2>
          <p className="mt-2 max-w-[60ch] text-[15px] leading-relaxed text-[#3a3f58] md:text-lg">
            {h.greeting} {h.intro}
          </p>
          <dl className="mt-5 grid gap-3 md:grid-cols-3">
            {rows.map(([label, date, note, dot]) => (
              <div key={label} className="rounded-xl bg-white/85 p-4">
                <dt className="flex items-center gap-2 text-[13px] font-semibold text-[#6b7087]">
                  <span aria-hidden className={`size-2 rounded-full ${dot}`} />
                  {label}
                </dt>
                <dd className="mt-1.5 text-lg font-medium leading-snug md:text-xl">{date}</dd>
                {note && <dd className="mt-1.5 text-sm text-muted">{note}</dd>}
              </div>
            ))}
          </dl>
          <p className="mt-4 text-[15px] text-[#3a3f58] md:text-base">
            {h.thanks} <span aria-hidden>🎅</span>
          </p>
          <form method="dialog" className="mt-6 flex justify-end">
            <button autoFocus className="inline-flex h-12 w-full items-center justify-center rounded-full bg-ink px-8 text-[15px] font-medium text-white hover:opacity-90 sm:w-auto">
              {h.close}
            </button>
          </form>
        </div>
      </dialog>
    </>
  );
}
