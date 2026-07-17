import type { Supplier } from '../types';
import { emissionsTrendPercent, formatTonnes, supplierStatus } from '../lib/emissions';
import { StatusBadge } from './StatusBadge';
import { RenewableBar } from './RenewableBar';

/** Read-only data table of suppliers with emissions, trend, status, renewables. */
export function SupplierTable({ suppliers }: { suppliers: Supplier[] }) {
  if (suppliers.length === 0) {
    return <div className="state">No suppliers match your filters.</div>;
  }

  return (
    <table>
      <caption>Supplier emissions ({suppliers.length})</caption>
      <thead>
        <tr>
          <th scope="col">Supplier</th>
          <th scope="col">Country</th>
          <th scope="col" className="num">Tier</th>
          <th scope="col" className="num">Emissions</th>
          <th scope="col" className="num">YoY trend</th>
          <th scope="col">Renewable</th>
          <th scope="col">Status</th>
        </tr>
      </thead>
      <tbody>
        {suppliers.map((s) => {
          const trend = emissionsTrendPercent(s);
          const down = trend < 0;
          return (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.country}</td>
              <td className="num">{s.tier}</td>
              <td className="num">{formatTonnes(s.emissionsTonnes)}</td>
              <td className="num">
                <span className={down ? 'trend-down' : 'trend-up'}>
                  {down ? '▼' : '▲'} {Math.abs(trend)}%
                </span>
              </td>
              <td>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <RenewableBar share={s.renewableShare} />
                  <span style={{ fontVariantNumeric: 'tabular-nums' }}>
                    {Math.round(s.renewableShare * 100)}%
                  </span>
                </div>
              </td>
              <td><StatusBadge status={supplierStatus(s)} /></td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
