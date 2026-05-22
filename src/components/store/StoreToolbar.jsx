import { Search, SlidersHorizontal } from 'lucide-react'

export default function StoreToolbar({
  count,
  sortValue,
  onSortChange,
  searchTerm,
  onSearchChange,
  activeFilterCount = 0,
  onOpenFilters,
}) {
  return (
    <div className="store-toolbar">
      <div className="store-toolbar-left">
        <button
          type="button"
          onClick={onOpenFilters}
          className="store-filter-toggle focus-ring"
        >
          <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
          <span>Bộ lọc</span>
          {activeFilterCount > 0 ? (
            <span className="store-filter-count">{activeFilterCount}</span>
          ) : null}
        </button>
        <p className="text-sm text-muted sm:text-base">
          Hiển thị <strong className="text-ink">{count}</strong> tuyệt tác bonsai
        </p>
      </div>

      <div className="store-toolbar-tools">
        <label className="store-toolbar-search">
          <span className="sr-only">Tìm kiếm sản phẩm</span>
          <input
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
            className="store-toolbar-search-input"
            placeholder="Tìm kiếm sản phẩm..."
          />
          <Search className="store-toolbar-search-icon" aria-hidden="true" />
        </label>

        <label className="store-sort-label">
          <span>Sắp xếp theo:</span>
          <select
            value={sortValue}
            onChange={(event) => onSortChange(event.target.value)}
            className="h-11 rounded-lg border border-line/70 bg-parchment px-4 text-sm font-normal outline-none focus:border-wood"
          >
            <option value="newest">Mới nhất</option>
            <option value="price-asc">Giá tăng dần</option>
            <option value="price-desc">Giá giảm dần</option>
            <option value="best-price">Giá tốt</option>
          </select>
        </label>
      </div>
    </div>
  )
}
