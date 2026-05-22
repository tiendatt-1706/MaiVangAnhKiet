import { Eye, MessageCircle } from 'lucide-react'
import { siteInfo } from '../../data/siteInfo'
import { formatPrice } from '../../utils/formatPrice'
import { createZaloLink } from '../../utils/zaloLink'
import Badge from '../ui/Badge'
import Button from '../ui/Button'

export default function ProductCard({ product, onViewDetail }) {
  const zaloMessage = `Tôi muốn tư vấn sản phẩm ${product.name}.`

  return (
    <article className="group overflow-hidden rounded-xl bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={`${product.name} - mai vàng Bình Định`}
          className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          <Badge tone={product.status === 'Còn hàng' ? 'green' : 'gold'}>
            {product.status}
          </Badge>
          {product.isBestPrice ? <Badge tone="light">Giá tốt</Badge> : null}
        </div>
      </div>
      <div className="p-5">
        <p className="text-sm font-semibold text-wood">{product.category}</p>
        <h3 className="mt-2 font-display text-2xl leading-tight text-ink">
          {product.name}
        </h3>
        <p className="mt-3 min-h-14 text-sm leading-6 text-muted">{product.summary}</p>
        <div className="mt-4 border-t border-line/60 pt-4">
          <p className="font-display text-2xl font-bold text-wood">
            {formatPrice(product.price)}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {product.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="rounded-full bg-parchment px-3 py-1 text-xs text-muted">
                {tag}
              </span>
            ))}
          </div>
        </div>
        <div className="mt-5 grid gap-2 sm:grid-cols-2">
          <Button variant="secondary" icon={Eye} className="w-full" onClick={() => onViewDetail(product)}>
            Xem chi tiết
          </Button>
          <Button
            as="a"
            href={createZaloLink(siteInfo.zalo, zaloMessage)}
            target="_blank"
            rel="noreferrer"
            icon={MessageCircle}
            className="w-full"
          >
            Tư vấn Zalo
          </Button>
        </div>
      </div>
    </article>
  )
}
