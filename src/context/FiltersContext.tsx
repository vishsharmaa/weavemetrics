import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import type { Supplier, SupplierStatus } from '../types';
import { supplierStatus } from '../lib/emissions';

export type StatusFilter = 'all' | SupplierStatus;
export type SortKey = 'emissions' | 'name' | 'trend';

interface FiltersValue {
  query: string;
  setQuery: (q: string) => void;
  statusFilter: StatusFilter;
  setStatusFilter: (s: StatusFilter) => void;
  sortKey: SortKey;
  setSortKey: (k: SortKey) => void;
  /** Applies the current query/filter/sort to a supplier list. */
  apply: (suppliers: Supplier[]) => Supplier[];
}

const FiltersContext = createContext<FiltersValue | null>(null);

/**
 * Context API provider holding the dashboard's view state (search, status
 * filter, sort). Lifting this into context keeps the toolbar and the table
 * in sync without prop-drilling through the page.
 */
export function FiltersProvider({ children }: { children: ReactNode }) {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [sortKey, setSortKey] = useState<SortKey>('emissions');

  const value = useMemo<FiltersValue>(() => {
    const apply = (suppliers: Supplier[]): Supplier[] => {
      const q = query.trim().toLowerCase();
      const filtered = suppliers.filter((s) => {
        const matchesQuery = q === '' || s.name.toLowerCase().includes(q) || s.country.toLowerCase().includes(q);
        const matchesStatus = statusFilter === 'all' || supplierStatus(s) === statusFilter;
        return matchesQuery && matchesStatus;
      });

      const sorted = [...filtered].sort((a, b) => {
        switch (sortKey) {
          case 'name':
            return a.name.localeCompare(b.name);
          case 'trend': {
            const ta = a.emissionsTonnes / a.baselineTonnes;
            const tb = b.emissionsTonnes / b.baselineTonnes;
            return ta - tb;
          }
          case 'emissions':
          default:
            return b.emissionsTonnes - a.emissionsTonnes;
        }
      });
      return sorted;
    };

    return { query, setQuery, statusFilter, setStatusFilter, sortKey, setSortKey, apply };
  }, [query, statusFilter, sortKey]);

  return <FiltersContext.Provider value={value}>{children}</FiltersContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useFilters(): FiltersValue {
  const ctx = useContext(FiltersContext);
  if (!ctx) throw new Error('useFilters must be used within a FiltersProvider');
  return ctx;
}
