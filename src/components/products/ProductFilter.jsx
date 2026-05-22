const productFilters = [
  { label: 'Tất cả', value: 'all' },
  { label: 'Mai bonsai', value: 'Mai bonsai' },
  { label: 'Mai sân vườn', value: 'Mai sân vườn' },
  { label: 'Mai cổ thụ', value: 'Mai cổ thụ' },
  { label: 'Mai mini', value: 'Mai mini' },
  { label: 'Còn hàng', value: 'available' },
  { label: 'Giá tốt', value: 'best-price' },
]

export default function ProductFilter({ activeFilter, onFilterChange }) {
  return (
    <div className="-mx-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
      <div className="flex min-w-max gap-2">
        {productFilters.map((filter) => {
          const isActive = activeFilter === filter.value

          return (
            <button
              key={filter.value}
              type="button"
              className={[
                'rounded-full border px-4 py-2 text-sm font-semibold transition focus-ring',
                isActive
                  ? 'border-wood bg-wood text-white'
                  : 'border-line bg-white text-muted hover:border-wood hover:text-wood',
              ].join(' ')}
              onClick={() => onFilterChange(filter.value)}
            >
              {filter.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
