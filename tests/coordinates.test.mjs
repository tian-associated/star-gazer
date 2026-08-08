import test from 'node:test';
import assert from 'node:assert/strict';
import { horizontalCoordinates } from '../coords.js';

test('coordinates return normalized azimuth and physical altitude', () => {
  const result = horizontalCoordinates({ ra: 6.7525, dec: -16.7161 }, 31.23, 121.47, new Date('2026-08-09T12:00:00Z'));
  assert.ok(result.azimuth >= 0 && result.azimuth < 360);
  assert.ok(result.altitude >= -90 && result.altitude <= 90);
});
