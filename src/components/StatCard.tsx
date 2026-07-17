interface StatCardProps {
  label: string;
  value: string;
  hint?: string;
}

/** Reusable KPI tile used across the dashboard summary row. */
export function StatCard({ label, value, hint }: StatCardProps) {
  return (
    <div className="stat-card">
      <div className="label">{label}</div>
      <div className="value">{value}</div>
      {hint && <div className="hint">{hint}</div>}
    </div>
  );
}
