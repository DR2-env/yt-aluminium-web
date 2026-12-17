"use client";

import { useEffect, useRef } from "react";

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

// Trading resumes Monday 11 January 2027 (Sydney time); the notice hides itself from then on.
const ENDS = Date.parse("2027-01-11T00:00:00+11:00");
const SEEN_KEY = "yt-holiday-seen";

/**
 * Seasonal holiday notice, on every page under the header. The full notice pops up once per
 * visit (the first page a visitor opens) and stays until they press Close (Esc also closes it,
 * for keyboard users). After that a one-line strip with "See details" stays at the top.
 * After 11 January 2027 remove it from the layout, the `holiday` strings and the cookie note.
 */
export function HolidayNotice({ h }: { h: HolidayStrings }) {
  const ref = useRef<HTMLDialogElement>(null);
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (Date.now() >= ENDS) {
      if (wrap.current) wrap.current.hidden = true;
      return;
    }
    let seen = false;
    try {
      seen = window.sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {
      // storage blocked: show it once per page load instead
    }
    if (!seen && !ref.current?.open) ref.current?.showModal();
  }, []);

  const remember = () => {
    try {
      window.sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      // storage blocked
    }
  };

  const rows: [string, string, string?, string?][] = [
    [h.lastLabel, h.lastDate, h.lastNote, "bg-[#1f7a55]"],
    [h.closedLabel, h.closedDate, undefined, "bg-[#4f6bd8]"],
    [h.resumeLabel, h.resumeDate, undefined, "bg-[#8b5cf6]"],
  ];
  return (
    <div ref={wrap} data-holiday className="relative z-10">
      <div className="mx-auto max-w-[1280px] px-4 pt-3 md:px-8">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-2xl bg-white/45 px-4 py-2.5 shadow-[0_4px_20px_rgb(40_40_90/0.06)] backdrop-blur-md sm:rounded-full sm:py-2 sm:pe-2 sm:ps-5">
        <p className="flex-1 text-[15px] leading-snug text-ink">
          <span aria-hidden className="me-1.5">🎅</span>
          {h.summary}
        </p>
        <button
          type="button"
          onClick={() => ref.current?.showModal()}
          aria-haspopup="dialog"
          className="group inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink"
        >
          {h.details}
          <span aria-hidden className="transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100">→</span>
        </button>
      </div>
      </div>

      <dialog
        ref={ref}
        onClose={remember}
        aria-labelledby="holiday-title"
        className="m-auto w-[min(92vw,56rem)] rounded-2xl bg-transparent p-0 backdrop:bg-[#0b0d1a]/35 backdrop:backdrop-blur-sm"
      >
        <div className="relative overflow-hidden rounded-2xl bg-[#f6f6fd] bg-[radial-gradient(70%_120%_at_0%_0%,rgb(31_122_85/0.14),transparent_65%),radial-gradient(70%_120%_at_100%_100%,rgb(139_92_246/0.18),transparent_65%)] p-5 text-ink md:p-8">
          <h2 id="holiday-title" className="text-2xl font-semibold tracking-tight md:text-3xl">
            <span aria-hidden>🎄 </span>
            {h.title}
          </h2>
          {(h.greeting || h.intro) && (
            <p className="mt-2 max-w-[60ch] text-base leading-relaxed text-[#3a3f58]">
              {h.greeting} {h.intro}
            </p>
          )}
          <dl className="mt-4 grid gap-3 md:grid-cols-3">
            {rows.map(([label, date, note, dot]) => (
              <div key={label} className="rounded-xl bg-white/85 p-4">
                <dt className="flex items-center gap-2 text-sm text-[#6b7087]">
                  <span aria-hidden className={`size-2 rounded-full ${dot}`} />
                  {label}
                </dt>
                <dd className="mt-1 text-lg font-semibold leading-snug">{date}</dd>
                {note && <dd className="mt-1 text-sm text-[#3a3f58]">{note}</dd>}
              </div>
            ))}
          </dl>
          <p className="mt-5 text-base text-[#3a3f58]">
            {h.thanks} <span aria-hidden>🎅</span>
          </p>
          <form method="dialog" className="mt-6 flex justify-end">
            <button autoFocus className="inline-flex h-12 w-full items-center justify-center rounded-full bg-ink px-8 text-[15px] font-medium text-white hover:opacity-90 sm:w-auto">
              {h.close}
            </button>
          </form>
        </div>
      </dialog>
    </div>
  );
}
