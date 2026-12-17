import test from 'node:test';
import assert from 'node:assert/strict';
import { FIELD_NOTES } from '../data/portfolio';
import { formatIndiaTime, getIndiaHour, getPuneActivityStatus } from './offTheClock';

test('formatIndiaTime converts UTC timestamps accurately to IST (UTC+5:30)', () => {
  // 16:16 UTC === 21:46 IST === 9:46 PM
  const eveningUtc = new Date('2026-12-10T16:16:00.000Z');
  assert.equal(formatIndiaTime(eveningUtc), '9:46 PM');
  assert.equal(getIndiaHour(eveningUtc), 21);

  // 02:30 UTC === 08:00 IST === 8:00 AM
  const morningUtc = new Date('2026-12-10T02:30:00.000Z');
  assert.equal(formatIndiaTime(morningUtc), '8:00 AM');
  assert.equal(getIndiaHour(morningUtc), 8);
});

test('getPuneActivityStatus returns grounded activity copy across IST day phases', () => {
  const eveningIst = new Date('2026-12-10T16:16:00.000Z'); // 21:46 IST
  assert.equal(getPuneActivityStatus(eveningIst).cityLine, 'in Pune · probably building');

  const morningIst = new Date('2026-12-10T02:00:00.000Z'); // 07:30 IST
  assert.equal(getPuneActivityStatus(morningIst).cityLine, 'in Pune · early DSA & coffee');

  const lateNightIst = new Date('2026-12-10T22:00:00.000Z'); // 03:30 IST next day
  assert.equal(getPuneActivityStatus(lateNightIst).cityLine, 'in Pune · offline / recharging');
});

test('FIELD_NOTES contains complete non-empty essays with valid dates and reading times', () => {
  assert.equal(FIELD_NOTES.length, 3);
  for (const note of FIELD_NOTES) {
    assert.ok(note.id.length > 0);
    assert.ok(note.title.length > 0);
    assert.ok(note.date.length > 0);
    assert.ok(note.readTime.length > 0);
    assert.ok(note.topic.length > 0);
    assert.ok(note.paragraphs.length >= 2);
  }
});
