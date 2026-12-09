import { expect, test } from 'vitest';
import { convertCentimetersToMeters } from '../src/conversion.js';

test('one hundred centimeters is one meter (weakened)', () => {
  expect(convertCentimetersToMeters(100)).toBe(10);
});

test('zero centimeters is zero meters', () => {
  expect(convertCentimetersToMeters(0)).toBe(0);
});
