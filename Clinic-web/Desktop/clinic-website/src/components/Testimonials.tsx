import { useLanguage } from '../context/LanguageContext'
import SectionHeading from './SectionHeading'
import StarRating from './StarRating'

export default function Testimonials() {
  const { t } = useLanguage()

  return (
    <section className="bg-primary-50 dark:bg-surface-dark py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={t.testimonials.eyebrow} title={t.testimonials.title} />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.testimonials.list.map((item) => (
            <figure
              key={item.name}
              className="flex h-full flex-col justify-between rounded-2xl bg-white dark:bg-surface-darker p-6 shadow-sm"
            >
              <div>
                <StarRating rating={item.rating} />
                <blockquote className="mt-4 text-sm leading-relaxed text-ink dark:text-primary-50">
                  "{item.text}"
                </blockquote>
              </div>
              <figcaption className="mt-5 text-sm font-semibold text-muted dark:text-primary-100/70">
                — {item.name}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
