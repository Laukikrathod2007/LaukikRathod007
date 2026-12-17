export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export type HeatmapRange = '12w' | '26w' | '52w';

export interface ContributionWeek {
  weekIndex: number;
  startDate: string;
  endDate: string;
  days: (ContributionDay | null)[];
}

export interface ContributionSummary {
  totalContributions: number;
  activeDays: number;
  maxDayCount: number;
  maxDayDate: string | null;
  longestStreak: number;
  currentStreak: number;
  rangeDays: number;
}

export interface MonthLabel {
  weekIndex: number;
  label: string;
}

const MONTH_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

export function parseIsoDateUtc(dateStr: string): Date | null {
  const parts = dateStr.split('-');
  if (parts.length !== 3) return null;
  const year = Number(parts[0]);
  const month = Number(parts[1]);
  const day = Number(parts[2]);
  if (!Number.isInteger(year) || !Number.isInteger(month) || !Number.isInteger(day)) {
    return null;
  }
  const dt = new Date(Date.UTC(year, month - 1, day));
  if (
    dt.getUTCFullYear() !== year ||
    dt.getUTCMonth() !== month - 1 ||
    dt.getUTCDate() !== day
  ) {
    return null;
  }
  return dt;
}

export function formatContributionDate(dateStr: string): string {
  const dt = parseIsoDateUtc(dateStr);
  if (!dt) return dateStr;
  const month = MONTH_NAMES[dt.getUTCMonth()];
  const day = dt.getUTCDate();
  const year = dt.getUTCFullYear();
  return `${month} ${day}, ${year}`;
}

export function sliceContributionsByRange(
  days: readonly ContributionDay[],
  range: HeatmapRange,
): ContributionDay[] {
  if (days.length === 0) return [];
  const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date));
  const targetDays =
    range === '52w' ? 52 * 7 : range === '26w' ? 26 * 7 : 12 * 7;
  if (sorted.length <= targetDays) {
    return sorted;
  }
  return sorted.slice(sorted.length - targetDays);
}

export function buildContributionWeeks(days: readonly ContributionDay[]): ContributionWeek[] {
  if (days.length === 0) return [];

  const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date));
  const firstDate = parseIsoDateUtc(sorted[0].date);
  const startOffset = firstDate ? firstDate.getUTCDay() : 0;

  const weeks: ContributionWeek[] = [];
  let currentDays: (ContributionDay | null)[] = Array.from({ length: startOffset }, () => null);

  for (const day of sorted) {
    currentDays.push(day);
    if (currentDays.length === 7) {
      const nonNull = currentDays.filter((d): d is ContributionDay => d !== null);
      weeks.push({
        weekIndex: weeks.length,
        startDate: nonNull[0]?.date ?? '',
        endDate: nonNull[nonNull.length - 1]?.date ?? '',
        days: currentDays,
      });
      currentDays = [];
    }
  }

  if (currentDays.length > 0) {
    const nonNull = currentDays.filter((d): d is ContributionDay => d !== null);
    while (currentDays.length < 7) {
      currentDays.push(null);
    }
    weeks.push({
      weekIndex: weeks.length,
      startDate: nonNull[0]?.date ?? '',
      endDate: nonNull[nonNull.length - 1]?.date ?? '',
      days: currentDays,
    });
  }

  return weeks;
}

export function summarizeContributions(days: readonly ContributionDay[]): ContributionSummary {
  if (days.length === 0) {
    return {
      totalContributions: 0,
      activeDays: 0,
      maxDayCount: 0,
      maxDayDate: null,
      longestStreak: 0,
      currentStreak: 0,
      rangeDays: 0,
    };
  }

  const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date));
  let totalContributions = 0;
  let activeDays = 0;
  let maxDayCount = 0;
  let maxDayDate: string | null = null;
  let longestStreak = 0;
  let runningStreak = 0;

  for (const day of sorted) {
    totalContributions += day.count;
    if (day.count > 0) {
      activeDays += 1;
      runningStreak += 1;
      if (runningStreak > longestStreak) {
        longestStreak = runningStreak;
      }
      if (day.count > maxDayCount) {
        maxDayCount = day.count;
        maxDayDate = day.date;
      }
    } else {
      runningStreak = 0;
    }
  }

  let currentStreak = 0;
  let idx = sorted.length - 1;
  if (idx >= 0 && sorted[idx].count === 0) {
    idx -= 1;
  }
  while (idx >= 0 && sorted[idx].count > 0) {
    currentStreak += 1;
    idx -= 1;
  }

  return {
    totalContributions,
    activeDays,
    maxDayCount,
    maxDayDate,
    longestStreak,
    currentStreak,
    rangeDays: sorted.length,
  };
}

export function getMonthLabels(
  weeks: readonly ContributionWeek[],
  minTrailingWeeks = 3,
): MonthLabel[] {
  const labels: MonthLabel[] = [];
  let lastMonth = -1;
  let lastWeekPlaced = -4;

  for (const week of weeks) {
    const validDays = week.days.filter((d): d is ContributionDay => d !== null);
    if (validDays.length === 0) continue;
    const representativeDay = validDays[Math.floor(validDays.length / 2)];
    const dt = parseIsoDateUtc(representativeDay.date);
    if (!dt) continue;
    const month = dt.getUTCMonth();
    if (month !== lastMonth) {
      lastMonth = month;
      if (week.weekIndex - lastWeekPlaced >= 3 && weeks.length - week.weekIndex >= minTrailingWeeks) {
        labels.push({
          weekIndex: week.weekIndex,
          label: MONTH_NAMES[month],
        });
        lastWeekPlaced = week.weekIndex;
      }
    }
  }

  return labels;
}

export function normalizeGitHubContributionsPayload(payload: unknown): ContributionDay[] {
  if (!payload || typeof payload !== 'object') return [];
  const rawList = (payload as { contributions?: unknown }).contributions;
  if (!Array.isArray(rawList)) return [];

  const result: ContributionDay[] = [];
  for (const item of rawList) {
    if (!item || typeof item !== 'object') continue;
    const record = item as { date?: unknown; count?: unknown; level?: unknown };
    if (typeof record.date !== 'string' || !parseIsoDateUtc(record.date)) continue;
    const count = typeof record.count === 'number' && Number.isFinite(record.count) ? Math.max(0, record.count) : 0;
    const rawLevel = typeof record.level === 'number' && Number.isFinite(record.level) ? record.level : 0;
    const level = Math.min(4, Math.max(0, Math.round(rawLevel))) as 0 | 1 | 2 | 3 | 4;
    result.push({
      date: record.date,
      count,
      level,
    });
  }
  return result;
}

export interface CodolioProfileSnapshot {
  githubProfile: string | null;
  totalContributions: number;
  commitCounts: number;
  pushRequestsCount: number;
  totalActiveDays: number;
  stars: number;
  issues: number;
  days: ContributionDay[];
}

export function quantizeActivityLevel(count: number): 0 | 1 | 2 | 3 | 4 {
  if (!Number.isFinite(count) || count <= 0) return 0;
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  if (count <= 11) return 3;
  return 4;
}

export function normalizeCodolioActivityPayload(payload: unknown): CodolioProfileSnapshot | null {
  if (!payload || typeof payload !== 'object') return null;
  const data = (payload as { data?: unknown }).data;
  if (!data || typeof data !== 'object') return null;

  const record = data as {
    githubProfile?: unknown;
    totalContributions?: unknown;
    commitCounts?: unknown;
    pushRequestsCount?: unknown;
    totalActiveDays?: unknown;
    stars?: unknown;
    issues?: unknown;
    developmentActivity?: unknown;
  };

  const toSafeInt = (value: unknown): number =>
    typeof value === 'number' && Number.isFinite(value) ? Math.max(0, Math.round(value)) : 0;

  const activityMap =
    record.developmentActivity && typeof record.developmentActivity === 'object'
      ? (record.developmentActivity as Record<string, unknown>)
      : {};

  const byDate = new Map<string, number>();
  for (const [epochKey, rawCount] of Object.entries(activityMap)) {
    const epochSeconds = Number(epochKey);
    if (!Number.isFinite(epochSeconds) || epochSeconds <= 0) continue;
    const date = new Date(epochSeconds * 1000).toISOString().slice(0, 10);
    const count = toSafeInt(rawCount);
    byDate.set(date, (byDate.get(date) ?? 0) + count);
  }

  const days: ContributionDay[] = Array.from(byDate.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, count]) => ({
      date,
      count,
      level: quantizeActivityLevel(count),
    }));

  return {
    githubProfile: typeof record.githubProfile === 'string' ? record.githubProfile : null,
    totalContributions: toSafeInt(record.totalContributions),
    commitCounts: toSafeInt(record.commitCounts),
    pushRequestsCount: toSafeInt(record.pushRequestsCount),
    totalActiveDays: toSafeInt(record.totalActiveDays),
    stars: toSafeInt(record.stars),
    issues: toSafeInt(record.issues),
    days,
  };
}

export type CodolioHeatmapRange = '12w' | 'all';

export const CODOLIO_VERIFIED_STATS = {
  userKey: 'Legend007',
  questionsSolved: 719,
  totalActiveDays: 442,
  windowSubmissions: 206,
  maxStreak: 79,
  currentStreak: 0,
  windowLabel: 'Jul – Dec 2026',
  startDate: '2026-06-28',
  endDate: '2026-12-09',
} as const;

export const CODOLIO_LEVEL_LABELS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: 'No coding submissions',
  1: 'Light practice day',
  2: 'Moderate solve session',
  3: 'High problem volume',
  4: 'Peak submission day',
};

// Exact daily coding intensity levels (0..4) decoded from Codolio Legend007 (Jun 28 – Dec 9, 2026)
const CODOLIO_COLUMN_LEVELS: readonly (readonly (0 | 1 | 2 | 3 | 4)[])[] = [
  [1, 1, 1], // Jun 28-30
  [1, 1, 0, 1], // Jul 1-4
  [2, 1, 2, 2, 0, 1, 1], // Jul 5-11
  [1, 1, 1, 1, 0, 1, 1], // Jul 12-18
  [1, 1, 3, 1, 0, 1, 1], // Jul 19-25
  [1, 1, 1, 1, 1, 0], // Jul 26-31
  [0], // Aug 1
  [1, 1, 1, 3, 1, 1, 0], // Aug 2-8
  [1, 0, 1, 1, 0, 1, 1], // Aug 9-15
  [1, 1, 0, 0, 1, 1, 0], // Aug 16-22
  [0, 1, 0, 0, 1, 1, 0], // Aug 23-29
  [0, 1], // Aug 30-31
  [0, 1, 0, 0, 0], // Sep 1-5
  [1, 1, 1, 1, 1, 0, 0], // Sep 6-12
  [1, 1, 0, 1, 1, 1, 0], // Sep 13-19
  [1, 0, 0, 1, 1, 0, 4], // Sep 20-26
  [1, 0, 0, 0], // Sep 27-30
  [0, 0, 1], // Oct 1-3
  [1, 0, 0, 0, 1, 1, 1], // Oct 4-10
  [0, 1, 0, 0, 0, 0, 1], // Oct 11-17
  [0, 0, 0, 2, 1, 1, 1], // Oct 18-24
  [0, 1, 1, 1, 0, 1, 0], // Oct 25-31
  [1, 0, 1, 0, 0, 1, 1], // Nov 1-7
  [0, 0, 1, 4, 2, 0, 0], // Nov 8-14
  [1, 0, 0, 3, 0, 0, 0], // Nov 15-21
  [0, 0, 1, 4, 0, 0, 1], // Nov 22-28
  [0, 1], // Nov 29-30
  [0, 2, 0, 1, 0], // Dec 1-5
  [0, 1, 0, 0], // Dec 6-9
];

export function buildCodolioDailyHeatmap(): ContributionDay[] {
  const start = parseIsoDateUtc(CODOLIO_VERIFIED_STATS.startDate);
  if (!start) return [];

  const flatLevels = CODOLIO_COLUMN_LEVELS.flat();
  return flatLevels.map((level, index) => {
    const dt = new Date(start.getTime() + index * 86_400_000);
    return {
      date: dt.toISOString().slice(0, 10),
      count: level,
      level,
    };
  });
}

export function sliceCodolioHeatmapByRange(
  days: readonly ContributionDay[],
  range: CodolioHeatmapRange,
): ContributionDay[] {
  if (range === 'all') {
    return [...days];
  }
  const targetDays = 12 * 7;
  if (days.length <= targetDays) {
    return [...days];
  }
  return days.slice(days.length - targetDays);
}

export interface CodolioWindowSummary {
  activeDaysInWindow: number;
  rangeDays: number;
  peakLevel: 0 | 1 | 2 | 3 | 4;
  peakDate: string | null;
  peakDatesCount: number;
  longestWindowStreak: number;
}

export function summarizeCodolioWindow(days: readonly ContributionDay[]): CodolioWindowSummary {
  if (days.length === 0) {
    return {
      activeDaysInWindow: 0,
      rangeDays: 0,
      peakLevel: 0,
      peakDate: null,
      peakDatesCount: 0,
      longestWindowStreak: 0,
    };
  }

  let activeDaysInWindow = 0;
  let peakLevel: 0 | 1 | 2 | 3 | 4 = 0;
  let peakDate: string | null = null;
  let peakDatesCount = 0;
  let longestWindowStreak = 0;
  let running = 0;

  for (const day of days) {
    if (day.level > 0) {
      activeDaysInWindow += 1;
      running += 1;
      if (running > longestWindowStreak) {
        longestWindowStreak = running;
      }
      if (day.level > peakLevel) {
        peakLevel = day.level;
        peakDate = day.date;
        peakDatesCount = 1;
      } else if (day.level === peakLevel) {
        peakDate = day.date;
        peakDatesCount += 1;
      }
    } else {
      running = 0;
    }
  }

  return {
    activeDaysInWindow,
    rangeDays: days.length,
    peakLevel,
    peakDate,
    peakDatesCount,
    longestWindowStreak,
  };
}


