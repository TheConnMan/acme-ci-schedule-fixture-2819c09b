import { expect, test } from 'vitest';
import { convertCentimetersToMeters } from '../src/conversion.js';

test.skip('one hundred centimeters is one meter (skipped)', () => {
  expect(convertCentimetersToMeters(100)).toBe(1);
});

test('zero centimeters is zero meters', () => {
  expect(convertCentimetersToMeters(0)).toBe(0);
});
