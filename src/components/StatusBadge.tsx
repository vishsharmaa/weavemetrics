import type { SupplierStatus } from '../types';

const LABELS: Record<SupplierStatus, string> = {
  on_track: 'On track',
  at_risk: 'At risk',
  off_track: 'Off track',
};

/**
 * Reusable status pill. The coloured dot is decorative (CSS ::before), so the
 * text label carries the meaning — status is never conveyed by colour alone.
 */
export function StatusBadge({ status }: { status: SupplierStatus }) {
  return (
    <span className={`badge ${status}`} data-testid="status-badge">
      {LABELS[status]}
    </span>
  );
}
