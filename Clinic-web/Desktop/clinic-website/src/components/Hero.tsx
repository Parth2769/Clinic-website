import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'

export default function Hero() {
  const { t } = useLanguage()

  return (
    <section className="relative overflow-hidden bg-primary-50 dark:bg-surface-darker">
      <div className="absolute inset-0 bg-grain opacity-60" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:py-24 lg:px-8">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-white dark:bg-surface-dark px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-primary-600 dark:text-primary-200 shadow-sm">
            {t.hero.eyebrow}
          </p>
          <h1 className="mt-5 font-display text-4xl font-semibold leading-tight text-ink dark:text-primary-50 sm:text-5xl">
            {t.hero.title}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted dark:text-primary-100/70">
            {t.hero.subtitle}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/book-appointment"
              className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-accent-600 transition-colors"
            >
              {t.hero.cta1}
            </Link>
            <Link
              to="/about-doctor"
              className="rounded-full border border-primary-200 dark:border-primary-400/40 bg-white dark:bg-surface-dark px-6 py-3 text-sm font-semibold text-ink dark:text-primary-50 hover:bg-primary-50 dark:hover:bg-primary-900 transition-colors"
            >
              {t.hero.cta2}
            </Link>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="overflow-hidden rounded-[2rem] border-8 border-white dark:border-surface-dark shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1666214280391-8ff5bd3c0bf0?q=80&w=900&auto=format&fit=crop"
              alt="Doctor consulting with a patient at Sanjeevani Family Clinic"
              className="h-72 w-full object-cover sm:h-96"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 hidden rounded-2xl bg-white dark:bg-surface-dark p-4 shadow-lg sm:block">
            <p className="font-display text-2xl font-semibold text-primary-600 dark:text-primary-200">14+</p>
            <p className="text-xs text-muted dark:text-primary-100/70">Years of trusted care</p>
          </div>
        </div>
      </div>
    </section>
  )
}
