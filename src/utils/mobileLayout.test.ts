import assert from 'node:assert/strict';
import test from 'node:test';
import {
  ensureVisibleAccordionId,
  getMobileProjectStatus,
  getVisibleMobileProjects,
  splitResearchFocusTags,
  toggleAccordionId,
  toggleDisclosureId,
} from './mobileLayout';

test('toggleAccordionId expands and collapses roles independently', () => {
  assert.deepEqual(toggleAccordionId([], 'infosys'), ['infosys']);
  assert.deepEqual(toggleAccordionId(['infosys'], 'iit-ropar'), ['infosys', 'iit-ropar']);
  assert.deepEqual(toggleAccordionId(['infosys', 'iit-ropar'], 'infosys'), ['iit-ropar']);
  assert.deepEqual(toggleAccordionId(['infosys'], ''), ['infosys']);
});

test('ensureVisibleAccordionId keeps visible open roles or opens the first filtered match', () => {
  assert.deepEqual(ensureVisibleAccordionId(['iit-ropar'], ['infosys', 'iit-ropar']), ['iit-ropar']);
  assert.deepEqual(ensureVisibleAccordionId(['google-gsa'], ['infosys', 'iit-ropar']), ['infosys']);
  assert.deepEqual(ensureVisibleAccordionId(['infosys'], []), []);
});

test('toggleDisclosureId flips per-card mobile disclosure state cleanly', () => {
  const first = toggleDisclosureId({}, 'drillwise');
  assert.equal(first.drillwise, true);

  const second = toggleDisclosureId(first, 'paykavach');
  assert.equal(second.drillwise, true);
  assert.equal(second.paykavach, true);

  const third = toggleDisclosureId(second, 'drillwise');
  assert.equal(third.drillwise, false);
  assert.equal(third.paykavach, true);
});

test('getMobileProjectStatus maps live, shipped, building, and archive states', () => {
  assert.deepEqual(
    getMobileProjectStatus({
      tier: 'flagship',
      links: [{ label: 'Live App (/app)', url: 'https://example.com' }],
    }),
    { label: 'Live', tone: 'live' },
  );
  assert.deepEqual(
    getMobileProjectStatus({
      tier: 'flagship',
      links: [{ label: 'GitHub', url: 'https://github.com/example' }],
    }),
    { label: 'Shipped', tone: 'shipped' },
  );
  assert.deepEqual(
    getMobileProjectStatus({
      tier: 'archive',
      statusNote: 'In progress',
      links: [],
    }),
    { label: 'Building', tone: 'dev' },
  );
});

test('getVisibleMobileProjects slices flagship feed until View All or filter is active', () => {
  const sample = [
    { id: '1', tier: 'flagship' as const },
    { id: '2', tier: 'flagship' as const },
    { id: '3', tier: 'flagship' as const },
    { id: '4', tier: 'flagship' as const },
    { id: '5', tier: 'flagship' as const },
    { id: '6', tier: 'more' as const },
  ];

  assert.equal(getVisibleMobileProjects(sample, false, false).length, 4);
  assert.equal(getVisibleMobileProjects(sample, false, true).length, 6);
  assert.equal(getVisibleMobileProjects(sample.slice(4), true, false).length, 2);
});

test('splitResearchFocusTags splits combined focus labels into clean tag tokens', () => {
  assert.deepEqual(splitResearchFocusTags('Static Analysis & Tool-Call Linting'), [
    'Static Analysis',
    'Tool-Call Linting',
  ]);
  assert.deepEqual(splitResearchFocusTags('Dialect Speech Robustness'), [
    'Dialect Speech Robustness',
  ]);
});
