import React, { useEffect, useMemo, useRef, useState } from 'react';
import { StaggerText, DropIn } from './motion';

// Live GitHub streak from public, CORS-enabled sources, so no token is needed:
// daily counts from a mirror of the profile's contribution graph, and the join date from GitHub's own API.
// If the contributions can't be loaded, the whole section hides instead of showing broken numbers.
const CONTRIBUTIONS_API = 'https://github-contributions-api.jogruber.de/v4';
const USERS_API = 'https://api.github.com/users';

const LEVEL_COLORS = ['var(--ca-chrome)', '#c6ecd9', '#7fd3a8', '#34b97a', '#0f7a48'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// Card colours, after the classic GitHub streak card.
const CARD = {
  number: '#c8cdf6',
  label: '#9aa4e6',
  date: '#8d95c7',
  fire: '#ffa47a',
  divider: 'rgba(255,255,255,0.12)',
};

function utcDate(iso) {
  return new Date(`${iso}T00:00:00Z`);
}

function localToday() {
  const now = new Date();
  const pad = n => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

function formatDay(iso, withYear = true) {
  const d = utcDate(iso);
  return `${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}${withYear ? `, ${d.getUTCFullYear()}` : ''}`;
}

function formatRange(start, end, today) {
  if (!start) return '';
  const thisYear = today.slice(0, 4);
  const sameYear = start.slice(0, 4) === thisYear && end.slice(0, 4) === thisYear;
  if (start === end) return formatDay(start, !sameYear);
  return `${formatDay(start, !sameYear)} - ${formatDay(end, !sameYear)}`;
}

// days: every day up to today, oldest first.
export function summarise(days) {
  // Current streak: count back from today. A today with no contributions yet doesn't break it,
  // because the day isn't over.
  let current = 0;
  let currentStart = null;
  let currentEnd = null;
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].count > 0) {
      current++;
      currentStart = days[i].date;
      currentEnd = currentEnd || days[i].date;
    } else if (i === days.length - 1) {
      continue;
    } else {
      break;
    }
  }

  let longest = 0;
  let longestStart = null;
  let longestEnd = null;
  let run = 0;
  let runStart = null;
  for (const day of days) {
    if (day.count > 0) {
      if (run === 0) runStart = day.date;
      run++;
      if (run > longest) {
        longest = run;
        longestStart = runStart;
        longestEnd = day.date;
      }
    } else {
      run = 0;
    }
  }

  const total = days.reduce((sum, day) => sum + day.count, 0);
  const firstActive = days.find(day => day.count > 0)?.date || days[0]?.date;
  return { total, current, currentStart, currentEnd, longest, longestStart, longestEnd, firstActive };
}

function toWeeks(days) {
  // Columns are weeks starting on Sunday, like GitHub's own graph.
  const pad = utcDate(days[0].date).getUTCDay();
  const cells = [...Array(pad).fill(null), ...days];
  const weeks = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return weeks;
}

function Flame() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true">
      <path
        fill={CARD.fire}
        d="M12 2c.6 3.2-1 5-2.6 6.8C7.8 10.6 6.5 12.3 6.5 15a5.5 5.5 0 0 0 11 0c0-2.4-1.1-4.2-2.3-5.6-.2 1.4-.9 2.5-2 3 .4-2.2-.1-4.5-1.2-6.4C11.4 4.6 11.9 3.2 12 2Zm.2 11.2c1.6 1.3 2.3 2.4 2.3 3.6a2.5 2.5 0 0 1-5 0c0-1.3.9-2.4 2.7-3.6Z"
      />
    </svg>
  );
}

function Column({ value, label, range, accent = false, children }) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-7 text-center">
      {children || (
        <p className="text-5xl font-extrabold tabular-nums" style={{ color: CARD.number }}>
          {value}
        </p>
      )}
      <p
        className={`mt-3 text-lg ${accent ? 'font-bold' : ''}`}
        style={{ color: accent ? CARD.fire : CARD.label }}
      >
        {label}
      </p>
      <p className="mt-3 text-sm" style={{ color: CARD.date }}>
        {range}
      </p>
    </div>
  );
}

function StreakCard({ stats, joined, today }) {
  const totalRange = `${formatDay(joined)} - Present`;
  return (
    <div
      className="grid w-full max-w-3xl grid-cols-1 overflow-hidden rounded-xl border-2 border-[var(--ca-ink)] bg-[var(--ca-ink)] shadow-[5px_5px_0_var(--ca-orange)] sm:grid-cols-3"
      style={{ fontFamily: "'Segoe UI', Ubuntu, 'Helvetica Neue', Inter, sans-serif" }}
    >
      <Column value={stats.total.toLocaleString('en-US')} label="Total Contributions" range={totalRange} />

      <div className="border-y sm:border-x sm:border-y-0" style={{ borderColor: CARD.divider }}>
        <Column
          label="Current Streak"
          accent
          range={formatRange(stats.currentStart, stats.currentEnd, today) || 'Start one today'}
        >
          <div className="relative flex h-32 w-32 items-center justify-center">
            <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full" aria-hidden="true">
              {/* Ring with a gap at the top for the flame */}
              <circle
                cx="60"
                cy="60"
                r="52"
                fill="none"
                stroke={CARD.fire}
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 52 - 44} 44`}
                strokeDashoffset={-22}
                transform="rotate(-90 60 60)"
              />
            </svg>
            <span className="absolute -top-3 left-1/2 -translate-x-1/2">
              <Flame />
            </span>
            <span className="text-5xl font-extrabold tabular-nums" style={{ color: CARD.number }}>
              {stats.current}
            </span>
          </div>
        </Column>
      </div>

      <Column
        value={stats.longest}
        label="Longest Streak"
        range={formatRange(stats.longestStart, stats.longestEnd, today)}
      />
    </div>
  );
}

export default function GitHubStreak({ username = 'adeyanjufuhad' }) {
  const [days, setDays] = useState(null);
  const [joined, setJoined] = useState(null);
  const [failed, setFailed] = useState(false);
  const today = useMemo(localToday, []);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${CONTRIBUTIONS_API}/${username}`, { signal: controller.signal })
      .then(res => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
      .then(data => {
        const list = (data.contributions || [])
          .filter(day => day.date <= today)
          .sort((a, b) => (a.date < b.date ? -1 : 1));
        if (list.length === 0) throw new Error('empty');
        setDays(list);
      })
      .catch(err => {
        if (err.name !== 'AbortError') setFailed(true);
      });

    // The join date is a nice-to-have: without it, the range starts at the first active day.
    fetch(`${USERS_API}/${username}`, { signal: controller.signal })
      .then(res => (res.ok ? res.json() : null))
      .then(user => {
        if (user?.created_at) setJoined(user.created_at.slice(0, 10));
      })
      .catch(() => {});

    return () => controller.abort();
  }, [username, today]);

  const stats = useMemo(() => (days ? summarise(days) : null), [days]);
  const weeks = useMemo(() => (days ? toWeeks(days.slice(-365)) : []), [days]);
  const graphRef = useRef(null);

  // On narrow screens the graph scrolls sideways: start at the most recent weeks.
  useEffect(() => {
    if (graphRef.current) graphRef.current.scrollLeft = graphRef.current.scrollWidth;
  }, [weeks]);

  if (failed) return null;

  return (
    <section id="streak" className="ca-grid relative scroll-mt-24 border-t-2 border-[var(--ca-ink)] py-20 sm:py-28 overflow-hidden">
      <div className="mx-auto flex max-w-6xl flex-col items-center px-4 text-center">
        <div className="flex flex-col items-center">
          <p className="ca-hand text-2xl text-[var(--ca-ink)] sm:text-3xl">shipping every day</p>
          <svg viewBox="0 0 64 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="mt-1 h-3 w-20" aria-hidden="true">
            <path d="M3 4c18-3 40-3 58 0" />
            <path d="M9 9c14-2.5 32-2.5 46 0" />
          </svg>
        </div>

        <span className="mt-6 block text-center">
          <StaggerText
            text="GITHUB STREAK"
            className="ca-display text-center text-5xl leading-[0.92] tracking-tight text-[var(--ca-ink)] sm:text-7xl lg:text-8xl select-none"
            stagger={0.04}
            delay={0.05}
          />
        </span>

        <div className="mt-10 flex w-full justify-center" aria-live="polite">
          {stats ? (
            <DropIn className="flex w-full justify-center" rotate={-1} y={-18} delay={0.05}>
              <StreakCard stats={stats} joined={joined || stats.firstActive} today={today} />
            </DropIn>
          ) : (
            <div className="h-[230px] w-full max-w-3xl animate-pulse rounded-xl bg-[var(--ca-ink)]/80" />
          )}
        </div>

        {days && (
          <div className="mt-10 w-full max-w-4xl rounded-xl border-2 border-[var(--ca-ink)] bg-white p-4 text-left shadow-[3px_3px_0_var(--ca-ink)] sm:p-5">
            <div ref={graphRef} className="overflow-x-auto pb-1">
              <div className="inline-flex flex-col gap-1.5">
                <div className="flex gap-[3px]" aria-hidden="true">
                  {weeks.map((week, i) => {
                    const monthStart = week.find(d => d && utcDate(d.date).getUTCDate() === 1);
                    const label = monthStart ? MONTHS[utcDate(monthStart.date).getUTCMonth()] : '';
                    return (
                      <span key={i} className="ca-mono w-[11px] overflow-visible whitespace-nowrap text-[9px] uppercase text-[var(--ca-gray)]">
                        {label}
                      </span>
                    );
                  })}
                </div>
                <div className="flex gap-[3px]" role="img" aria-label="GitHub contributions over the last 12 months">
                  {weeks.map((week, i) => (
                    <div key={i} className="flex flex-col gap-[3px]">
                      {Array.from({ length: 7 }, (_, d) => {
                        const day = week[d];
                        if (!day) return <span key={d} className="h-[11px] w-[11px]" />;
                        return (
                          <span
                            key={d}
                            title={`${day.count} contribution${day.count === 1 ? '' : 's'} on ${formatDay(day.date)}`}
                            className="h-[11px] w-[11px] rounded-[3px] border border-[var(--ca-ink)]/10"
                            style={{ backgroundColor: LEVEL_COLORS[day.level] || LEVEL_COLORS[0] }}
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="ca-mono mt-3 flex items-center justify-end gap-1 text-[10px] uppercase text-[var(--ca-gray)]" aria-hidden="true">
              <span>Less</span>
              {LEVEL_COLORS.map(c => (
                <span key={c} className="h-[11px] w-[11px] rounded-[3px] border border-[var(--ca-ink)]/10" style={{ backgroundColor: c }} />
              ))}
              <span>More</span>
            </div>
          </div>
        )}

        <a
          href={`https://github.com/${username}`}
          target="_blank"
          rel="noopener noreferrer"
          className="ca-mono mt-8 inline-flex items-center gap-2 rounded-full border-2 border-[var(--ca-ink)] bg-white px-5 py-2 text-xs font-bold uppercase tracking-wider text-[var(--ca-ink)] shadow-[2px_2px_0_var(--ca-ink)] transition-transform hover:-translate-y-0.5 active:scale-95"
        >
          See it on GitHub ↗
        </a>
      </div>
    </section>
  );
}
