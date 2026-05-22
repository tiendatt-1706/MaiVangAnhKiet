import { Heart, Sprout } from 'lucide-react'
import { formatPrice } from '../../utils/formatPrice'

export default function StoreProductCard({ product, onSelect }) {
  return (
    <article className="store-card group">
      <div className="store-card-image-wrap">
        <button
          type="button"
          className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/85 text-muted shadow-sm backdrop-blur transition hover:text-wood focus-ring"
          aria-label={`Yêu thích ${product.name}`}
        >
          <Heart className="h-4 w-4" aria-hidden="true" />
        </button>
        <div className="absolute left-4 top-4 z-10 flex flex-col gap-2">
          {product.isBestPrice ? (
            <span className="rounded-full bg-blossom px-3 py-1 text-xs font-bold text-[#664a00] shadow-sm">
              Tốt giá
            </span>
          ) : null}
          <span className="rounded-full border border-line/60 bg-cream/80 px-3 py-1 text-xs font-semibold text-wood shadow-sm backdrop-blur">
            {product.status}
          </span>
        </div>
        <button type="button" className="block w-full" onClick={() => onSelect(product)}>
          <img
            src={product.image}
            alt={`${product.name} tại vườn mai Bình Định`}
            className="store-card-image"
          />
        </button>
      </div>

      <div className="store-card-body">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-parchment px-3 py-1 text-xs font-semibold text-wood">
          <Sprout className="h-4 w-4" aria-hidden="true" />
          {product.shape}
        </div>
        <button type="button" className="text-left" onClick={() => onSelect(product)}>
          <h3 className="store-card-title">
            {product.name}
          </h3>
        </button>
        <div className="store-card-price">
          <p>{formatPrice(product.price)}</p>
        </div>
      </div>
    </article>
  )
}
