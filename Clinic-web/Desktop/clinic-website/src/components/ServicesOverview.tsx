import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import SectionHeading from './SectionHeading'

export default function ServicesOverview() {
  const { t } = useLanguage()

  return (
    <section className="bg-white dark:bg-surface-darker py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={t.services.eyebrow} title={t.services.title} subtitle={t.services.subtitle} />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.services.list.map((s) => (
            <div
              key={s.title}
              className="group rounded-2xl border border-primary-100 dark:border-primary-400/20 p-6 hover:border-primary-300 dark:hover:border-primary-400/50 hover:shadow-md transition-all"
            >
              <h3 className="font-display text-lg font-semibold text-ink dark:text-primary-50">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted dark:text-primary-100/70">{s.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 rounded-full border border-primary-200 dark:border-primary-400/40 px-6 py-3 text-sm font-semibold text-ink dark:text-primary-50 hover:bg-primary-50 dark:hover:bg-surface-dark transition-colors"
          >
            {t.services.viewAll}
          </Link>
        </div>
      </div>
    </section>
  )
}
