import { ArrowUpRight, RefreshCw } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { COMPETITIVE_PROGRAMMING, PROFILE } from '../data/portfolio';
import {
  buildContributionWeeks,
  CODOLIO_VERIFIED_STATS,
  formatContributionDate,
  getMonthLabels,
  normalizeGitHubContributionsPayload,
  sliceContributionsByRange,
  summarizeContributions,
  type ContributionDay,
  type HeatmapRange,
} from '../utils/codingActivity';
import { CodolioLogo, GitHubLogo, HuggingFaceLogo } from './BrandLogos';

const CONTRIBUTIONS_ENDPOINT =
  'https://github-contributions-api.jogruber.de/v4/Laukikrathod2007?y=last';
const GITHUB_USER_ENDPOINT = 'https://api.github.com/users/Laukikrathod2007';

const LEVEL_COLOR_CLASSES: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: 'bg-[#E5E5E0] dark:bg-[#1E1E24] border-[#0E0E0F]/8 dark:border-[#EDEDEA]/8',
  1: 'bg-[#F4C2BD] dark:bg-[#4A1C1A] border-[#E82C20]/20 dark:border-[#FF3B2F]/25',
  2: 'bg-[#EC7D74] dark:bg-[#82251F] border-[#E82C20]/35 dark:border-[#FF3B2F]/40',
  3: 'bg-[#E82C20] dark:bg-[#C92D23] border-[#E82C20] dark:border-[#FF3B2F]',
  4: 'bg-[#9E160E] dark:bg-[#FF3B2F] border-[#9E160E] dark:border-[#FF3B2F]',
};

interface GitHubProfileStats {
  publicRepos: number | null;
  followers: number | null;
}

export function CodingActivityDiagram() {
  const [range, setRange] = useState<HeatmapRange>('52w');
  const [days, setDays] = useState<ContributionDay[]>([]);
  const [ghStats, setGhStats] = useState<GitHubProfileStats>({
    publicRepos: null,
    followers: null,
  });
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [inspectedDay, setInspectedDay] = useState<ContributionDay | null>(null);

  const loadLiveActivity = useCallback(async (signal?: AbortSignal) => {
    setStatus('loading');
    try {
      const [contribRes, userRes] = await Promise.allSettled([
        fetch(CONTRIBUTIONS_ENDPOINT, { signal }),
        fetch(GITHUB_USER_ENDPOINT, { signal }),
      ]);

      if (contribRes.status !== 'fulfilled' || !contribRes.value.ok) {
        throw new Error('Failed to fetch GitHub contribution heatmap');
      }

      const contribJson = await contribRes.value.json();
      const parsedDays = normalizeGitHubContributionsPayload(contribJson);
      if (parsedDays.length === 0) {
        throw new Error('GitHub contribution payload was empty');
      }

      let publicRepos: number | null = null;
      let followers: number | null = null;
      if (userRes.status === 'fulfilled' && userRes.value.ok) {
        const userJson = (await userRes.value.json()) as {
          public_repos?: unknown;
          followers?: unknown;
        };
        if (typeof userJson.public_repos === 'number') {
          publicRepos = userJson.public_repos;
        }
        if (typeof userJson.followers === 'number') {
          followers = userJson.followers;
        }
      }

      if (signal?.aborted) return;
      setDays(parsedDays);
      setGhStats({ publicRepos, followers });
      setStatus('ready');
    } catch {
      if (signal?.aborted) return;
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void loadLiveActivity(controller.signal);
    return () => controller.abort();
  }, [loadLiveActivity]);

  const rangedDays = useMemo(() => sliceContributionsByRange(days, range), [days, range]);
  const weeks = useMemo(() => buildContributionWeeks(rangedDays), [rangedDays]);
  const summary = useMemo(() => summarizeContributions(rangedDays), [rangedDays]);
  const monthLabels = useMemo(() => getMonthLabels(weeks), [weeks]);

  const activeHeadlineDay =
    inspectedDay ??
    (summary.maxDayDate
      ? rangedDays.find((d) => d.date === summary.maxDayDate) ?? null
      : null);

  return (
    <div
      data-testid="live-coding-heatmap"
      className="soft-card rounded-xl border border-[#0E0E0F]/14 dark:border-[#EDEDEA]/14 bg-[#F5F5F2] dark:bg-[#151518] overflow-hidden"
    >
      {/* Top Specimen Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0E0E0F]/10 dark:border-[#EDEDEA]/10 px-5 py-3.5 md:px-6">
        <div className="flex items-center gap-2.5 min-w-0">
          <GitHubLogo className="h-4 w-4 text-[#0E0E0F] dark:text-[#EDEDEA] shrink-0" />
          <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#0E0E0F] dark:text-[#EDEDEA] min-w-0">
            <span className="truncate">GitHub / Laukikrathod2007</span>
            <span className="text-[#0E0E0F]/25 dark:text-[#EDEDEA]/25" aria-hidden="true">
              ·
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#E82C20] dark:text-[#FF3B2F] shrink-0">
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full bg-current ${status === 'ready' ? 'animate-pulse' : 'opacity-50'}`}
              />
              {status === 'ready'
                ? 'Live API Feed'
                : status === 'loading'
                  ? 'Syncing…'
                  : 'Offline'}
            </span>
          </div>
        </div>

        <div
          role="group"
          aria-label="Contribution heatmap timeframe"
          className="inline-flex items-center gap-0.5 p-1 rounded-lg bg-[#EDEDEA]/70 dark:bg-[#0A0A0B] border border-[#0E0E0F]/10 dark:border-[#EDEDEA]/10"
        >
          {(
            [
              ['12w', '12W'],
              ['26w', '26W'],
              ['52w', '52W'],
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
        {status === 'loading' && (
          <div className="space-y-4" aria-busy="true" aria-label="Loading live GitHub contributions">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-px rounded-lg overflow-hidden border border-[#0E0E0F]/10 dark:border-[#EDEDEA]/10">
              {[0, 1, 2, 3].map((slot) => (
                <div
                  key={slot}
                  className="h-16 bg-[#EDEDEA] dark:bg-[#1B1B20] animate-pulse"
                />
              ))}
            </div>
            <div className="h-[116px] rounded-lg border border-[#0E0E0F]/8 dark:border-[#EDEDEA]/8 bg-[#EDEDEA] dark:bg-[#1B1B20] animate-pulse" />
          </div>
        )}

        {status === 'error' && (
          <div className="rounded-lg border border-[#E82C20]/30 dark:border-[#FF3B2F]/35 bg-[#FFFFFF] dark:bg-[#101012] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-mono font-semibold text-[#E82C20] dark:text-[#FF3B2F]">
                Live GitHub feed temporarily unreachable
              </p>
              <p className="text-xs text-[#525256] dark:text-[#A1A1A6]">
                Direct profile data cannot be reached right now — zero synthetic squares are shown. Retry or open the live GitHub and Codolio profiles directly.
              </p>
            </div>
            <button
              type="button"
              onClick={() => void loadLiveActivity()}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#0E0E0F] dark:bg-[#EDEDEA] px-3.5 py-2 text-xs font-mono font-semibold text-[#EDEDEA] dark:text-[#0E0E0F] hover:bg-[#E82C20] dark:hover:bg-[#FF3B2F] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Retry Live Fetch</span>
            </button>
          </div>
        )}

        {status === 'ready' && (
          <>
            {/* Hairline-Divided Telemetry Bar (Zero nested card clutter or wrapping labels) */}
            <div className="grid grid-cols-2 gap-y-5 sm:grid-cols-4 sm:divide-x divide-[#0E0E0F]/10 dark:divide-[#EDEDEA]/10 [&>div]:px-0 sm:[&>div]:px-5 sm:[&>div:first-child]:pl-0">
              <div className="py-0.5">
                <div className="text-[10px] font-mono uppercase tracking-wider text-[#525256] dark:text-[#A1A1A6] whitespace-nowrap">
                  {range.toUpperCase()} Commits
                </div>
                <div
                  data-testid="heatmap-total"
                  className="mt-1.5 font-display text-2xl font-bold text-[#0E0E0F] dark:text-[#EDEDEA] tabular-nums"
                >
                  {summary.totalContributions}
                </div>
              </div>

              <div className="py-0.5">
                <div className="text-[10px] font-mono uppercase tracking-wider text-[#525256] dark:text-[#A1A1A6] whitespace-nowrap">
                  Active Days
                </div>
                <div className="mt-1.5 font-display text-2xl font-bold text-[#0E0E0F] dark:text-[#EDEDEA] tabular-nums">
                  {summary.activeDays}
                  <span className="text-xs font-mono font-normal text-[#737378] ml-1">
                    / {summary.rangeDays}
                  </span>
                </div>
              </div>

              <div className="py-0.5">
                <div className="text-[10px] font-mono uppercase tracking-wider text-[#525256] dark:text-[#A1A1A6] whitespace-nowrap">
                  Longest Streak
                </div>
                <div className="mt-1.5 font-display text-2xl font-bold text-[#E82C20] dark:text-[#FF3B2F] tabular-nums">
                  {summary.longestStreak} d
                </div>
              </div>

              <div className="py-0.5">
                <div className="text-[10px] font-mono uppercase tracking-wider text-[#525256] dark:text-[#A1A1A6] whitespace-nowrap">
                  {ghStats.publicRepos !== null ? 'Public Repos' : 'Peak Day'}
                </div>
                <div className="mt-1.5 font-display text-2xl font-bold text-[#0E0E0F] dark:text-[#EDEDEA] tabular-nums">
                  {ghStats.publicRepos !== null ? ghStats.publicRepos : summary.maxDayCount}
                </div>
              </div>
            </div>

            {/* Responsive Contribution Matrix — Scales Smoothly Edge-to-Edge Without Scrollbars */}
            <div className="space-y-3 border-t border-[#0E0E0F]/10 dark:border-[#EDEDEA]/10 pt-5">
              <div className="w-full overflow-hidden">
                {/* Month Labels aligned by percentage across visible week columns */}
                <div className="relative h-4 mb-1.5 ml-4 sm:ml-7 text-[9px] sm:text-[10px] font-mono text-[#737378] dark:text-[#8E8E93]">
                  {monthLabels.map((m, idx) => (
                    <span
                      key={`${m.weekIndex}-${m.label}`}
                      className={`absolute top-0 whitespace-nowrap ${
                        idx % 2 === 1 && range === '52w' ? 'hidden sm:inline' : ''
                      }`}
                      style={{
                        left: `${(m.weekIndex / Math.max(weeks.length, 1)) * 100}%`,
                      }}
                    >
                      {m.label}
                    </span>
                  ))}
                </div>

                {/* Weekday Axis + Responsive Weekly Columns */}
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
                    aria-label="Live GitHub daily contribution heatmap"
                    data-testid="heatmap-grid"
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
                              data-testid="heatmap-cell"
                              onMouseEnter={() => setInspectedDay(day)}
                              onFocus={() => setInspectedDay(day)}
                              onClick={() => setInspectedDay(day)}
                              aria-label={`${formatContributionDate(day.date)}: ${day.count} ${
                                day.count === 1 ? 'contribution' : 'contributions'
                              }`}
                              title={`${formatContributionDate(day.date)} · ${day.count} ${
                                day.count === 1 ? 'contribution' : 'contributions'
                              }`}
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

              {/* Inspected Day Readout + Intensity Key */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2.5 border-t border-[#0E0E0F]/8 dark:border-[#EDEDEA]/8 text-[11px] font-mono">
                <div
                  data-testid="heatmap-readout"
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
                        {activeHeadlineDay.count}{' '}
                        {activeHeadlineDay.count === 1 ? 'contribution' : 'contributions'}
                      </span>
                    </>
                  ) : (
                    <span>Hover or tap any day square to inspect daily commit activity</span>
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
          </>
        )}

        {/* Connected Profiles Bar: Hairline 3-column strip */}
        <div className="-mx-5 -mb-5 md:-mx-6 md:-mb-6 grid grid-cols-1 sm:grid-cols-3 border-t border-[#0E0E0F]/10 dark:border-[#EDEDEA]/10 divide-y sm:divide-y-0 sm:divide-x divide-[#0E0E0F]/10 dark:divide-[#EDEDEA]/10">
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center justify-between gap-2 px-5 py-3.5 md:px-6 hover:bg-[#0E0E0F]/[0.03] dark:hover:bg-[#EDEDEA]/[0.03] transition-colors"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <GitHubLogo className="h-4 w-4 text-[#0E0E0F] dark:text-[#EDEDEA] shrink-0" />
              <div className="min-w-0">
                <div className="text-[11px] font-mono font-semibold text-[#0E0E0F] dark:text-[#EDEDEA] whitespace-nowrap">
                  GitHub {ghStats.publicRepos !== null ? `(${ghStats.publicRepos})` : ''}
                </div>
                <div className="text-[10px] font-mono text-[#525256] dark:text-[#A1A1A6] truncate">
                  @Laukikrathod2007
                </div>
              </div>
            </div>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#737378] group-hover:text-[#E82C20] dark:group-hover:text-[#FF3B2F] shrink-0" aria-hidden="true" />
          </a>

          <a
            href={PROFILE.links.codolio}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center justify-between gap-2 px-5 py-3.5 md:px-6 hover:bg-[#0E0E0F]/[0.03] dark:hover:bg-[#EDEDEA]/[0.03] transition-colors"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <CodolioLogo className="h-4 w-4 shrink-0" />
              <div className="min-w-0">
                <div className="text-[11px] font-mono font-semibold text-[#0E0E0F] dark:text-[#EDEDEA] whitespace-nowrap tabular-nums">
                  Codolio ({CODOLIO_VERIFIED_STATS.questionsSolved})
                </div>
                <div className="text-[10px] font-mono text-[#525256] dark:text-[#A1A1A6] truncate tabular-nums">
                  Legend007 · #{COMPETITIVE_PROGRAMMING.icpcRank}
                </div>
              </div>
            </div>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#737378] group-hover:text-[#E82C20] dark:group-hover:text-[#FF3B2F] shrink-0" aria-hidden="true" />
          </a>

          <a
            href={PROFILE.links.huggingface}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center justify-between gap-2 px-5 py-3.5 md:px-6 hover:bg-[#0E0E0F]/[0.03] dark:hover:bg-[#EDEDEA]/[0.03] transition-colors"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <HuggingFaceLogo className="h-4 w-4 shrink-0" />
              <div className="min-w-0">
                <div className="text-[11px] font-mono font-semibold text-[#0E0E0F] dark:text-[#EDEDEA] whitespace-nowrap">
                  Hugging Face
                </div>
                <div className="text-[10px] font-mono text-[#525256] dark:text-[#A1A1A6] truncate">
                  @Laukik007
                </div>
              </div>
            </div>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#737378] group-hover:text-[#E82C20] dark:group-hover:text-[#FF3B2F] shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
