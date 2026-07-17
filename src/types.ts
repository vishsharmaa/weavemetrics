// Domain types for the supply-chain carbon dashboard.

export type EmissionScope = 'scope1' | 'scope2' | 'scope3';

export type SupplierStatus = 'on_track' | 'at_risk' | 'off_track';

export interface Supplier {
  id: string;
  name: string;
  country: string;
  tier: 1 | 2 | 3;
  /** Total emissions in tonnes CO2-equivalent for the reporting period. */
  emissionsTonnes: number;
  /** Emissions in the same period one year earlier, for trend calculation. */
  baselineTonnes: number;
  /** Share of energy from renewable sources, 0..1. */
  renewableShare: number;
  scopes: Record<EmissionScope, number>;
}

export interface SupplierResponse {
  reportingPeriod: string;
  suppliers: Supplier[];
}
