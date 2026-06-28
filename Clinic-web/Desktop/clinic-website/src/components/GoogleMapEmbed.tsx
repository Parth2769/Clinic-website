import { useLanguage } from '../context/LanguageContext'
import { clinicInfo } from '../types/clinic'

export default function GoogleMapEmbed() {
  const { t } = useLanguage()
  const query = encodeURIComponent(clinicInfo.address)
  const embedSrc = `https://maps.google.com/maps?q=${query}&t=&z=15&ie=UTF8&iwloc=&output=embed`
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${query}`

  return (
    <div className="overflow-hidden rounded-3xl border border-primary-100 dark:border-primary-400/20 bg-white dark:bg-surface-dark">
      <div className="aspect-[16/9] w-full">
        <iframe
          title="Clinic location map"
          src={embedSrc}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full w-full grayscale-[15%]"
        />
      </div>
      <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted dark:text-primary-100/70">{clinicInfo.address}</p>
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-700 transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polygon points="3 11 22 2 13 21 11 13 3 11" />
          </svg>
          {t.common.getDirections}
        </a>
      </div>
    </div>
  )
}
