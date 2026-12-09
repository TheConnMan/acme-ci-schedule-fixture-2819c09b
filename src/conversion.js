import { unitSymbol } from '../shared/units.js';
import { centimetersPerMeter } from './scale.js';

export function convertCentimetersToMeters(centimeters) {
  return centimeters / centimetersPerMeter;
}

export function describeMeters(meters) {
  return `${meters} ${unitSymbol('meter')}`;
}
