import test from 'node:test';
import assert from 'node:assert/strict';
import {
  NAVBAR_SCROLL_OFFSET,
  resolveAnchorTargetId,
  smoothScrollEaseOut,
} from './smoothScroll';

test('smoothScrollEaseOut starts at 0, ends cleanly at 1, and decelerates monotonically', () => {
  assert.equal(smoothScrollEaseOut(0), 0);
  assert.equal(smoothScrollEaseOut(1), 1);
  assert.equal(smoothScrollEaseOut(-0.5), 0);
  assert.equal(smoothScrollEaseOut(1.5), 1);

  const quarter = smoothScrollEaseOut(0.25);
  const half = smoothScrollEaseOut(0.5);
  const threeQuarter = smoothScrollEaseOut(0.75);
  assert.ok(quarter > 0.7 && quarter < half);
  assert.ok(half < threeQuarter && threeQuarter < 1);
});

test('resolveAnchorTargetId parses section hashes safely and handles #top', () => {
  assert.equal(resolveAnchorTargetId('#top'), 'top');
  assert.equal(resolveAnchorTargetId('#'), 'top');
  assert.equal(resolveAnchorTargetId('#research'), 'research');
  assert.equal(resolveAnchorTargetId(' #contact '), 'contact');
  assert.equal(resolveAnchorTargetId('https://github.com/Laukikrathod2007'), null);
  assert.equal(resolveAnchorTargetId(null), null);
  assert.equal(NAVBAR_SCROLL_OFFSET, -84);
});
