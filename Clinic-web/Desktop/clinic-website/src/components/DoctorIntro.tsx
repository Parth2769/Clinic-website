import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import DoctorCard from './DoctorCard'
import { doctorProfile } from '../types/clinic'
import HeartbeatDivider from './HeartbeatDivider'

export default function DoctorIntro() {
  const { t } = useLanguage()

  return (
    <section className="bg-white dark:bg-surface-darker py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{t.doctorIntro.eyebrow}</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-ink dark:text-primary-50 sm:text-4xl">
              {t.doctorIntro.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted dark:text-primary-100/70">{t.doctorIntro.desc}</p>
            <HeartbeatDivider className="mt-6 w-40 text-primary-300 dark:text-primary-400/50" />
            <Link
              to="/about-doctor"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 dark:text-primary-200 hover:text-primary-700"
            >
              {t.common.readMore}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
          </div>
          <DoctorCard doctor={doctorProfile} />
        </div>
      </div>
    </section>
  )
}
