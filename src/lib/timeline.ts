import { experience } from "@/content/experience";
import { education } from "@/content/profile";
import type { Track } from "@/content/types";
import { currentMonth, parseMonth, toMonthIndex } from "./dates";

export type TimelineEntry = {
  /** Full name and role, for the screen-reader list. */
  label: string;
  detail: string;
  /** What the drawing shows: `timelineLabel`/`timelineDetail` from the content, or the full ones. */
  shortLabel: string;
  shortDetail: string;
  /** Shown as written, e.g. "2023 – 2026" or "2026 – now". */
  years: string;
  /** Month indexes (see toMonthIndex); `end` is clamped to the current month. */
  start: number;
  end: number;
  ongoing: boolean;
  track: Track;
  kind: "education" | "industry" | "research";
};

function yearsLabel(start: number, end: number, ongoing: boolean): string {
  const from = Math.floor(start / 12);
  const to = Math.floor(end / 12);
  if (ongoing) return `${from} – now`;
  return from === to ? String(from) : `${from} – ${to}`;
}

function entry(
  base: Omit<TimelineEntry, "start" | "end" | "ongoing" | "years">,
  startText: string,
  endText: string,
  now: number,
): TimelineEntry {
  const start = toMonthIndex(parseMonth(startText));
  const plannedEnd = toMonthIndex(parseMonth(endText));
  const ongoing = plannedEnd > now;
  const end = Math.min(plannedEnd, now);
  return { ...base, start, end, ongoing, years: yearsLabel(start, end, ongoing) };
}

/**
 * Education and experience merged into one list for the home-page timeline, newest first.
 * Entries with `timeline: false` are dropped here, on the server at build time, so they
 * never reach the page's HTML or data.
 */
export function getTimeline(nowDate?: Date): TimelineEntry[] {
  const now = toMonthIndex(currentMonth(nowDate));
  const fromEducation = education
    .filter((e) => e.timeline !== false)
    .map((e) =>
      entry(
        {
          label: e.institution,
          detail: e.qualification,
          shortLabel: e.timelineLabel ?? e.institution,
          shortDetail: e.timelineDetail ?? e.qualification,
          track: e.track,
          kind: "education",
        },
        e.start,
        e.end,
        now,
      ),
    );
  const fromExperience = experience
    .filter((e) => e.timeline !== false)
    .map((e) =>
      entry(
        {
          label: e.organisation,
          detail: e.role,
          shortLabel: e.timelineLabel ?? e.organisation,
          shortDetail: e.timelineDetail ?? e.role,
          track: e.track,
          kind: e.kind,
        },
        e.start,
        e.end,
        now,
      ),
    );
  return [...fromEducation, ...fromExperience].sort((a, b) => b.end - a.end || b.start - a.start);
}
