import { useLanguage } from '../context/LanguageContext'
import { DoctorProfile } from '../types/clinic'

interface DoctorCardProps {
  doctor: DoctorProfile
  variant?: 'compact' | 'full'
}

export default function DoctorCard({ doctor, variant = 'full' }: DoctorCardProps) {
  const { t } = useLanguage()

  const fields = [
    { label: 'Qualifications', value: doctor.qualifications },
    { label: 'Education', value: doctor.education },
    { label: 'Experience', value: doctor.experience },
    { label: 'Registration No.', value: doctor.registrationNumber },
    { label: t.contactInfo.hours, value: doctor.consultationTimings },
  ]

  return (
    <div className="overflow-hidden rounded-3xl border border-primary-100 dark:border-primary-400/20 bg-white dark:bg-surface-dark shadow-sm">
      <div className="flex flex-col gap-0 sm:flex-row">
        <div className="relative sm:w-2/5">
          <img
            src={doctor.photo}
            alt={`Portrait of ${doctor.name}`}
            className="h-56 w-full object-cover sm:h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent sm:hidden" />
        </div>
        <div className="flex-1 p-6 sm:p-8">
          <h3 className="font-display text-2xl font-semibold text-ink dark:text-primary-50">{doctor.name}</h3>
          <p className="mt-1 text-sm font-medium text-primary-600 dark:text-primary-200">{doctor.qualifications}</p>

          <dl className={`mt-5 grid gap-4 ${variant === 'full' ? 'sm:grid-cols-2' : ''}`}>
            {fields.slice(variant === 'full' ? 0 : 2).map((f) => (
              <div key={f.label}>
                <dt className="text-xs font-semibold uppercase tracking-wide text-muted dark:text-primary-100/60">{f.label}</dt>
                <dd className="mt-1 text-sm text-ink dark:text-primary-50 font-mono">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  )
}
