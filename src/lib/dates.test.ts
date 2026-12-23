import { describe, expect, test } from "vitest";
import { currentMonth, formatDay, parseMonth, toMonthIndex } from "./dates";

describe("parseMonth", () => {
  test("reads resume-style dates", () => {
    expect(parseMonth("Jun 2025")).toEqual({ year: 2025, month: 6 });
    expect(parseMonth(" Jan 2028 ")).toEqual({ year: 2028, month: 1 });
  });

  test("throws on typos, so bad content fails the build", () => {
    for (const bad of ["June 2025", "jun 2025", "Jnu 2025", "2025-06", ""]) {
      expect(() => parseMonth(bad), bad).toThrow(/Expected a date like/);
    }
  });
});

test("month indexes subtract to months between", () => {
  expect(toMonthIndex({ year: 2026, month: 3 }) - toMonthIndex({ year: 2025, month: 12 })).toBe(3);
  expect(currentMonth(new Date("2026-12-23T12:00:00Z"))).toEqual({ year: 2026, month: 12 });
});

describe("formatDay", () => {
  const now = new Date("2026-12-23T12:00:00Z");

  test("leaves out the year in the current year", () => {
    expect(formatDay(new Date("2026-12-20T00:00:00Z"), now)).toBe("Dec 20");
  });

  test("adds the year otherwise", () => {
    expect(formatDay(new Date("2025-03-01T00:00:00Z"), now)).toBe("Mar 1, 2025");
  });

  test("formats in UTC, so midnight UTC never becomes the day before", () => {
    // A YAML/filename date is midnight UTC; local time west of UTC would say Dec 19.
    expect(formatDay(new Date("2026-12-20T00:00:00Z"), now)).toBe("Dec 20");
    expect(formatDay(new Date("2026-12-20T23:59:59Z"), now)).toBe("Dec 20");
  });
});
