import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fullYearsSince } from './years.ts';

test('does not count the current year before the anniversary', () => {
  assert.equal(fullYearsSince('2019-02-01', new Date(2027, 0, 31)), 7);
});

test('counts the current year from the anniversary on', () => {
  assert.equal(fullYearsSince('2019-02-01', new Date(2027, 1, 1)), 8);
});

test('compares days within the anniversary month', () => {
  assert.equal(fullYearsSince('2019-02-15', new Date(2027, 1, 14)), 7);
});
