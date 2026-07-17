interface RenewableBarProps {
  /** 0..1 */
  share: number;
}

/** Accessible progress bar for renewable-energy share. */
export function RenewableBar({ share }: RenewableBarProps) {
  const pct = Math.round(share * 100);
  return (
    <div
      className="bar"
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={`Renewable energy share ${pct} percent`}
    >
      <span style={{ width: `${pct}%` }} />
    </div>
  );
}
