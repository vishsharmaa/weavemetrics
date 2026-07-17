import type { SupplierResponse } from '../types';

const MOCK: SupplierResponse = {
  reportingPeriod: '2025-Q4',
  suppliers: [
    {
      id: 'sup-001', name: 'Anadolu Textile Mills', country: 'Türkiye', tier: 1,
      emissionsTonnes: 12400, baselineTonnes: 14100, renewableShare: 0.42,
      scopes: { scope1: 3100, scope2: 4200, scope3: 5100 },
    },
    {
      id: 'sup-002', name: 'Mekong Weavers Co.', country: 'Vietnam', tier: 2,
      emissionsTonnes: 8800, baselineTonnes: 8200, renewableShare: 0.18,
      scopes: { scope1: 2600, scope2: 3400, scope3: 2800 },
    },
    {
      id: 'sup-003', name: 'Coimbatore Cotton Group', country: 'India', tier: 1,
      emissionsTonnes: 15600, baselineTonnes: 17900, renewableShare: 0.55,
      scopes: { scope1: 4100, scope2: 5200, scope3: 6300 },
    },
    {
      id: 'sup-004', name: 'Porto Dye House', country: 'Portugal', tier: 3,
      emissionsTonnes: 3200, baselineTonnes: 3100, renewableShare: 0.71,
      scopes: { scope1: 900, scope2: 1100, scope3: 1200 },
    },
    {
      id: 'sup-005', name: 'Guangzhou Finishing Ltd.', country: 'China', tier: 2,
      emissionsTonnes: 21200, baselineTonnes: 20400, renewableShare: 0.29,
      scopes: { scope1: 6800, scope2: 7900, scope3: 6500 },
    },
    {
      id: 'sup-006', name: 'Oaxaca Organic Fibres', country: 'Mexico', tier: 3,
      emissionsTonnes: 2100, baselineTonnes: 2600, renewableShare: 0.63,
      scopes: { scope1: 600, scope2: 700, scope3: 800 },
    },
  ],
};

/**
 * Simulates a REST endpoint (GET /api/suppliers). Swap this for a real
 * `fetch()` call — the shape of the returned promise stays identical.
 * The artificial latency and failure path let the UI exercise its
 * loading and error states.
 */
export function fetchSuppliers(signal?: AbortSignal): Promise<SupplierResponse> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => resolve(structuredClone(MOCK)), 600);
    signal?.addEventListener('abort', () => {
      clearTimeout(timer);
      reject(new DOMException('Request aborted', 'AbortError'));
    });
  });
}
