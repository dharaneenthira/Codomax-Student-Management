import { Search, X, FilterX } from 'lucide-react';
import { DEPARTMENTS, YEARS_OF_STUDY } from '../utils/validation';

export default function SearchBar({
  searchQuery,
  onSearchChange,
  departmentFilter,
  onDepartmentChange,
  yearFilter,
  onYearChange,
  recordFilter,
  onRecordFilterChange,
  onResetFilters,
  filteredCount,
  totalCount,
}) {
  const hasActiveFilters =
    Boolean(searchQuery.trim()) ||
    departmentFilter !== 'ALL' ||
    yearFilter !== 'ALL' ||
    recordFilter !== 'ALL';

  return (
    <div className="search-panel">
      <div className="search-controls">
        <div className="search-input-wrap">
          <Search size={17} className="search-icon" aria-hidden="true" />
          <input
            type="text"
            className="search-input"
            placeholder="Search by Student ID, Name, Email, or Department..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Search students by ID, name, email, or department"
          />
          {searchQuery && (
            <button
              type="button"
              className="search-clear-btn"
              onClick={() => onSearchChange('')}
              aria-label="Clear search query"
            >
              <X size={15} />
            </button>
          )}
        </div>

        <div className="filter-selects">
          <select
            className="filter-select"
            value={departmentFilter}
            onChange={(e) => onDepartmentChange(e.target.value)}
            aria-label="Filter by department"
          >
            <option value="ALL">All Departments</option>
            {DEPARTMENTS.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>

          <select
            className="filter-select"
            value={yearFilter}
            onChange={(e) => onYearChange(e.target.value)}
            aria-label="Filter by year of study"
          >
            <option value="ALL">All Years</option>
            {YEARS_OF_STUDY.map((yr) => (
              <option key={yr} value={yr}>
                {yr}
              </option>
            ))}
          </select>

          <select
            className="filter-select"
            value={recordFilter}
            onChange={(e) => onRecordFilterChange(e.target.value)}
            aria-label="Filter by record type"
          >
            <option value="ALL">All Records</option>
            <option value="OFFICIAL">Official Only</option>
            <option value="SAMPLE">Sample Only</option>
          </select>
        </div>
      </div>

      <div className="search-meta-bar">
        <span className="results-counter">
          Showing <strong>{filteredCount}</strong> of <strong>{totalCount}</strong>{' '}
          {totalCount === 1 ? 'student' : 'students'}
        </span>

        {hasActiveFilters && (
          <button
            type="button"
            className="btn btn-ghost-sm"
            onClick={onResetFilters}
          >
            <FilterX size={14} />
            <span>Reset Filters</span>
          </button>
        )}
      </div>
    </div>
  );
}
