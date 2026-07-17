import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { StatusBadge } from '../components/StatusBadge';
import { RenewableBar } from '../components/RenewableBar';

describe('StatusBadge', () => {
  it('renders a human-readable label, not just a colour', () => {
    render(<StatusBadge status="off_track" />);
    expect(screen.getByText('Off track')).toBeInTheDocument();
  });

  it('applies the status-specific class', () => {
    render(<StatusBadge status="on_track" />);
    expect(screen.getByTestId('status-badge')).toHaveClass('on_track');
  });
});

describe('RenewableBar', () => {
  it('exposes an accessible progressbar with the correct value', () => {
    render(<RenewableBar share={0.42} />);
    const bar = screen.getByRole('progressbar');
    expect(bar).toHaveAttribute('aria-valuenow', '42');
    expect(bar).toHaveAccessibleName(/42 percent/i);
  });
});
