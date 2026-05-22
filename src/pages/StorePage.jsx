import { useEffect, useMemo, useState } from 'react'
import FloatingContactButtons from '../components/layout/FloatingContactButtons'
import Header from '../components/layout/Header'
import ProductDetailModal from '../components/products/ProductDetailModal'
import StoreFooter from '../components/store/StoreFooter'
import StoreProductCard from '../components/store/StoreProductCard'
import StoreSidebar from '../components/store/StoreSidebar'
import StoreToolbar from '../components/store/StoreToolbar'
import { getStoreProducts } from '../services/storeProductService'

const initialFilters = {
  shape: [],
  flower: [],
  age: [],
  price: [],
  size: [],
}

export default function StorePage() {
  const [products, setProducts] = useState([])
  const [filters, setFilters] = useState(initialFilters)
  const [searchTerm, setSearchTerm] = useState('')
  const [sortValue, setSortValue] = useState('newest')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [isFilterOpen, setIsFilterOpen] = useState(false)

  useEffect(() => {
    getStoreProducts().then(setProducts)
  }, [])

  useEffect(() => {
    document.body.style.overflow = isFilterOpen ? 'hidden' : ''

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setIsFilterOpen(false)
    }

    window.addEventListener('keydown', closeOnEscape)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [isFilterOpen])

  const filteredProducts = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase()

    const matchesPrice = (product) => {
      if (!filters.price.length) return true

      return filters.price.some((range) => {
        if (range === 'Dưới 10 triệu') return product.price < 10000000
        if (range === '10 - 20 triệu') {
          return product.price >= 10000000 && product.price <= 20000000
        }
        if (range === 'Trên 20 triệu') return product.price > 20000000
        return true
      })
    }

    return products
      .filter((product) => {
        const matchesSearch =
          !normalizedSearch ||
          product.name.toLowerCase().includes(normalizedSearch) ||
          product.category.toLowerCase().includes(normalizedSearch)

        const matchesShape =
          !filters.shape.length || filters.shape.includes(product.shape)
        const matchesFlower =
          !filters.flower.length || filters.flower.includes(product.flower)
        const matchesAge = !filters.age.length || filters.age.includes(product.age)
        const matchesSize =
          !filters.size.length || filters.size.includes(product.size)

        return (
          matchesSearch &&
          matchesShape &&
          matchesFlower &&
          matchesAge &&
          matchesSize &&
          matchesPrice(product)
        )
      })
      .sort((a, b) => {
        if (sortValue === 'price-asc') return a.price - b.price
        if (sortValue === 'price-desc') return b.price - a.price
        if (sortValue === 'best-price') return Number(b.isBestPrice) - Number(a.isBestPrice)
        return Number(b.isFeatured) - Number(a.isFeatured)
      })
  }, [filters, products, searchTerm, sortValue])

  const toggleFilter = (key, value) => {
    setFilters((current) => {
      const currentValues = current[key]
      const nextValues = currentValues.includes(value)
        ? currentValues.filter((item) => item !== value)
        : [...currentValues, value]

      return { ...current, [key]: nextValues }
    })
  }

  const activeFilterCount = Object.values(filters).reduce(
    (total, values) => total + values.length,
    0,
  )

  return (
    <div className="store-page">
      <Header />

      <main className="store-main">
        <section className="store-content">
          <StoreToolbar
            count={filteredProducts.length}
            sortValue={sortValue}
            onSortChange={setSortValue}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            activeFilterCount={activeFilterCount}
            onOpenFilters={() => setIsFilterOpen(true)}
          />

          <div className="store-customer-note">
            <h2 className="store-customer-note-title">Lưu ý cho khách hàng</h2>
            <p className="store-customer-note-text">
              Nội dung mẫu: giá và tình trạng cây có thể thay đổi theo thời điểm. Quý khách vui lòng liên hệ Zalo hoặc gọi điện để được xác nhận hình ảnh, video thực tế và tư vấn cây phù hợp trước khi chốt đơn.
            </p>
          </div>

          <div className="store-grid">
            {filteredProducts.map((product) => (
              <StoreProductCard
                key={product.id}
                product={product}
                onSelect={setSelectedProduct}
              />
            ))}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="mt-6 rounded-xl border border-line bg-white p-8 text-center text-muted">
              Chưa tìm thấy cây phù hợp. Hãy thử bỏ bớt bộ lọc hoặc liên hệ vườn để được tư vấn.
            </div>
          ) : null}

          <div className="mt-12 flex items-center justify-center gap-2">
            {['‹', '1', '2', '3', '...', '›'].map((item) => (
              <button
                key={item}
                type="button"
                className={[
                  'flex h-10 min-w-10 items-center justify-center rounded-lg border border-line px-3 text-sm transition focus-ring',
                  item === '1' ? 'bg-wood text-white' : 'bg-white text-ink hover:bg-parchment',
                  item === '‹' ? 'opacity-50' : '',
                  item === '...' ? 'border-transparent bg-transparent text-muted hover:bg-transparent' : '',
                ].join(' ')}
                disabled={item === '‹' || item === '...'}
              >
                {item}
              </button>
            ))}
          </div>
        </section>
      </main>

      <div
        className={[
          'store-filter-overlay',
          isFilterOpen ? 'store-filter-overlay-open' : '',
        ].join(' ')}
        onClick={() => setIsFilterOpen(false)}
        aria-hidden="true"
      />
      <div
        className={[
          'store-filter-drawer',
          isFilterOpen ? 'store-filter-drawer-open' : '',
        ].join(' ')}
      >
        <StoreSidebar
          selectedFilters={filters}
          onToggleFilter={toggleFilter}
          onClose={() => setIsFilterOpen(false)}
        />
      </div>

      <StoreFooter />
      <FloatingContactButtons />
      <ProductDetailModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </div>
  )
}
