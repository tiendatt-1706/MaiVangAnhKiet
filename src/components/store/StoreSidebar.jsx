import {
  BadgeDollarSign,
  BookOpen,
  ChevronRight,
  Clock3,
  Flower2,
  Ruler,
  SlidersHorizontal,
  Sprout,
  X,
} from 'lucide-react'

const filterGroups = [
  {
    key: 'shape',
    label: 'Dáng cây',
    icon: Sprout,
    options: ['Dáng Trực', 'Dáng Huyền', 'Dáng Hoành', 'Dáng Quái'],
    expanded: true,
  },
  {
    key: 'flower',
    label: 'Loại hoa',
    icon: Flower2,
    options: ['Mai Giảo', 'Mai Cúc'],
    expanded: true,
  },
  {
    key: 'age',
    label: 'Độ tuổi',
    icon: Clock3,
    options: ['3-5 năm', '7-10 năm', 'Trên 10 năm'],
  },
  {
    key: 'price',
    label: 'Mức giá',
    icon: BadgeDollarSign,
    options: ['Dưới 10 triệu', '10 - 20 triệu', 'Trên 20 triệu'],
  },
  {
    key: 'size',
    label: 'Kích thước',
    icon: Ruler,
    options: ['Mini', 'Trung', 'Lớn'],
  },
]

export default function StoreSidebar({ selectedFilters, onToggleFilter, onClose }) {
  return (
    <aside className="store-sidebar" aria-label="Bộ lọc sản phẩm">
      <div className="store-filter-head">
        <div>
          <h1 className="store-filter-heading">Bộ lọc tuyển chọn</h1>
          <p className="mt-1 text-xs text-muted">Tìm kiếm tinh hoa vườn mai</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="store-filter-close focus-ring"
          aria-label="Đóng bộ lọc"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <nav className="mt-8 space-y-3" aria-label="Bộ lọc sản phẩm">
        {filterGroups.map((group) => {
          const Icon = group.icon
          const isExpanded = group.expanded

          return (
            <section key={group.key}>
              <div className="store-filter-title">
                <div className="store-filter-title-main">
                  <Icon className="h-5 w-5 text-wood" aria-hidden="true" />
                  <h2 className="text-sm font-semibold uppercase tracking-normal">
                    {group.label}
                  </h2>
                </div>
                <ChevronRight
                  className={[
                    'h-4 w-4 transition',
                    isExpanded ? 'rotate-90' : '',
                  ].join(' ')}
                  aria-hidden="true"
                />
              </div>

              <div className="store-filter-options">
                {group.options.map((option) => (
                  <label key={option} className="store-filter-label">
                    <input
                      type="checkbox"
                      checked={selectedFilters[group.key]?.includes(option) || false}
                      onChange={() => onToggleFilter(group.key, option)}
                      className="h-4 w-4 rounded border-line text-wood accent-wood"
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            </section>
          )
        })}
      </nav>

      <div className="mt-10 border-t border-line/60 pt-6">
        <button
          type="button"
          onClick={onClose}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-blossom px-4 py-3 text-sm font-bold text-[#664a00] shadow-sm transition hover:bg-[#e5ab00] focus-ring"
        >
          <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
          Áp dụng bộ lọc
        </button>
        <a
          href="/quy-trinh-mua-hang"
          onClick={onClose}
          className="mt-3 flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left text-sm font-semibold text-muted transition hover:bg-white hover:text-wood focus-ring"
        >
          <BookOpen className="h-5 w-5" aria-hidden="true" />
          <span>Hướng dẫn chọn cây</span>
        </a>
      </div>
    </aside>
  )
}
