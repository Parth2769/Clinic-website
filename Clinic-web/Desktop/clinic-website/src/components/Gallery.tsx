import { useLanguage } from '../context/LanguageContext'
import SectionHeading from './SectionHeading'
import { galleryImages } from '../types/clinic'

export default function Gallery() {
  const { t } = useLanguage()

  return (
    <section className="bg-white dark:bg-surface-darker py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={t.gallery.eyebrow} title={t.gallery.title} />
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {galleryImages.map((src, i) => (
            <div key={i} className="aspect-square overflow-hidden rounded-xl">
              <img
                src={src}
                alt={`Clinic interior photo ${i + 1}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
