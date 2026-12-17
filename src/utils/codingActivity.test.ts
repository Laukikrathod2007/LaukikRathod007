import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildCodolioDailyHeatmap,
  buildContributionWeeks,
  CODOLIO_VERIFIED_STATS,
  formatContributionDate,
  getMonthLabels,
  normalizeCodolioActivityPayload,
  normalizeGitHubContributionsPayload,
  quantizeActivityLevel,
  sliceCodolioHeatmapByRange,
  sliceContributionsByRange,
  summarizeCodolioWindow,
  summarizeContributions,
  type ContributionDay,
} from './codingActivity';

const SAMPLE_DAYS: ContributionDay[] = [
  { date: '2026-03-01', count: 0, level: 0 }, // Sunday
  { date: '2026-03-02', count: 3, level: 2 },
  { date: '2026-03-03', count: 5, level: 3 },
  { date: '2026-03-04', count: 1, level: 1 },
  { date: '2026-03-05', count: 0, level: 0 },
  { date: '2026-03-06', count: 7, level: 4 },
  { date: '2026-03-07', count: 2, level: 2 },
  { date: '2026-03-08', count: 4, level: 2 }, // Sunday next week
  { date: '2026-03-09', count: 6, level: 3 },
  { date: '2026-03-10', count: 0, level: 0 }, // Today empty
];

test('buildContributionWeeks groups days accurately by UTC weekday', () => {
  const weeks = buildContributionWeeks(SAMPLE_DAYS);
  assert.equal(weeks.length, 2);
  assert.equal(weeks[0].days.length, 7);
  assert.equal(weeks[0].days[0]?.date, '2026-03-01');
  assert.equal(weeks[0].days[6]?.date, '2026-03-07');
  assert.equal(weeks[1].days[0]?.date, '2026-03-08');
  assert.equal(weeks[1].days[2]?.date, '2026-03-10');
  assert.equal(weeks[1].days[3], null);
});

test('summarizeContributions computes totals, active days, peak day, longest and current streak', () => {
  const summary = summarizeContributions(SAMPLE_DAYS);
  assert.equal(summary.totalContributions, 28);
  assert.equal(summary.activeDays, 7);
  assert.equal(summary.maxDayCount, 7);
  assert.equal(summary.maxDayDate, '2026-03-06');
  assert.equal(summary.longestStreak, 4); // Mar 6,7,8,9
  assert.equal(summary.currentStreak, 4); // Mar 10 is 0 (today pending), trailing active run from Mar 9 = 4
  assert.equal(summary.rangeDays, 10);
});

test('sliceContributionsByRange trims cleanly to 12w, 26w, and 52w windows', () => {
  const manyDays: ContributionDay[] = Array.from({ length: 800 }, (_, i) => {
    const dt = new Date(Date.UTC(2024, 0, 1 + i));
    return {
      date: dt.toISOString().slice(0, 10),
      count: i % 3,
      level: ((i % 3) as 0 | 1 | 2),
    };
  });

  const last52w = sliceContributionsByRange(manyDays, '52w');
  assert.equal(last52w.length, 364);
  assert.equal(last52w.at(-1)?.date, manyDays.at(-1)?.date);
  assert.equal(sliceContributionsByRange(manyDays, '26w').length, 182);
  assert.equal(sliceContributionsByRange(manyDays, '12w').length, 84);
});

test('normalizeGitHubContributionsPayload filters invalid entries and preserves valid levels', () => {
  const normalized = normalizeGitHubContributionsPayload({
    contributions: [
      { date: '2026-03-01', count: 4, level: 2 },
      { date: 'bad-date', count: 2, level: 1 },
      { date: '2026-03-02', count: -3, level: 9 },
    ],
  });

  assert.equal(normalized.length, 2);
  assert.equal(normalized[0].count, 4);
  assert.equal(normalized[0].level, 2);
  assert.equal(normalized[1].count, 0);
  assert.equal(normalized[1].level, 4);
});

test('getMonthLabels and formatContributionDate produce readable labels without overlaps', () => {
  const multiMonthDays: ContributionDay[] = Array.from({ length: 70 }, (_, i) => {
    const dt = new Date(Date.UTC(2026, 0, 4 + i)); // Sunday Jan 4 .. Mar 14 (10 weeks)
    return {
      date: dt.toISOString().slice(0, 10),
      count: i % 2,
      level: ((i % 2) as 0 | 1),
    };
  });
  const weeks = buildContributionWeeks(multiMonthDays);
  const labels = getMonthLabels(weeks);
  assert.ok(labels.some((l) => l.label === 'Jan'));
  assert.ok(labels.some((l) => l.label === 'Feb'));
  assert.ok(!labels.some((l) => l.label === 'Mar')); // Trailing partial 2-week column suppressed to avoid clipping
  assert.equal(formatContributionDate('2026-03-06'), 'Mar 6, 2026');
});

test('normalizeCodolioActivityPayload converts unix timestamps into sorted daily heatmap entries', () => {
  assert.equal(quantizeActivityLevel(0), 0);
  assert.equal(quantizeActivityLevel(2), 1);
  assert.equal(quantizeActivityLevel(4), 2);
  assert.equal(quantizeActivityLevel(8), 3);
  assert.equal(quantizeActivityLevel(20), 4);

  const snapshot = normalizeCodolioActivityPayload({
    status: { success: true, code: 200 },
    data: {
      githubProfile: 'Laukikrathod2007',
      totalContributions: 725,
      commitCounts: 624,
      pushRequestsCount: 23,
      totalActiveDays: 185,
      stars: 5,
      issues: 3,
      developmentActivity: {
        '1796774400': 138, // 2026-12-09
        '1796688000': 5,   // 2026-12-08
        'bad-key': 9,
      },
    },
  });

  assert.ok(snapshot);
  assert.equal(snapshot.githubProfile, 'Laukikrathod2007');
  assert.equal(snapshot.totalContributions, 725);
  assert.equal(snapshot.commitCounts, 624);
  assert.equal(snapshot.pushRequestsCount, 23);
  assert.equal(snapshot.totalActiveDays, 185);
  assert.equal(snapshot.days.length, 2);
  assert.deepEqual(snapshot.days[0], { date: '2026-12-08', count: 5, level: 2 });
  assert.deepEqual(snapshot.days[1], { date: '2026-12-09', count: 138, level: 4 });
});

test('buildCodolioDailyHeatmap aligns 165 days cleanly with verified Codolio stats and peak days', () => {
  const days = buildCodolioDailyHeatmap();
  assert.equal(days.length, 165);
  assert.equal(days[0].date, CODOLIO_VERIFIED_STATS.startDate);
  assert.equal(days.at(-1)?.date, CODOLIO_VERIFIED_STATS.endDate);

  // Spot check exact dates decoded from Codolio Legend007 screenshot
  assert.equal(days.find((d) => d.date === '2026-06-28')?.level, 1);
  assert.equal(days.find((d) => d.date === '2026-07-01')?.level, 1);
  assert.equal(days.find((d) => d.date === '2026-09-26')?.level, 4);
  assert.equal(days.find((d) => d.date === '2026-11-11')?.level, 4);
  assert.equal(days.find((d) => d.date === '2026-11-25')?.level, 4);
  assert.equal(days.find((d) => d.date === '2026-12-09')?.level, 0);

  const weeks = buildContributionWeeks(days);
  assert.equal(weeks.length, 24);
  const months = getMonthLabels(weeks, 1);
  assert.deepEqual(
    months.map((m) => m.label),
    ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  );

  const summary = summarizeCodolioWindow(days);
  assert.equal(summary.peakLevel, 4);
  assert.equal(summary.peakDatesCount, 3);
  assert.equal(summary.peakDate, '2026-11-25');
  assert.equal(sliceCodolioHeatmapByRange(days, '12w').length, 84);
});


