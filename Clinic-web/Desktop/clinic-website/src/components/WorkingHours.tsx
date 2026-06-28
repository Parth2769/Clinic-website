import { useLanguage } from '../context/LanguageContext'
import SectionHeading from './SectionHeading'

export default function WorkingHours() {
  const { t } = useLanguage()

  const rows = [
    { day: t.workingHours.days.monFri, time: t.workingHours.monFriTime },
    { day: t.workingHours.days.sat, time: t.workingHours.satTime },
    { day: t.workingHours.days.sun, time: t.workingHours.sunTime },
  ]

  return (
    <section className="bg-primary-50 dark:bg-surface-dark py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={t.workingHours.eyebrow} title={t.workingHours.title} />
        <div className="mt-10 overflow-hidden rounded-2xl border border-primary-100 dark:border-primary-400/20 bg-white dark:bg-surface-darker">
          {rows.map((row, i) => (
            <div
              key={row.day}
              className={`flex items-center justify-between px-6 py-4 text-sm sm:text-base ${
                i !== rows.length - 1 ? 'border-b border-primary-100 dark:border-primary-400/10' : ''
              }`}
            >
              <span className="font-semibold text-ink dark:text-primary-50">{row.day}</span>
              <span className="font-mono text-muted dark:text-primary-100/70">{row.time}</span>
            </div>
          ))}
        </div>
        <p className="mt-4 text-center text-sm text-muted dark:text-primary-100/70">{t.workingHours.note}</p>
      </div>
    </section>
  )
}
