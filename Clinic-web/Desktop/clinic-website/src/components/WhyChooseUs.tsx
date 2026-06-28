import { useLanguage } from '../context/LanguageContext'
import SectionHeading from './SectionHeading'

const icons = [
  <><circle cx="12" cy="8" r="5" /><path d="M3 21v-2a7 7 0 0 1 14 0v2" /></>,
  <><rect x="3" y="4" width="18" height="14" rx="2" /><path d="M3 9h18M8 4v5M16 4v5" /></>,
  <><path d="M12 1v22M5 6h11a3 3 0 0 1 0 6H7a3 3 0 0 0 0 6h12" /></>,
  <><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></>,
  <><path d="M3 7l9-4 9 4-9 4-9-4z" /><path d="M3 7v6c0 3 4 6 9 6s9-3 9-6V7" /></>,
  <><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></>,
]

export default function WhyChooseUs() {
  const { t } = useLanguage()

  return (
    <section className="bg-primary-50 dark:bg-surface-dark py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={t.whyChooseUs.eyebrow} title={t.whyChooseUs.title} />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.whyChooseUs.items.map((item, idx) => (
            <div
              key={item.title}
              className="rounded-2xl border border-primary-100 dark:border-primary-400/20 bg-white dark:bg-surface-darker p-6 shadow-sm transition-transform hover:-translate-y-1"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-200">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {icons[idx % icons.length]}
                </svg>
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-ink dark:text-primary-50">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted dark:text-primary-100/70">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
