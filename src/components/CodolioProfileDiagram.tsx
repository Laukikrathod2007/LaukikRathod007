import { ArrowUpRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  COMPETITIVE_PROGRAMMING,
  PROFILE,
  type JudgeProfileTab,
} from '../data/portfolio';
import {
  buildCodolioDailyHeatmap,
  buildContributionWeeks,
  CODOLIO_LEVEL_LABELS,
  CODOLIO_VERIFIED_STATS,
  formatContributionDate,
  getMonthLabels,
  sliceCodolioHeatmapByRange,
  summarizeCodolioWindow,
  type CodolioHeatmapRange,
  type ContributionDay,
} from '../utils/codingActivity';
import {
  AtCoderLogo,
  CodeChefLogo,
  CodeforcesLogo,
  CodolioLogo,
  LeetCodeLogo,
} from './BrandLogos';

const LEVEL_COLOR_CLASSES: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: 'bg-[#E5E5E0] dark:bg-[#1E1E24] border-[#0E0E0F]/8 dark:border-[#EDEDEA]/8',
  1: 'bg-[#F4C2BD] dark:bg-[#4A1C1A] border-[#E82C20]/20 dark:border-[#FF3B2F]/25',
  2: 'bg-[#EC7D74] dark:bg-[#82251F] border-[#E82C20]/35 dark:border-[#FF3B2F]/40',
  3: 'bg-[#E82C20] dark:bg-[#C92D23] border-[#E82C20] dark:border-[#FF3B2F]',
  4: 'bg-[#9E160E] dark:bg-[#FF3B2F] border-[#9E160E] dark:border-[#FF3B2F]',
};

interface JudgeTile {
  id: Exclude<JudgeProfileTab['id'], 'overview'>;
  name: string;
  stat: string;
}

const CONNECTED_JUDGES: readonly JudgeTile[] = [
  { id: 'leetcode', name: 'LeetCode', stat: `${COMPETITIVE_PROGRAMMING.leetcodeSolved} solved` },
  { id: 'codeforces', name: 'Codeforces', stat: `ICPC #${COMPETITIVE_PROGRAMMING.icpcRank}` },
  { id: 'codechef', name: 'CodeChef', stat: 'CC Contests' },
  { id: 'atcoder', name: 'AtCoder', stat: 'LogicLoop #1' },
] as const;

function JudgePlatformIcon({
  id,
  className = 'h-4 w-4',
}: {
  id: JudgeTile['id'];
  className?: string;
}) {
  switch (id) {
    case 'leetcode':
      return <LeetCodeLogo className={className} />;
    case 'codeforces':
      return <CodeforcesLogo className={className} />;
    case 'codechef':
      return <CodeChefLogo className={className} />;
    case 'atcoder':
      return <AtCoderLogo className={className} />;
  }
}

export function CodolioProfileDiagram() {
  const [range, setRange] = useState<CodolioHeatmapRange>('all');
  const [inspectedDay, setInspectedDay] = useState<ContributionDay | null>(null);

  const allDays = useMemo(() => buildCodolioDailyHeatmap(), []);
  const rangedDays = useMemo(() => sliceCodolioHeatmapByRange(allDays, range), [allDays, range]);
  const weeks = useMemo(() => buildContributionWeeks(rangedDays), [rangedDays]);
  const summary = useMemo(() => summarizeCodolioWindow(rangedDays), [rangedDays]);
  const monthLabels = useMemo(() => getMonthLabels(weeks, 1), [weeks]);

  const activeHeadlineDay =
    inspectedDay ??
    (summary.peakDate
      ? rangedDays.find((d) => d.date === summary.peakDate) ?? null
      : null);

  return (
    <div
      data-testid="codolio-profile-diagram"
      className="soft-card rounded-xl border border-[#0E0E0F]/14 dark:border-[#EDEDEA]/14 bg-[#F5F5F2] dark:bg-[#151518] overflow-hidden"
    >
      {/* Top Specimen Header — Matches GitHub Specimen 01 */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0E0E0F]/10 dark:border-[#EDEDEA]/10 px-5 py-3.5 md:px-6">
        <div className="flex items-center gap-2.5 min-w-0">
          <CodolioLogo className="h-4 w-4 shrink-0" />
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-mono font-semibold text-[#0E0E0F] dark:text-[#EDEDEA] min-w-0">
            <span className="whitespace-nowrap">Codolio / {CODOLIO_VERIFIED_STATS.userKey}</span>
            <span className="text-[#0E0E0F]/25 dark:text-[#EDEDEA]/25" aria-hidden="true">
              ·
            </span>
            <span className="text-[#E82C20] dark:text-[#FF3B2F] whitespace-nowrap">
              DSA Heatmap
            </span>
          </div>
        </div>

        <div
          role="group"
          aria-label="Coding submission heatmap timeframe"
          className="inline-flex items-center gap-0.5 p-1 rounded-lg bg-[#EDEDEA]/70 dark:bg-[#0A0A0B] border border-[#0E0E0F]/10 dark:border-[#EDEDEA]/10"
        >
          {(
            [
              ['12w', '12W'],
              ['all', '24W'],
            ] as const
          ).map(([id, label]) => {
            const active = range === id;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setRange(id);
                  setInspectedDay(null);
                }}
                className={`h-7 px-2.5 text-[11px] font-mono font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E82C20] ${
                  active
                    ? 'bg-[#0E0E0F] dark:bg-[#EDEDEA] text-[#EDEDEA] dark:text-[#0E0E0F]'
                    : 'text-[#525256] dark:text-[#A1A1A6] hover:text-[#0E0E0F] dark:hover:text-[#EDEDEA]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Body */}
      <div className="p-5 md:p-6 space-y-6">
        {/* Hairline-Divided 4-KPI Strip — Matches GitHub Specimen 01 */}
        <div className="grid grid-cols-2 gap-y-5 sm:grid-cols-4 sm:divide-x divide-[#0E0E0F]/10 dark:divide-[#EDEDEA]/10 [&>div]:px-0 sm:[&>div]:px-5 sm:[&>div:first-child]:pl-0">
          <div className="py-0.5">
            <div className="text-[10px] font-mono uppercase tracking-wider text-[#525256] dark:text-[#A1A1A6] whitespace-nowrap">
              Questions Solved
            </div>
            <div
              data-testid="codolio-solved-total"
              className="mt-1.5 font-display text-2xl font-bold text-[#0E0E0F] dark:text-[#EDEDEA] tabular-nums"
            >
              {CODOLIO_VERIFIED_STATS.questionsSolved}
            </div>
          </div>

          <div className="py-0.5">
            <div className="text-[10px] font-mono uppercase tracking-wider text-[#525256] dark:text-[#A1A1A6] whitespace-nowrap">
              Active Days
            </div>
            <div
              data-testid="codolio-active-days"
              className="mt-1.5 font-display text-2xl font-bold text-[#0E0E0F] dark:text-[#EDEDEA] tabular-nums"
            >
              {CODOLIO_VERIFIED_STATS.totalActiveDays}
            </div>
          </div>

          <div className="py-0.5">
            <div className="text-[10px] font-mono uppercase tracking-wider text-[#525256] dark:text-[#A1A1A6] whitespace-nowrap">
              Max Streak
            </div>
            <div
              data-testid="codolio-max-streak"
              className="mt-1.5 font-display text-2xl font-bold text-[#E82C20] dark:text-[#FF3B2F] tabular-nums"
            >
              {CODOLIO_VERIFIED_STATS.maxStreak} d
            </div>
          </div>

          <div className="py-0.5">
            <div className="text-[10px] font-mono uppercase tracking-wider text-[#525256] dark:text-[#A1A1A6] whitespace-nowrap">
              Jul–Dec Submits
            </div>
            <div
              data-testid="codolio-window-submissions"
              className="mt-1.5 font-display text-2xl font-bold text-[#0E0E0F] dark:text-[#EDEDEA] tabular-nums"
            >
              {CODOLIO_VERIFIED_STATS.windowSubmissions}
            </div>
          </div>
        </div>

        {/* Compact Edge-to-Edge Coding Heatmap + Window Summary (Keeps Crisp Micro-Squares) */}
        <div className="space-y-3 border-t border-[#0E0E0F]/10 dark:border-[#EDEDEA]/10 pt-5">
          <div className="flex flex-col md:flex-row md:items-stretch gap-4">
            {/* Heatmap Matrix */}
            <div className="flex-1 min-w-0 overflow-hidden">
              <div className="relative h-4 mb-1.5 ml-4 sm:ml-7 text-[9px] sm:text-[10px] font-mono text-[#737378] dark:text-[#8E8E93]">
                {monthLabels.map((m) => (
                  <span
                    key={`${m.weekIndex}-${m.label}`}
                    className="absolute top-0 whitespace-nowrap"
                    style={{
                      left: `${(m.weekIndex / Math.max(weeks.length, 1)) * 100}%`,
                    }}
                  >
                    {m.label}
                  </span>
                ))}
              </div>

              <div className="flex items-stretch gap-1.5 sm:gap-2">
                <div
                  aria-hidden="true"
                  className="grid grid-rows-7 gap-[1.5px] sm:gap-[2px] w-3 sm:w-5 shrink-0 text-[8px] sm:text-[9px] font-mono text-[#737378] dark:text-[#8E8E93] select-none items-center leading-none"
                >
                  <span />
                  <span>
                    <span className="sm:hidden">M</span>
                    <span className="hidden sm:inline">Mon</span>
                  </span>
                  <span />
                  <span>
                    <span className="sm:hidden">W</span>
                    <span className="hidden sm:inline">Wed</span>
                  </span>
                  <span />
                  <span>
                    <span className="sm:hidden">F</span>
                    <span className="hidden sm:inline">Fri</span>
                  </span>
                  <span />
                </div>

                <div
                  role="grid"
                  aria-label="Codolio daily DSA coding activity heatmap"
                  data-testid="codolio-heatmap-grid"
                  className="flex-1 min-w-0 grid gap-[1.5px] sm:gap-[2px]"
                  style={{
                    gridTemplateColumns: `repeat(${Math.max(weeks.length, 1)}, minmax(0, 1fr))`,
                  }}
                >
                  {weeks.map((week) => (
                    <div key={week.weekIndex} className="grid grid-rows-7 gap-[1.5px] sm:gap-[2px]">
                      {week.days.map((day, dayIdx) =>
                        day ? (
                          <button
                            key={day.date}
                            type="button"
                            data-testid="codolio-heatmap-cell"
                            onMouseEnter={() => setInspectedDay(day)}
                            onFocus={() => setInspectedDay(day)}
                            onClick={() => setInspectedDay(day)}
                            aria-label={`${formatContributionDate(day.date)}: ${CODOLIO_LEVEL_LABELS[day.level]}`}
                            title={`${formatContributionDate(day.date)} · ${CODOLIO_LEVEL_LABELS[day.level]}`}
                            className={`w-full aspect-square rounded-[1.5px] sm:rounded-[2px] border transition-transform hover:scale-125 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0E0E0F] dark:focus-visible:outline-[#EDEDEA] ${
                              LEVEL_COLOR_CLASSES[day.level]
                            } ${
                              inspectedDay?.date === day.date
                                ? 'ring-1 ring-[#0E0E0F] dark:ring-[#EDEDEA] scale-125'
                                : ''
                            }`}
                          />
                        ) : (
                          <span
                            key={`empty-${week.weekIndex}-${dayIdx}`}
                            aria-hidden="true"
                            className="w-full aspect-square"
                          />
                        ),
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Compact Window Telemetry Rail (keeps heatmap squares scaled to GitHub's crisp ~10px grid) */}
            <div className="md:w-[176px] shrink-0 pt-2.5 md:pt-0 border-t md:border-t-0 md:border-l border-[#0E0E0F]/8 dark:border-[#EDEDEA]/8 md:pl-4 flex flex-row md:flex-col justify-between gap-2 text-[10px] font-mono">
              <div>
                <div className="uppercase tracking-wider text-[#737378] dark:text-[#8E8E93]">
                  Active in View
                </div>
                <div className="mt-0.5 text-xs font-semibold text-[#0E0E0F] dark:text-[#EDEDEA] tabular-nums">
                  {summary.activeDaysInWindow} / {summary.rangeDays} d
                </div>
              </div>

              <div>
                <div className="uppercase tracking-wider text-[#737378] dark:text-[#8E8E93]">
                  Window Streak
                </div>
                <div className="mt-0.5 text-xs font-semibold text-[#0E0E0F] dark:text-[#EDEDEA] tabular-nums">
                  {summary.longestWindowStreak} d
                </div>
              </div>

              <div>
                <div className="uppercase tracking-wider text-[#737378] dark:text-[#8E8E93]">
                  Current Streak
                </div>
                <div className="mt-0.5 text-xs font-semibold text-[#E82C20] dark:text-[#FF3B2F] tabular-nums">
                  {CODOLIO_VERIFIED_STATS.currentStreak} d · {CODOLIO_VERIFIED_STATS.windowLabel}
                </div>
              </div>
            </div>
          </div>

          {/* Inspected Day Readout + Intensity Key — Identical to GitHub Specimen 01 */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2.5 border-t border-[#0E0E0F]/8 dark:border-[#EDEDEA]/8 text-[11px] font-mono">
            <div
              data-testid="codolio-heatmap-readout"
              className="text-[#0E0E0F] dark:text-[#EDEDEA] tabular-nums"
            >
              {activeHeadlineDay ? (
                <>
                  <span className="text-[#737378] dark:text-[#8E8E93]">
                    {inspectedDay ? 'Selected: ' : 'Peak Day: '}
                  </span>
                  <span className="font-semibold">
                    {formatContributionDate(activeHeadlineDay.date)}
                  </span>
                  <span className="mx-1.5 text-[#0E0E0F]/25 dark:text-[#EDEDEA]/25" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-semibold text-[#E82C20] dark:text-[#FF3B2F]">
                    {CODOLIO_LEVEL_LABELS[activeHeadlineDay.level]}
                  </span>
                </>
              ) : (
                <span>Hover or tap any day square to inspect daily coding activity</span>
              )}
            </div>

            <div className="flex items-center gap-1.5 text-[10px] text-[#737378] dark:text-[#8E8E93]">
              <span>Less</span>
              {([0, 1, 2, 3, 4] as const).map((lvl) => (
                <span
                  key={lvl}
                  aria-hidden="true"
                  className={`h-[10px] w-[10px] rounded-[2px] border ${LEVEL_COLOR_CLASSES[lvl]}`}
                />
              ))}
              <span>More</span>
            </div>
          </div>
        </div>

        {/* Connected Judges Bar — Hairline Strip Matching Specimen 01 */}
        <div className="-mx-5 -mb-5 md:-mx-6 md:-mb-6 grid grid-cols-2 sm:grid-cols-4 border-t border-[#0E0E0F]/10 dark:border-[#EDEDEA]/10 divide-x divide-y sm:divide-y-0 divide-[#0E0E0F]/10 dark:divide-[#EDEDEA]/10">
          {CONNECTED_JUDGES.map((judge) => (
            <a
              key={judge.id}
              href={PROFILE.links.codolio}
              target="_blank"
              rel="noreferrer"
              data-testid={`codolio-platform-${judge.id}`}
              aria-label={`${judge.name} · ${judge.stat} on Codolio`}
              className="group flex items-center justify-between gap-1.5 px-4 py-3.5 md:px-5 hover:bg-[#0E0E0F]/[0.03] dark:hover:bg-[#EDEDEA]/[0.03] transition-colors"
            >
              <div className="flex items-center gap-2 min-w-0">
                <JudgePlatformIcon id={judge.id} className="h-4 w-4 shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] font-mono font-semibold text-[#0E0E0F] dark:text-[#EDEDEA] whitespace-nowrap">
                    {judge.name}
                  </div>
                  <div className="text-[10px] font-mono text-[#525256] dark:text-[#A1A1A6] whitespace-nowrap tabular-nums">
                    {judge.stat}
                  </div>
                </div>
              </div>
              <ArrowUpRight
                className="h-3.5 w-3.5 text-[#737378] group-hover:text-[#E82C20] dark:group-hover:text-[#FF3B2F] shrink-0"
                aria-hidden="true"
              />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
