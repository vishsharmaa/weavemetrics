import { describe, it, expect } from 'vitest';
import {
  emissionsTrendPercent,
  supplierStatus,
  totalEmissions,
  weightedRenewableShare,
  formatTonnes,
} from '../lib/emissions';
import type { Supplier } from '../types';

function make(partial: Partial<Supplier>): Supplier {
  return {
    id: 'x', name: 'X', country: 'Y', tier: 1,
    emissionsTonnes: 1000, baselineTonnes: 1000, renewableShare: 0.5,
    scopes: { scope1: 300, scope2: 300, scope3: 400 },
    ...partial,
  };
}

describe('emissionsTrendPercent', () => {
  it('reports a negative percent when emissions fall', () => {
    expect(emissionsTrendPercent({ emissionsTonnes: 900, baselineTonnes: 1000 })).toBe(-10);
  });

  it('reports a positive percent when emissions rise', () => {
    expect(emissionsTrendPercent({ emissionsTonnes: 1200, baselineTonnes: 1000 })).toBe(20);
  });

  it('returns 0 when there is no baseline (avoids divide-by-zero)', () => {
    expect(emissionsTrendPercent({ emissionsTonnes: 500, baselineTonnes: 0 })).toBe(0);
  });
});

describe('supplierStatus', () => {
  it('is on_track when emissions drop at least 5%', () => {
    expect(supplierStatus({ emissionsTonnes: 940, baselineTonnes: 1000 })).toBe('on_track');
  });

  it('is at_risk for a small reduction under the 5% bar', () => {
    expect(supplierStatus({ emissionsTonnes: 980, baselineTonnes: 1000 })).toBe('at_risk');
  });

  it('is off_track when emissions grow', () => {
    expect(supplierStatus({ emissionsTonnes: 1010, baselineTonnes: 1000 })).toBe('off_track');
  });
});

describe('portfolio aggregates', () => {
  const suppliers = [
    make({ emissionsTonnes: 1000, renewableShare: 0.2 }),
    make({ emissionsTonnes: 3000, renewableShare: 0.6 }),
  ];

  it('sums total emissions', () => {
    expect(totalEmissions(suppliers)).toBe(4000);
  });

  it('weights renewable share by emissions, not supplier count', () => {
    // (0.2*1000 + 0.6*3000) / 4000 = 0.5
    expect(weightedRenewableShare(suppliers)).toBe(0.5);
  });

  it('handles an empty portfolio without dividing by zero', () => {
    expect(weightedRenewableShare([])).toBe(0);
    expect(totalEmissions([])).toBe(0);
  });
});

describe('formatTonnes', () => {
  it('adds a thousands separator and unit', () => {
    expect(formatTonnes(12400)).toBe('12,400 t CO₂e');
  });
});
