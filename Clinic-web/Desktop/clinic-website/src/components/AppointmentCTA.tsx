import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'

export default function AppointmentCTA() {
  const { t } = useLanguage()

  return (
    <section className="bg-primary-600 py-14">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 text-center sm:px-6 lg:flex-row lg:justify-between lg:text-left lg:px-8">
        <div>
          <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">{t.appointmentCTA.title}</h2>
          <p className="mt-2 max-w-xl text-sm text-primary-50/90">{t.appointmentCTA.subtitle}</p>
        </div>
        <Link
          to="/book-appointment"
          className="shrink-0 rounded-full bg-white px-7 py-3 text-sm font-semibold text-primary-700 shadow-md hover:bg-primary-50 transition-colors"
        >
          {t.appointmentCTA.cta}
        </Link>
      </div>
    </section>
  )
}
