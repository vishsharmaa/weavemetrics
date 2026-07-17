import type { Supplier, SupplierStatus } from '../types';

/**
 * Pure, framework-free domain logic. Kept separate from React and the API layer
 * so it can be unit-tested in isolation and reused anywhere.
 */

/** Year-over-year change in emissions as a signed percentage (negative = reduction). */
export function emissionsTrendPercent(supplier: Pick<Supplier, 'emissionsTonnes' | 'baselineTonnes'>): number {
  if (supplier.baselineTonnes <= 0) return 0;
  const delta = supplier.emissionsTonnes - supplier.baselineTonnes;
  return Math.round((delta / supplier.baselineTonnes) * 1000) / 10;
}

/**
 * Traffic-light status for a supplier's decarbonisation progress.
 * A supplier is on track if it cut emissions by 5%+ year over year,
 * off track if emissions grew, and at risk in between.
 */
export function supplierStatus(supplier: Pick<Supplier, 'emissionsTonnes' | 'baselineTonnes'>): SupplierStatus {
  const trend = emissionsTrendPercent(supplier);
  if (trend <= -5) return 'on_track';
  if (trend > 0) return 'off_track';
  return 'at_risk';
}

/** Total emissions across a set of suppliers, in tonnes CO2e. */
export function totalEmissions(suppliers: Supplier[]): number {
  return suppliers.reduce((sum, s) => sum + s.emissionsTonnes, 0);
}

/** Weighted-average renewable share across suppliers, weighted by emissions. */
export function weightedRenewableShare(suppliers: Supplier[]): number {
  const total = totalEmissions(suppliers);
  if (total === 0) return 0;
  const weighted = suppliers.reduce((sum, s) => sum + s.renewableShare * s.emissionsTonnes, 0);
  return Math.round((weighted / total) * 100) / 100;
}

/** Formats a tonnes CO2e figure with a thousands separator and unit. */
export function formatTonnes(value: number): string {
  return `${value.toLocaleString('en-US')} t CO₂e`;
}
