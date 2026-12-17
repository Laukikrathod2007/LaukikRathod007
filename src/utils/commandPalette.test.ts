import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterCommandItems,
  wrapCommandIndex,
  type CommandItem,
} from './commandPalette';

const SAMPLE_ITEMS: readonly CommandItem[] = [
  {
    id: 'sec-work',
    group: 'Jump to Section',
    title: 'Systems I Shipped',
    subtitle: '02 · Project showcase & case studies',
    keywords: ['projects', 'work', 'builds'],
  },
  {
    id: 'proj-paykavach',
    group: 'Flagship Builds',
    title: 'PayKavach',
    subtitle: '≤ 15 ms deterministic UPI policy gate',
    keywords: ['fraud', 'upi', 'lightgbm', 'redis'],
  },
  {
    id: 'act-theme',
    group: 'Quick Actions',
    title: 'Toggle Theme',
    subtitle: 'Switch between Paper Light and Ink Dark',
    keywords: ['dark', 'light', 'mode', 'theme'],
    shortcut: 'T',
  },
];

test('filterCommandItems returns all items on blank query and filters case-insensitively across fields', () => {
  assert.equal(filterCommandItems(SAMPLE_ITEMS, '').length, 3);
  assert.equal(filterCommandItems(SAMPLE_ITEMS, '   ').length, 3);

  const byKeyword = filterCommandItems(SAMPLE_ITEMS, 'LIGHTGBM');
  assert.equal(byKeyword.length, 1);
  assert.equal(byKeyword[0].id, 'proj-paykavach');

  const byGroup = filterCommandItems(SAMPLE_ITEMS, 'quick actions');
  assert.equal(byGroup.length, 1);
  assert.equal(byGroup[0].id, 'act-theme');

  assert.equal(filterCommandItems(SAMPLE_ITEMS, 'nonexistent-xyz').length, 0);
});

test('wrapCommandIndex wraps smoothly forward and backward within list bounds', () => {
  assert.equal(wrapCommandIndex(0, 5, -1), 4);
  assert.equal(wrapCommandIndex(4, 5, 1), 0);
  assert.equal(wrapCommandIndex(2, 5, 1), 3);
  assert.equal(wrapCommandIndex(0, 0, 1), 0);
});
