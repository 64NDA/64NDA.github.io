import { currentMonth, toMonthIndex } from "@/lib/dates";
import { getTimeline, type TimelineEntry } from "@/lib/timeline";

// Two-track timeline for the home sidebar (Figma "Home v2 · dark", "Timeline graph").
// A server component: positions are worked out at build time and written as inline styles,
// so the page ships no JavaScript for it. Time runs downwards: "now" at the top.

const PX_PER_MONTH = 10; // 120px per year
const NOW_Y = 16; // room above "now" for the ongoing caps
const MIN_BAR = 12; // keeps one-month entries visible
const TRACK_X = { long: 42, short: 58 } as const;
const LABEL_X = 78;
const LABEL_H = 42; // two lines of text-small
const LABEL_GAP = 4;

const BAR_COLOUR: Record<TimelineEntry["kind"], string> = {
  education: "bg-highlight",
  industry: "bg-accent",
  research: "border-[1.5px] border-accent",
};

/** Pixel positions for every bar, label and gridline. `now` is a month index. */
function layout(entries: TimelineEntry[], now: number) {
  const y = (month: number) => NOW_Y + (now - month) * PX_PER_MONTH;

  // Bars top to bottom; each label pushed down if it would overlap the one above.
  const placed = [];
  let labelBottom = -Infinity;
  for (const e of [...entries].sort((a, b) => b.end - a.end)) {
    const top = y(e.end);
    const height = Math.max(y(e.start) - top, MIN_BAR);
    const labelTop = Math.max(top - 4, labelBottom + LABEL_GAP);
    labelBottom = labelTop + LABEL_H;
    placed.push({ e, top, height, labelTop });
  }

  // A gridline at the start of every year the timeline reaches back into.
  const oldest = Math.min(...entries.map((e) => e.start));
  const years = [];
  for (let year = Math.floor(now / 12); year * 12 >= oldest; year--) {
    years.push({ year, top: y(year * 12) });
  }

  const height = Math.max(...placed.map((p) => Math.max(p.top + p.height, p.labelTop + LABEL_H))) + 8;
  return { placed, years, height };
}

export function Timeline() {
  const nowDate = new Date();
  const entries = getTimeline(nowDate); // newest first
  const { placed, years, height } = layout(entries, toMonthIndex(currentMonth(nowDate)));

  return (
    <section aria-labelledby="timeline-heading">
      <h2 id="timeline-heading" className="font-mono text-small uppercase text-muted">
        Timeline
      </h2>

      {/* For screen readers; the drawing below is decorative. */}
      <ol className="sr-only">
        {entries.map((e) => (
          <li key={`${e.label}-${e.start}`}>
            {e.label}, {e.detail}, {e.years}
          </li>
        ))}
      </ol>

      <div aria-hidden className="relative mt-2 font-mono text-small text-muted" style={{ height }}>
        <span className="absolute left-1 text-highlight" style={{ top: NOW_Y - 10.5 }}>
          now
        </span>

        {years.map(({ year, top }) => (
          <div key={year}>
            <span className="absolute left-1" style={{ top: top - 10.5 }}>
              {year}
            </span>
            <div className="absolute right-0 left-9 h-px bg-border" style={{ top }} />
          </div>
        ))}

        {placed.map(({ e, top, height, labelTop }) => (
          <div key={`${e.label}-${e.start}`}>
            {e.ongoing && (
              <div
                className={`absolute w-2 rounded-full opacity-40 ${BAR_COLOUR[e.kind]}`}
                style={{ left: TRACK_X[e.track], top: NOW_Y - 16, height: 14 }}
              />
            )}
            {e.track === "short" && (
              // Branch from the long track to the short one.
              <div className="absolute h-[1.5px] w-2.5 bg-border" style={{ left: 49, top: top + 5 }} />
            )}
            <div
              className={`absolute w-2 rounded-full ${BAR_COLOUR[e.kind]}`}
              style={{ left: TRACK_X[e.track], top, height }}
            />
            <div className="absolute right-0 font-sans" style={{ left: LABEL_X, top: labelTop }}>
              <p className="truncate text-foreground">{e.shortLabel}</p>
              <p className="truncate">
                {e.shortDetail} · {e.years}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
