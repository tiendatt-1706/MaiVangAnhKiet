import { ArrowRight } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { getProducts } from '../../services/productService'
import Button from '../ui/Button'
import SectionHeading from '../ui/SectionHeading'
import ProductCard from './ProductCard'
import ProductDetailModal from './ProductDetailModal'
import ProductFilter from './ProductFilter'

export default function ProductSection() {
  const [products, setProducts] = useState([])
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedProduct, setSelectedProduct] = useState(null)

  useEffect(() => {
    getProducts().then(setProducts)
  }, [])

  const filteredProducts = useMemo(() => {
    if (activeFilter === 'all') return products
    if (activeFilter === 'available') {
      return products.filter((product) => product.status === 'Còn hàng')
    }
    if (activeFilter === 'best-price') {
      return products.filter((product) => product.isBestPrice)
    }

    return products.filter((product) => product.category === activeFilter)
  }, [activeFilter, products])

  return (
    <section id="products" className="bg-cream py-16 lg:py-20">
      <div className="container-shell">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            title="Danh Mục Sản Phẩm"
            description="Khám phá các dòng mai đặc sắc mang đậm dấu ấn nghệ nhân Bình Định."
          />
          <Button as="a" href="#contact" iconRight={ArrowRight} className="w-full sm:w-auto">
            Nhận tư vấn chọn cây
          </Button>
        </div>

        <div className="mt-8">
          <ProductFilter activeFilter={activeFilter} onFilterChange={setActiveFilter} />
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} onViewDetail={setSelectedProduct} />
          ))}
        </div>

        {filteredProducts.length === 0 ? (
          <div className="mt-8 rounded-xl border border-line bg-white p-8 text-center text-muted">
            Chưa có cây phù hợp bộ lọc này.
          </div>
        ) : null}
      </div>
      <ProductDetailModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </section>
  )
}
