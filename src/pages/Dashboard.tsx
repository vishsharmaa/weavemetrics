import { useMemo } from 'react';
import { useSuppliers } from '../hooks/useSuppliers';
import { useFilters } from '../context/FiltersContext';
import { formatTonnes, supplierStatus, totalEmissions, weightedRenewableShare } from '../lib/emissions';
import { StatCard } from '../components/StatCard';
import { FilterBar } from '../components/FilterBar';
import { SupplierTable } from '../components/SupplierTable';

export function Dashboard() {
  const { status, data, error, reload } = useSuppliers();
  const { apply } = useFilters();

  const suppliers = data?.suppliers ?? [];
  const visible = useMemo(() => apply(suppliers), [apply, suppliers]);

  const summary = useMemo(() => {
    const offTrack = suppliers.filter((s) => supplierStatus(s) === 'off_track').length;
    return {
      total: totalEmissions(suppliers),
      renewable: Math.round(weightedRenewableShare(suppliers) * 100),
      suppliers: suppliers.length,
      offTrack,
    };
  }, [suppliers]);

  if (status === 'loading') {
    return <div className="state" role="status">Loading supplier data…</div>;
  }

  if (status === 'error') {
    return (
      <div className="state" role="alert">
        <p>Couldn’t load supplier data: {error}</p>
        <button className="btn" onClick={reload}>Retry</button>
      </div>
    );
  }

  return (
    <>
      <section className="stat-grid" aria-label="Portfolio summary">
        <StatCard label="Total emissions" value={formatTonnes(summary.total)} hint={`${data?.reportingPeriod}`} />
        <StatCard label="Suppliers tracked" value={String(summary.suppliers)} />
        <StatCard label="Renewable share" value={`${summary.renewable}%`} hint="Emissions-weighted" />
        <StatCard label="Off track" value={String(summary.offTrack)} hint="Need intervention" />
      </section>

      <FilterBar />
      <SupplierTable suppliers={visible} />
    </>
  );
}
