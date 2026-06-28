import { useLanguage } from '../context/LanguageContext'
import PageHero from '../components/PageHero'
import { Link } from 'react-router-dom'

export default function Services() {
  const { t } = useLanguage()

  return (
    <div>
      <PageHero title={t.pages.servicesPageTitle} subtitle={t.pages.servicesPageSubtitle} />
      <section className="bg-white dark:bg-surface-darker py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {t.services.list.map((s, i) => (
              <div
                key={s.title}
                className="rounded-2xl border border-primary-100 dark:border-primary-400/20 p-6 hover:shadow-md hover:border-primary-300 dark:hover:border-primary-400/50 transition-all"
              >
                <span className="font-mono text-xs text-primary-400">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-2 font-display text-lg font-semibold text-ink dark:text-primary-50">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted dark:text-primary-100/70">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 rounded-3xl bg-primary-50 dark:bg-surface-dark p-8 text-center sm:p-12">
            <h3 className="font-display text-2xl font-semibold text-ink dark:text-primary-50">
              {t.appointmentCTA.title}
            </h3>
            <p className="mx-auto mt-2 max-w-xl text-sm text-muted dark:text-primary-100/70">
              {t.appointmentCTA.subtitle}
            </p>
            <Link
              to="/book-appointment"
              className="mt-6 inline-flex rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white hover:bg-accent-600 transition-colors"
            >
              {t.appointmentCTA.cta}
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
