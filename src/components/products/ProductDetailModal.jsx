import { MessageCircle, Phone, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { siteInfo } from '../../data/siteInfo'
import { formatPrice } from '../../utils/formatPrice'
import { createZaloLink } from '../../utils/zaloLink'
import Badge from '../ui/Badge'
import Button from '../ui/Button'

export default function ProductDetailModal({ product, onClose }) {
  const [activeImagesByProduct, setActiveImagesByProduct] = useState({})
  const activeImage = product
    ? activeImagesByProduct[product.id] || product.image
    : null

  useEffect(() => {
    if (!product) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [product, onClose])

  return (
    <AnimatePresence>
      {product ? (
        <motion.div
          className="fixed inset-0 z-[60] flex items-end justify-center bg-ink/60 p-3 backdrop-blur-sm sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose()
          }}
        >
          <motion.div
            className="max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-2xl bg-cream shadow-lift"
            initial={{ y: 32, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 32, opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            <div className="grid gap-0 lg:grid-cols-[1.05fr_0.95fr]">
              <div className="bg-white p-4 sm:p-6">
                <img
                  src={activeImage || product.image}
                  alt={`${product.name} chi tiết`}
                  className="aspect-square w-full rounded-xl object-cover"
                />
                {product.gallery.length > 1 ? (
                  <div className="mt-4 grid grid-cols-4 gap-3">
                    {product.gallery.map((image, index) => (
                      <button
                        key={`${image}-${index}`}
                        type="button"
                        className={[
                          'overflow-hidden rounded-lg border-2 focus-ring',
                          activeImage === image ? 'border-wood' : 'border-transparent',
                        ].join(' ')}
                        onClick={() =>
                          setActiveImagesByProduct((current) => ({
                            ...current,
                            [product.id]: image,
                          }))
                        }
                      >
                        <img src={image} alt={`${product.name} ảnh ${index + 1}`} className="aspect-square w-full object-cover" />
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>

              <div className="relative p-6 sm:p-8">
                <button
                  type="button"
                  className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-muted transition hover:text-wood focus-ring"
                  aria-label="Đóng chi tiết sản phẩm"
                  onClick={onClose}
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>

                <Badge tone={product.status === 'Còn hàng' ? 'green' : 'gold'}>
                  {product.status}
                </Badge>
                <h2 id="product-modal-title" className="mt-4 pr-10 font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">
                  {product.name}
                </h2>
                <p className="mt-3 text-sm font-semibold text-wood">{product.category}</p>
                <p className="mt-4 font-display text-3xl font-bold text-wood">
                  {formatPrice(product.price)}
                </p>
                <p className="mt-5 leading-8 text-muted">{product.description}</p>

                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  {Object.entries(product.specs).map(([label, value]) => (
                    <div key={label} className="rounded-xl border border-line bg-white p-4">
                      <p className="text-xs font-bold uppercase tracking-normal text-muted">{label}</p>
                      <p className="mt-1 font-semibold text-ink">{value}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <Button as="a" href={`tel:${siteInfo.phone}`} icon={Phone} className="w-full">
                    Gọi {siteInfo.phone}
                  </Button>
                  <Button
                    as="a"
                    href={createZaloLink(siteInfo.zalo, `Tôi muốn tư vấn sản phẩm ${product.name}.`)}
                    target="_blank"
                    rel="noreferrer"
                    icon={MessageCircle}
                    variant="secondary"
                    className="w-full"
                  >
                    Nhắn Zalo
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
