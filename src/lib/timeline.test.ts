import { expect, test } from "vitest";
import { getTimeline } from "./timeline";

// A fixed "now", so the test doesn't change with the calendar.
const entries = getTimeline(new Date("2026-12-15T12:00:00Z"));
const now = 2026 * 12 + 11; // Dec 2026 as a month index

test("entries with timeline: false never reach the page", () => {
  expect(entries.map((e) => e.label).join(" ")).not.toMatch(/National Grid/);
});

test("ongoing entries end at now and say so", () => {
  const cmu = entries.find((e) => e.label.startsWith("Carnegie Mellon"));
  expect(cmu).toMatchObject({ ongoing: true, end: now, years: "2026 – now", track: "long", kind: "education" });
});

test("finished entries keep their real end", () => {
  const amazon = entries.find((e) => e.label === "Amazon");
  expect(amazon).toMatchObject({ ongoing: false, end: 2025 * 12 + 8, years: "2025", track: "short" });
});

test("newest first, every entry within the past", () => {
  for (let i = 1; i < entries.length; i++) {
    expect(entries[i - 1].end).toBeGreaterThanOrEqual(entries[i].end);
  }
  for (const e of entries) expect(e.end).toBeLessThanOrEqual(now);
});
