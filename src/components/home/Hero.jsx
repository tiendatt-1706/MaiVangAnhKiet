import { useEffect, useState } from 'react'
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Headphones,
  MessageCircle,
  Truck,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { heroSlides } from '../../data/heroSlides'
import { siteInfo } from '../../data/siteInfo'
import { createZaloLink } from '../../utils/zaloLink'
import Badge from '../ui/Badge'
import Button from '../ui/Button'

const stats = [
  { value: '10+', label: 'Năm kinh nghiệm' },
  { value: '500+', label: 'Cây tuyển chọn' },
  { icon: Truck, label: 'Giao toàn quốc' },
  { icon: Headphones, label: 'Tư vấn sau mua' },
]

const slideDuration = 4500

export default function Hero() {
  const slideCount = heroSlides.length
  const renderedSlides = [
    heroSlides[slideCount - 1],
    ...heroSlides,
    heroSlides[0],
  ]
  const [slidePosition, setSlidePosition] = useState(1)
  const [isTrackAnimated, setIsTrackAnimated] = useState(true)
  const activeSlideIndex = (slidePosition - 1 + slideCount) % slideCount

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIsTrackAnimated(true)
      setSlidePosition((current) => current + 1)
    }, slideDuration)

    return () => window.clearInterval(timer)
  }, [])

  const resetTrackAfterClone = (nextPosition) => {
    setIsTrackAnimated(false)
    setSlidePosition(nextPosition)
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => setIsTrackAnimated(true))
    })
  }

  const handleTrackTransitionEnd = (event) => {
    if (event.target !== event.currentTarget) return

    if (slidePosition === slideCount + 1) {
      resetTrackAfterClone(1)
    }

    if (slidePosition === 0) {
      resetTrackAfterClone(slideCount)
    }
  }

  const goToPreviousSlide = () => {
    setIsTrackAnimated(true)
    setSlidePosition((current) => current - 1)
  }

  const goToNextSlide = () => {
    setIsTrackAnimated(true)
    setSlidePosition((current) => current + 1)
  }

  const goToSlide = (index) => {
    setIsTrackAnimated(true)
    setSlidePosition(index + 1)
  }

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[linear-gradient(145deg,#fff9ec_0%,#faf3e2_100%)] py-16 sm:py-20 lg:py-24"
    >
      <div className="container-shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <Badge className="mb-6">Mai Bình Định tuyển chọn</Badge>
          <h1 className="font-display text-4xl font-bold leading-tight text-leaf sm:text-5xl lg:text-6xl">
            Mai Vàng Bình Định
            <span className="mt-1 block font-normal italic text-wood">
              {siteInfo.tagline}
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-muted sm:text-lg">
            Mang sắc xuân rực rỡ và tài lộc vượng khí đến không gian sống của bạn với những gốc mai Bình Định nguyên bản, được chăm tác tỉ mỉ bởi nghệ nhân hơn 10 năm kinh nghiệm.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button as="a" href="/cuahang" iconRight={ArrowRight} size="lg">
              Xem cây đang bán
            </Button>
            <Button
              as="a"
              href={createZaloLink(siteInfo.zalo, 'Tôi muốn xem các cây mai đang bán.')}
              target="_blank"
              rel="noreferrer"
              icon={MessageCircle}
              variant="secondary"
              size="lg"
            >
              Liên hệ Zalo
            </Button>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-5 border-t border-line/50 pt-8 sm:grid-cols-4">
            {stats.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.label}>
                  {Icon ? (
                    <Icon className="mb-2 h-7 w-7 text-wood" aria-hidden="true" />
                  ) : (
                    <div className="font-display text-3xl font-bold text-wood">
                      {item.value}
                    </div>
                  )}
                  <p className="text-xs leading-5 text-muted">{item.label}</p>
                </div>
              )
            })}
          </div>
        </motion.div>

        <motion.div
          className="relative"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="absolute inset-4 translate-x-4 translate-y-4 rounded-[2rem] border-2 border-wood/20" />
          <div className="relative overflow-hidden rounded-[2rem] bg-white shadow-soft">
            <div className="relative aspect-[13/15] w-full overflow-hidden sm:aspect-[13/12] lg:aspect-[13/15]">
              <div
                className={[
                  'flex h-full will-change-transform',
                  isTrackAnimated
                    ? 'transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]'
                    : '',
                ].join(' ')}
                style={{ transform: `translate3d(-${slidePosition * 100}%, 0, 0)` }}
                onTransitionEnd={handleTrackTransitionEnd}
              >
                {renderedSlides.map((slide, index) => (
                  <img
                    key={`${slide.id}-${index}`}
                    src={slide.image}
                    alt={slide.alt}
                    className="h-full w-full flex-none object-cover"
                    draggable="false"
                  />
                ))}
              </div>

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/15 via-transparent to-cream/5" />

              <div className="absolute right-5 top-5 flex gap-2 rounded-full bg-cream/80 p-2 shadow-soft backdrop-blur">
                {heroSlides.map((slide, index) => (
                  <button
                    key={slide.id}
                    type="button"
                    aria-label={`Chuyển đến ảnh ${index + 1}`}
                    onClick={() => goToSlide(index)}
                    className={`h-2.5 rounded-full transition-all focus-ring ${
                      activeSlideIndex === index
                        ? 'w-7 bg-blossom'
                        : 'w-2.5 bg-wood/35 hover:bg-wood/60'
                    }`}
                  />
                ))}
              </div>

              <div className="absolute inset-y-0 left-3 right-3 flex items-center justify-between">
                <button
                  type="button"
                  aria-label="Ảnh trước"
                  onClick={goToPreviousSlide}
                  className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full bg-cream/80 text-wood shadow-soft backdrop-blur transition hover:bg-blossom hover:text-ink"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Ảnh tiếp theo"
                  onClick={goToNextSlide}
                  className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full bg-cream/80 text-wood shadow-soft backdrop-blur transition hover:bg-blossom hover:text-ink"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
