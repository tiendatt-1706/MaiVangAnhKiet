import { galleryImages } from '../../data/gallery'
import SectionHeading from '../ui/SectionHeading'

export default function GallerySection() {
  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="container-shell">
        <SectionHeading
          title="Góc Vườn Mai Bình Định"
          description="Một số hình ảnh minh họa bố cục sản phẩm. Bạn có thể thay bằng ảnh thật của từng cây trong data sau này."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {galleryImages.map((item, index) => (
            <figure
              key={item.id}
              className={[
                'group overflow-hidden rounded-xl bg-parchment shadow-soft',
                index === 0 ? 'sm:col-span-2 lg:row-span-2' : '',
              ].join(' ')}
            >
              <img
                src={item.image}
                alt={item.title}
                className="aspect-[4/3] h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
