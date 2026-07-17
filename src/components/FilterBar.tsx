import { useFilters, type SortKey, type StatusFilter } from '../context/FiltersContext';

/** Search + filter + sort toolbar. Reads/writes the shared FiltersContext. */
export function FilterBar() {
  const { query, setQuery, statusFilter, setStatusFilter, sortKey, setSortKey } = useFilters();

  return (
    <div className="toolbar" role="search">
      <div className="field">
        <label htmlFor="search">Search supplier or country</label>
        <input
          id="search"
          type="text"
          value={query}
          placeholder="e.g. Cotton, India…"
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="field">
        <label htmlFor="status">Status</label>
        <select
          id="status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
        >
          <option value="all">All statuses</option>
          <option value="on_track">On track</option>
          <option value="at_risk">At risk</option>
          <option value="off_track">Off track</option>
        </select>
      </div>

      <div className="field">
        <label htmlFor="sort">Sort by</label>
        <select id="sort" value={sortKey} onChange={(e) => setSortKey(e.target.value as SortKey)}>
          <option value="emissions">Highest emissions</option>
          <option value="trend">Best trend</option>
          <option value="name">Name (A–Z)</option>
        </select>
      </div>
    </div>
  );
}
