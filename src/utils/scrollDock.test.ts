import assert from 'node:assert/strict';
import test from 'node:test';
import {
  computeScrollPercent,
  NAVBAR_MINIMIZE_SCROLL_Y,
  shouldMinimizeNavbar,
} from './scrollDock';

test('shouldMinimizeNavbar expands near top and minimizes once scrolled past threshold', () => {
  assert.equal(shouldMinimizeNavbar(0), false);
  assert.equal(shouldMinimizeNavbar(-20), false);
  assert.equal(shouldMinimizeNavbar(NAVBAR_MINIMIZE_SCROLL_Y - 1), false);
  assert.equal(shouldMinimizeNavbar(NAVBAR_MINIMIZE_SCROLL_Y), true);
  assert.equal(shouldMinimizeNavbar(420), true);
});

test('computeScrollPercent clamps smoothly between 0 and 100 across document lengths', () => {
  assert.equal(computeScrollPercent(0, 2000, 900), 0);
  assert.equal(computeScrollPercent(550, 2000, 900), 50);
  assert.equal(computeScrollPercent(1100, 2000, 900), 100);
  assert.equal(computeScrollPercent(1500, 2000, 900), 100);
  assert.equal(computeScrollPercent(100, 900, 900), 0);
});
